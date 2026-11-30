-- =====================================================================
-- CivicVoice Bengaluru : database setup (version 2)
-- Run ONCE: Supabase -> SQL Editor -> New query -> paste ALL -> Run.
-- Safe to run again; it never deletes your data.
-- =====================================================================

-- ---------- tables ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'citizen' check (role in ('citizen','officer','admin')),
  department text,
  created_at timestamptz default now()
);

create table if not exists public.complaints (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  title text not null,
  description text not null,
  kind text not null default 'complaint' check (kind in ('complaint','suggestion')),
  category text not null default 'Other',
  priority text not null default 'Medium' check (priority in ('High','Medium','Low')),
  status text not null default 'Pending' check (status in ('Pending','In Progress','Solved')),
  ward text,
  lat double precision,
  lng double precision,
  language text default 'en',
  assigned_to uuid references auth.users(id) on delete set null,
  officer_note text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- columns added in version 2 (safe if they already exist)
alter table public.complaints add column if not exists images text[] default '{}';
alter table public.complaints add column if not exists rating smallint check (rating between 1 and 5);
alter table public.complaints add column if not exists resolved_at timestamptz;

create table if not exists public.votes (
  complaint_id uuid references public.complaints(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (complaint_id, user_id)
);

create index if not exists complaints_user_idx on public.complaints(user_id);
create index if not exists complaints_status_idx on public.complaints(status);

-- ---------- automatic profile when someone signs up ----------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, role)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1)), 'citizen')
  on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- back-fill profiles for users who signed up before this script
insert into public.profiles (id, full_name, role)
select u.id, coalesce(u.raw_user_meta_data->>'full_name', split_part(u.email,'@',1)), 'citizen'
from auth.users u
where not exists (select 1 from public.profiles p where p.id = u.id);

-- ---------- keep updated_at / resolved_at correct ----------
create or replace function public.complaints_touch()
returns trigger language plpgsql as $$
begin
  new.updated_at := now();
  if new.status = 'Solved' and old.status is distinct from 'Solved' then
    new.resolved_at := now();
  elsif new.status <> 'Solved' then
    new.resolved_at := null;
  end if;
  return new;
end; $$;

drop trigger if exists complaints_touch_trg on public.complaints;
create trigger complaints_touch_trg before update on public.complaints
  for each row execute function public.complaints_touch();

-- ---------- helper: role of the logged-in user ----------
create or replace function public.current_role_name()
returns text language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid()
$$;

-- ---------- citizens rate a solved complaint (only their own) ----------
create or replace function public.rate_complaint(p_id uuid, p_rating int)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_rating < 1 or p_rating > 5 then raise exception 'rating must be 1 to 5'; end if;
  update public.complaints set rating = p_rating
   where id = p_id and user_id = auth.uid() and status = 'Solved' and rating is null;
end; $$;
grant execute on function public.rate_complaint(uuid, int) to authenticated;

-- ---------- security rules (RLS) ----------
alter table public.profiles enable row level security;
alter table public.complaints enable row level security;
alter table public.votes enable row level security;

drop policy if exists "profiles read own or staff" on public.profiles;
create policy "profiles read own or staff" on public.profiles for select
  using (id = auth.uid() or public.current_role_name() in ('admin','officer'));

drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles for update
  using (id = auth.uid()) with check (id = auth.uid() and role = public.current_role_name());

drop policy if exists "admin manage profiles" on public.profiles;
create policy "admin manage profiles" on public.profiles for all
  using (public.current_role_name() = 'admin') with check (public.current_role_name() = 'admin');

drop policy if exists "complaints read all" on public.complaints;
create policy "complaints read all" on public.complaints for select using (true);

drop policy if exists "citizen insert own" on public.complaints;
create policy "citizen insert own" on public.complaints for insert
  with check (auth.uid() = user_id and status = 'Pending' and rating is null);

drop policy if exists "staff update" on public.complaints;
create policy "staff update" on public.complaints for update
  using (public.current_role_name() in ('admin','officer'))
  with check (public.current_role_name() in ('admin','officer'));

drop policy if exists "admin delete" on public.complaints;
create policy "admin delete" on public.complaints for delete
  using (public.current_role_name() = 'admin');

drop policy if exists "votes read all" on public.votes;
create policy "votes read all" on public.votes for select using (true);
drop policy if exists "votes insert own" on public.votes;
create policy "votes insert own" on public.votes for insert with check (auth.uid() = user_id);
drop policy if exists "votes delete own" on public.votes;
create policy "votes delete own" on public.votes for delete using (auth.uid() = user_id);

-- ---------- photo storage (free tier) ----------
insert into storage.buckets (id, name, public)
values ('complaint-media', 'complaint-media', true)
on conflict (id) do nothing;

