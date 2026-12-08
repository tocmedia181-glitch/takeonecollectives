
-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- Safe to run again.
-- Admin email: tocmedia181@gmail.com

create table if not exists public.works (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  title text not null,
  type text not null,
  kind text not null check (kind in ('image','video_file','video_link')),
  file_path text,
  link text,
  description text
);

-- If you ran the earlier version of this file, these two lines update it:
alter table public.works drop constraint if exists works_type_check;
alter table public.works add column if not exists description text;

alter table public.works enable row level security;

drop policy if exists "Anyone can view works" on public.works;
drop policy if exists "Admin can add works" on public.works;
drop policy if exists "Admin can edit works" on public.works;
drop policy if exists "Admin can delete works" on public.works;

create policy "Anyone can view works"
on public.works for select using (true);

create policy "Admin can add works"
on public.works for insert
to authenticated
with check ((auth.jwt() ->> 'email') = 'tocmedia181@gmail.com');

create policy "Admin can edit works"
on public.works for update
to authenticated
using ((auth.jwt() ->> 'email') = 'tocmedia181@gmail.com');

create policy "Admin can delete works"
on public.works for delete
to authenticated
using ((auth.jwt() ->> 'email') = 'tocmedia181@gmail.com');

insert into storage.buckets (id, name, public)
values ('works', 'works', true)
on conflict (id) do nothing;

drop policy if exists "Anyone can view work files" on storage.objects;
drop policy if exists "Admin can upload work files" on storage.objects;
drop policy if exists "Admin can delete work files" on storage.objects;

create policy "Anyone can view work files"
on storage.objects for select
using (bucket_id = 'works');

create policy "Admin can upload work files"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'works'
  and (auth.jwt() ->> 'email') = 'tocmedia181@gmail.com'
);

create policy "Admin can delete work files"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'works'
  and (auth.jwt() ->> 'email') = 'tocmedia181@gmail.com'
);
