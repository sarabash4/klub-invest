-- Create storage buckets and access policies for drag-and-drop uploads.

insert into storage.buckets (id, name, public)
values
  ('project-media', 'project-media', true),
  ('apartment-media', 'apartment-media', true)
on conflict (id) do update
set public = excluded.public;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and policyname = 'public_read_media_objects'
  ) then
    create policy "public_read_media_objects"
    on storage.objects
    for select
    to public
    using (bucket_id in ('project-media', 'apartment-media'));
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and policyname = 'authenticated_insert_media_objects'
  ) then
    create policy "authenticated_insert_media_objects"
    on storage.objects
    for insert
    to authenticated
    with check (bucket_id in ('project-media', 'apartment-media'));
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and policyname = 'authenticated_update_media_objects'
  ) then
    create policy "authenticated_update_media_objects"
    on storage.objects
    for update
    to authenticated
    using (bucket_id in ('project-media', 'apartment-media'))
    with check (bucket_id in ('project-media', 'apartment-media'));
  end if;
end
$$;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and policyname = 'authenticated_delete_media_objects'
  ) then
    create policy "authenticated_delete_media_objects"
    on storage.objects
    for delete
    to authenticated
    using (bucket_id in ('project-media', 'apartment-media'));
  end if;
end
$$;
