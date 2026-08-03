-- Milestone 2: Core schema, enums, relationships, constraints, triggers.

create extension if not exists pgcrypto;

-- Enums
do $$
begin
  if not exists (select 1 from pg_type where typname = 'app_role') then
    create type public.app_role as enum ('admin', 'manager', 'sales_agent');
  end if;
end$$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'project_status') then
    create type public.project_status as enum ('planning', 'active', 'completed', 'on_hold');
  end if;
end$$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'building_status') then
    create type public.building_status as enum ('planning', 'active', 'completed', 'on_hold');
  end if;
end$$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'apartment_status') then
    create type public.apartment_status as enum ('available', 'reserved', 'sold');
  end if;
end$$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'inquiry_status') then
    create type public.inquiry_status as enum ('new', 'assigned', 'in_progress', 'completed', 'archived');
  end if;
end$$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'customer_status') then
    create type public.customer_status as enum ('new', 'contacted', 'meeting_scheduled', 'closed');
  end if;
end$$;

do $$
begin
  if not exists (select 1 from pg_type where typname = 'payment_status') then
    create type public.payment_status as enum ('pending', 'partial', 'paid', 'overdue', 'cancelled');
  end if;
end$$;

-- Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  role public.app_role not null default 'sales_agent',
  is_active boolean not null default true,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text,
  location text not null,
  status public.project_status not null default 'planning',
  cover_image_path text,
  completion_date date,
  starting_price numeric(12,2),
  amenities jsonb not null default '[]'::jsonb,
  is_public boolean not null default true,
  display_order int not null default 0,
  created_by uuid references public.profiles(id) on delete set null,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Buildings
create table if not exists public.buildings (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  name text not null,
  slug text not null,
  floors int not null check (floors > 0),
  description text,
  status public.building_status not null default 'planning',
  construction_progress int not null default 0 check (construction_progress between 0 and 100),
  is_public boolean not null default true,
  display_order int not null default 0,
  created_by uuid references public.profiles(id) on delete set null,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (project_id, slug),
  unique (project_id, name)
);

-- Apartments
create table if not exists public.apartments (
  id uuid primary key default gen_random_uuid(),
  building_id uuid not null references public.buildings(id) on delete cascade,
  apartment_number text not null,
  floor int not null,
  bedrooms int not null check (bedrooms >= 0),
  bathrooms numeric(3,1) not null check (bathrooms >= 0),
  area_sqm numeric(8,2) not null check (area_sqm > 0),
  price numeric(12,2) not null check (price >= 0),
  status public.apartment_status not null default 'available',
  description text,
  amenities jsonb not null default '[]'::jsonb,
  floor_plan_path text,
  is_public boolean not null default true,
  published_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (building_id, apartment_number)
);

