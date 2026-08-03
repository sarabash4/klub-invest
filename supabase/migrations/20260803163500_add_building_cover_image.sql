-- Add image support for buildings in admin CRUD.

alter table public.buildings
add column if not exists cover_image_path text;
