-- Run this in Supabase Dashboard > SQL Editor.
create table if not exists public.portfolio_photos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  image_url text not null,
  before_url text,
  created_at timestamptz not null default now()
);
alter table public.portfolio_photos enable row level security;
create policy "Public can view portfolio" on public.portfolio_photos
for select using (true);
create policy "Authenticated admins can upload portfolio rows" on public.portfolio_photos
for insert to authenticated with check (true);
create policy "Authenticated admins can delete portfolio rows" on public.portfolio_photos
for delete to authenticated using (true);
insert into storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
values ('portfolio','portfolio',true,10485760,array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
create policy "Public can view portfolio images" on storage.objects
for select using (bucket_id='portfolio');
create policy "Authenticated admins can upload portfolio images" on storage.objects
for insert to authenticated with check (bucket_id='portfolio');
create policy "Authenticated admins can delete portfolio images" on storage.objects
for delete to authenticated using (bucket_id='portfolio');