-- Apartment images
create table if not exists public.apartment_images (
  id uuid primary key default gen_random_uuid(),
  apartment_id uuid not null references public.apartments(id) on delete cascade,
  storage_path text not null,
  alt_text text,
  sort_order int not null default 0,
  is_cover boolean not null default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create unique index if not exists apartment_images_one_cover_per_apartment_idx
  on public.apartment_images(apartment_id)
  where is_cover = true;

-- Customers
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text,
  interested_apartment_id uuid references public.apartments(id) on delete set null,
  notes text,
  status public.customer_status not null default 'new',
  assigned_to uuid references public.profiles(id) on delete set null,
  created_by uuid references public.profiles(id) on delete set null,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists customers_email_idx on public.customers(email);
create index if not exists customers_phone_idx on public.customers(phone);
create index if not exists customers_status_idx on public.customers(status);

-- Inquiries
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text,
  message text not null,
  preferred_apartment_id uuid references public.apartments(id) on delete set null,
  status public.inquiry_status not null default 'new',
  assigned_to uuid references public.profiles(id) on delete set null,
  is_archived boolean not null default false,
  source text not null default 'website',
  created_by uuid references public.profiles(id) on delete set null,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists inquiries_status_idx on public.inquiries(status);
create index if not exists inquiries_created_at_idx on public.inquiries(created_at desc);

-- Sales
create table if not exists public.sales (
  id uuid primary key default gen_random_uuid(),
  apartment_id uuid not null unique references public.apartments(id) on delete restrict,
  customer_id uuid not null references public.customers(id) on delete restrict,
  agent_id uuid references public.profiles(id) on delete set null,
  selling_price numeric(12,2) not null check (selling_price >= 0),
  sale_date date not null,
  payment_status public.payment_status not null default 'pending',
  notes text,
  created_by uuid references public.profiles(id) on delete set null,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists sales_sale_date_idx on public.sales(sale_date);
create index if not exists sales_payment_status_idx on public.sales(payment_status);
create index if not exists sales_agent_id_idx on public.sales(agent_id);

-- Company settings (singleton)
create table if not exists public.company_settings (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  logo_path text,
  phone text,
  email text,
  address text,
  website_banner_path text,
  social_links jsonb not null default '{}'::jsonb,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists company_settings_singleton_idx
  on public.company_settings ((true));

-- Generic helper: updated_at maintenance
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

drop trigger if exists buildings_set_updated_at on public.buildings;
create trigger buildings_set_updated_at
before update on public.buildings
for each row execute function public.set_updated_at();

drop trigger if exists apartments_set_updated_at on public.apartments;
create trigger apartments_set_updated_at
before update on public.apartments
for each row execute function public.set_updated_at();

drop trigger if exists customers_set_updated_at on public.customers;
create trigger customers_set_updated_at
before update on public.customers
for each row execute function public.set_updated_at();

drop trigger if exists inquiries_set_updated_at on public.inquiries;
create trigger inquiries_set_updated_at
before update on public.inquiries
for each row execute function public.set_updated_at();

drop trigger if exists sales_set_updated_at on public.sales;
create trigger sales_set_updated_at
before update on public.sales
for each row execute function public.set_updated_at();

drop trigger if exists company_settings_set_updated_at on public.company_settings;
create trigger company_settings_set_updated_at
before update on public.company_settings
for each row execute function public.set_updated_at();

-- Auto-create profile rows from auth.users
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(coalesce(new.email, ''), '@', 1), 'employee')
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- Sync apartment status from sales records.
create or replace function public.sync_apartment_status_from_sales()
returns trigger
language plpgsql
set search_path = public
as $$
declare
  next_status public.apartment_status;
  target_apartment_id uuid;
begin
  if tg_op = 'DELETE' then
    target_apartment_id := old.apartment_id;
    next_status := 'available';
  else
    target_apartment_id := new.apartment_id;

    if new.payment_status in ('paid', 'partial') then
      next_status := 'sold';
    elsif new.payment_status in ('pending', 'overdue') then
      next_status := 'reserved';
    else
      next_status := 'available';
    end if;
  end if;

  update public.apartments
  set status = next_status
  where id = target_apartment_id;

  if tg_op = 'DELETE' then
    return old;
  end if;

  return new;
end;
$$;

drop trigger if exists sales_sync_apartment_status on public.sales;
create trigger sales_sync_apartment_status
after insert or update or delete on public.sales
for each row execute function public.sync_apartment_status_from_sales();

-- Query performance indexes
create index if not exists buildings_project_id_idx on public.buildings(project_id);
create index if not exists apartments_building_id_idx on public.apartments(building_id);
create index if not exists apartment_images_apartment_id_idx on public.apartment_images(apartment_id);
create index if not exists inquiries_assigned_to_idx on public.inquiries(assigned_to);
create index if not exists customers_assigned_to_idx on public.customers(assigned_to);
create index if not exists sales_customer_id_idx on public.sales(customer_id);
create index if not exists projects_status_display_order_idx on public.projects(status, display_order);
create index if not exists apartments_filters_idx on public.apartments(status, price, area_sqm, floor);

-- Base grants (RLS still controls row visibility)
grant usage on schema public to anon, authenticated, service_role;

grant select on public.projects to anon, authenticated;
grant select on public.buildings to anon, authenticated;
grant select on public.apartments to anon, authenticated;
grant select on public.apartment_images to anon, authenticated;
grant select on public.company_settings to anon, authenticated;
grant insert on public.inquiries to anon, authenticated;

grant select, insert, update, delete on
  public.profiles,
  public.projects,
  public.buildings,
  public.apartments,
  public.apartment_images,
  public.customers,
  public.inquiries,
  public.sales,
  public.company_settings
to authenticated, service_role;
