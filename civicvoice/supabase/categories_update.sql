-- =====================================================================
-- CivicVoice : CATEGORY update (run ONCE in Supabase -> SQL Editor)
-- Roads, Street Lights and Traffic were replaced by
-- Health & Hospitals, Education & Schools and Government Services.
-- This moves any OLD reports onto categories that still exist.
-- Safe to run again. Nothing is deleted.
-- =====================================================================
update public.complaints set category = 'Other'         where category = 'Roads';
update public.complaints set category = 'Electricity'   where category = 'Street Lights';
update public.complaints set category = 'Public Safety' where category = 'Traffic';

-- check: every category should be one of the 10 in the app
select category, count(*) from public.complaints group by category order by 2 desc;
