-- =====================================================================
-- CivicVoice : WARD upgrade (run ONCE, after schema.sql)
-- Supabase -> SQL Editor -> New query -> paste ALL -> Run.
-- Safe to run again; it never deletes your complaints or users.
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