drop policy if exists "media public read" on storage.objects;
create policy "media public read" on storage.objects for select
  using (bucket_id = 'complaint-media');

drop policy if exists "media signed-in upload" on storage.objects;
create policy "media signed-in upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'complaint-media');

-- ---------- demo data (only when the tables are empty of it) ----------
insert into public.complaints (title, description, category, priority, status, ward, lat, lng)
select * from (values
 ('No doctor at the primary health centre','The PHC in Marathahalli has had no doctor for two weeks, patients are turned away','Health & Hospitals','High','Pending','Marathahalli',12.9569,77.7011),
 ('Dengue cases rising, fogging needed','Many mosquito cases reported in the lane near the bridge, please arrange fogging','Health & Hospitals','High','In Progress','Marathahalli',12.9574,77.7019),
 ('Garbage not collected for 5 days','Waste piling up near the park in Koramangala','Sanitation','Medium','In Progress','Koramangala',12.9352,77.6245),
 ('Power transformer sparking','Transformer on the main lane in Indiranagar sparks every evening','Electricity','Medium','Solved','Indiranagar',12.9784,77.6408),
 ('No water supply since morning','BWSSB supply cut in Jayanagar 4th block','Water Supply','High','Pending','Jayanagar',12.9308,77.5838),
 ('Drain overflowing on road','Sewage water flowing on the road in Whitefield','Drainage','High','In Progress','Whitefield',12.9698,77.7500),
 ('Birth certificate pending for 3 months','Application for a birth certificate at the ward office has had no response','Government Services','Medium','Pending','BTM Layout',12.9177,77.6233)
) as t(title,description,category,priority,status,ward,lat,lng)
where not exists (select 1 from public.complaints where kind = 'complaint');

insert into public.complaints (title, description, kind, category, priority, status, ward)
select * from (values
 ('Free WiFi in public parks','I suggest free WiFi in Cubbon Park and Lalbagh so students can study outdoors.','suggestion','Parks & Public Spaces','Low','Pending','Central'),
 ('Separate waste bins at every bus stop','Idea: wet and dry waste bins at all BMTC bus stops to reduce littering.','suggestion','Sanitation','Low','Pending','Citywide'),
 ('Free evening classes in government schools','Suggest using school classrooms after hours for free tuition and computer classes.','suggestion','Education & Schools','Low','Pending','Bellandur')
) as t(title,description,kind,category,priority,status,ward)
where not exists (select 1 from public.complaints where kind = 'suggestion');

-- =====================================================================
-- AFTER you sign up on the website once, make yourself ADMIN:
-- update public.profiles set role='admin'
--  where id=(select id from auth.users where email='YOUR_EMAIL_HERE');
-- (use role='officer' for officers)
-- =====================================================================


-- ---------- wards table (ward number, name, constituency, MLA) ----------
create table if not exists public.wards (
  ward_no int primary key,
  ward_name text not null,
  constituency text,
  mla_name text,
  mla_party text,
  mla_photo text
);

alter table public.profiles   add column if not exists ward_no int references public.wards(ward_no) on delete set null;
alter table public.complaints add column if not exists ward_no int;
create index if not exists complaints_ward_idx on public.complaints(ward_no);

-- ---------- sign-up now remembers the ward the citizen chose ----------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare w int := null;
begin
  if (new.raw_user_meta_data->>'ward_no') ~ '^[0-9]+$' then
    w := (new.raw_user_meta_data->>'ward_no')::int;
    if not exists (select 1 from public.wards where ward_no = w) then w := null; end if;
  end if;
  insert into public.profiles (id, full_name, role, ward_no)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1)), 'citizen', w)
  on conflict (id) do nothing;
  return new;
end; $$;

-- ---------- security rules ----------
alter table public.wards enable row level security;

drop policy if exists "wards read all" on public.wards;
create policy "wards read all" on public.wards for select to anon, authenticated using (true);

drop policy if exists "wards admin write" on public.wards;
create policy "wards admin write" on public.wards for all to authenticated
  using (public.current_role_name() = 'admin') with check (public.current_role_name() = 'admin');

grant select on public.wards to anon, authenticated;

-- ---------- 5 SAMPLE wards so you can try it now ----------
-- (replace them with your real list: Admin Panel -> Wards -> Import)
insert into public.wards (ward_no, ward_name, constituency)
select * from (values
 (1,'Koramangala','Sample'),
 (2,'Indiranagar','Sample'),
 (3,'Jayanagar','Sample'),
 (4,'Whitefield','Sample'),
 (5,'Bannerghatta Road','Sample')
) as t(ward_no, ward_name, constituency)
where not exists (select 1 from public.wards);
