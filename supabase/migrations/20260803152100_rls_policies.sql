-- Milestone 2: Enable RLS and add policies.

-- Helper authorization functions
create or replace function public.get_my_role()
returns public.app_role
language sql
stable
security definer
set search_path = public
as $$
  select p.role
  from public.profiles p
  where p.id = auth.uid()
    and p.is_active = true
  limit 1
$$;

create or replace function public.is_employee()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = auth.uid()
      and p.is_active = true
  )
$$;

create or replace function public.can_manage_data()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.get_my_role() in ('admin', 'manager')
$$;

create or replace function public.can_handle_leads()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.get_my_role() in ('admin', 'manager', 'sales_agent')
$$;

create or replace function public.is_public_project(project_uuid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.projects p
    where p.id = project_uuid
      and p.is_public = true
  )
$$;

create or replace function public.is_public_building(building_uuid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.buildings b
    join public.projects p on p.id = b.project_id
    where b.id = building_uuid
      and b.is_public = true
      and p.is_public = true
  )
$$;

create or replace function public.is_public_apartment(apartment_uuid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.apartments a
    join public.buildings b on b.id = a.building_id
    join public.projects p on p.id = b.project_id
    where a.id = apartment_uuid
      and a.is_public = true
      and b.is_public = true
      and p.is_public = true
  )
$$;

-- RLS enablement
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.buildings enable row level security;
alter table public.apartments enable row level security;
alter table public.apartment_images enable row level security;
alter table public.customers enable row level security;
alter table public.inquiries enable row level security;
alter table public.sales enable row level security;
alter table public.company_settings enable row level security;

-- Profiles
create policy "profiles_employee_read"
on public.profiles
for select
to authenticated
using (public.is_employee());

create policy "profiles_manage_by_admin_manager"
on public.profiles
for all
to authenticated
using (public.can_manage_data())
with check (public.can_manage_data());

-- Projects
create policy "projects_public_read"
on public.projects
for select
to anon, authenticated
using (is_public = true);

create policy "projects_employee_read_all"
on public.projects
for select
to authenticated
using (public.is_employee());

create policy "projects_manage_by_admin_manager"
on public.projects
for all
to authenticated
using (public.can_manage_data())
with check (public.can_manage_data());

-- Buildings
create policy "buildings_public_read"
on public.buildings
for select
to anon, authenticated
using (is_public = true and public.is_public_project(project_id));

create policy "buildings_employee_read_all"
on public.buildings
for select
to authenticated
using (public.is_employee());

create policy "buildings_manage_by_admin_manager"
on public.buildings
for all
to authenticated
using (public.can_manage_data())
with check (public.can_manage_data());

-- Apartments
create policy "apartments_public_read"
on public.apartments
for select
to anon, authenticated
using (
  is_public = true
  and public.is_public_building(building_id)
  and status in ('available', 'reserved', 'sold')
);

create policy "apartments_employee_read_all"
on public.apartments
for select
to authenticated
using (public.is_employee());

create policy "apartments_manage_by_admin_manager"
on public.apartments
for all
to authenticated
using (public.can_manage_data())
with check (public.can_manage_data());

-- Apartment images
create policy "apartment_images_public_read"
on public.apartment_images
for select
to anon, authenticated
using (public.is_public_apartment(apartment_id));

create policy "apartment_images_employee_read_all"
on public.apartment_images
for select
to authenticated
using (public.is_employee());

create policy "apartment_images_manage_by_admin_manager"
on public.apartment_images
for all
to authenticated
using (public.can_manage_data())
with check (public.can_manage_data());

-- Customers
create policy "customers_employee_read_all"
on public.customers
for select
to authenticated
using (public.is_employee());

create policy "customers_insert_by_lead_roles"
on public.customers
for insert
to authenticated
with check (public.can_handle_leads());

create policy "customers_update_by_lead_roles"
on public.customers
for update
to authenticated
using (public.can_handle_leads())
with check (public.can_handle_leads());

create policy "customers_delete_by_admin_manager"
on public.customers
for delete
to authenticated
using (public.can_manage_data());

-- Inquiries
create policy "inquiries_public_insert"
on public.inquiries
for insert
to anon, authenticated
with check (source = 'website');

create policy "inquiries_employee_read_all"
on public.inquiries
for select
to authenticated
using (public.is_employee());

create policy "inquiries_insert_by_lead_roles"
on public.inquiries
for insert
to authenticated
with check (public.can_handle_leads());

create policy "inquiries_update_by_lead_roles"
on public.inquiries
for update
to authenticated
using (public.can_handle_leads())
with check (public.can_handle_leads());

create policy "inquiries_delete_by_admin_manager"
on public.inquiries
for delete
to authenticated
using (public.can_manage_data());

-- Sales
create policy "sales_employee_read_all"
on public.sales
for select
to authenticated
using (public.is_employee());

create policy "sales_insert_by_lead_roles"
on public.sales
for insert
to authenticated
with check (public.can_handle_leads());

create policy "sales_update_by_lead_roles"
on public.sales
for update
to authenticated
using (public.can_handle_leads())
with check (public.can_handle_leads());

create policy "sales_delete_by_admin_manager"
on public.sales
for delete
to authenticated
using (public.can_manage_data());

-- Company settings
create policy "company_settings_public_read"
on public.company_settings
for select
to anon, authenticated
using (true);

create policy "company_settings_employee_read_all"
on public.company_settings
for select
to authenticated
using (public.is_employee());

create policy "company_settings_manage_by_admin_manager"
on public.company_settings
for all
to authenticated
using (public.can_manage_data())
with check (public.can_manage_data());
