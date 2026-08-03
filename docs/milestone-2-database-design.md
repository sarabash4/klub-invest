# Milestone 2 - Supabase Database Design

This document defines the production schema plan before SQL migrations are created.

## Design Principles

- Use UUID primary keys for all domain tables.
- Use Postgres enums for constrained statuses and roles.
- Keep `created_at` and `updated_at` on all mutable entities.
- Treat admin users as authenticated employees only (no public registration).
- Public website has read-only access to selected listing data.
- All writes go through authenticated users and RLS.

## Enums

- `app_role`: `admin`, `manager`, `sales_agent`
- `project_status`: `planning`, `active`, `completed`, `on_hold`
- `building_status`: `planning`, `active`, `completed`, `on_hold`
- `apartment_status`: `available`, `reserved`, `sold`
- `inquiry_status`: `new`, `assigned`, `in_progress`, `completed`, `archived`
- `customer_status`: `new`, `contacted`, `meeting_scheduled`, `closed`
- `payment_status`: `pending`, `partial`, `paid`, `overdue`, `cancelled`

## Tables

## `profiles`

Purpose: Employee profile mapped 1:1 with `auth.users`.

Columns:
- `id uuid primary key` references `auth.users(id)` on delete cascade
- `full_name text not null`
- `phone text`
- `role app_role not null default 'sales_agent'`
- `is_active boolean not null default true`
- `avatar_url text`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

## `projects`

Purpose: High-level developments shown publicly and managed in admin.

Columns:
- `id uuid primary key default gen_random_uuid()`
- `name text not null`
- `slug text not null unique`
- `description text`
- `location text not null`
- `status project_status not null default 'planning'`
- `cover_image_path text`
- `completion_date date`
- `starting_price numeric(12,2)`
- `amenities jsonb not null default '[]'::jsonb`
- `is_public boolean not null default true`
- `display_order int not null default 0`
- `created_by uuid` references `profiles(id)` on delete set null
- `updated_by uuid` references `profiles(id)` on delete set null
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

## `buildings`

Purpose: Buildings belonging to projects.

Columns:
- `id uuid primary key default gen_random_uuid()`
- `project_id uuid not null` references `projects(id)` on delete cascade
- `name text not null`
- `slug text not null`
- `floors int not null check (floors > 0)`
- `description text`
- `status building_status not null default 'planning'`
- `construction_progress int not null default 0 check (construction_progress between 0 and 100)`
- `is_public boolean not null default true`
- `display_order int not null default 0`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

Constraints:
- unique composite: `(project_id, slug)`
- unique composite: `(project_id, name)`

## `apartments`

Purpose: Inventory and core sales entity.

Columns:
- `id uuid primary key default gen_random_uuid()`
- `building_id uuid not null` references `buildings(id)` on delete cascade
- `apartment_number text not null`
- `floor int not null`
- `bedrooms int not null check (bedrooms >= 0)`
- `bathrooms numeric(3,1) not null check (bathrooms >= 0)`
- `area_sqm numeric(8,2) not null check (area_sqm > 0)`
- `price numeric(12,2) not null check (price >= 0)`
- `status apartment_status not null default 'available'`
- `description text`
- `amenities jsonb not null default '[]'::jsonb`
- `floor_plan_path text`
- `is_public boolean not null default true`
- `published_at timestamptz`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

Constraints:
- unique composite: `(building_id, apartment_number)`

## `apartment_images`

Purpose: Gallery images for apartments.

Columns:
- `id uuid primary key default gen_random_uuid()`
- `apartment_id uuid not null` references `apartments(id)` on delete cascade
- `storage_path text not null`
- `alt_text text`
- `sort_order int not null default 0`
- `is_cover boolean not null default false`
- `created_at timestamptz not null default now()`

Constraints:
- unique composite for one cover image per apartment:
  - partial unique index on `(apartment_id)` where `is_cover = true`

## `customers`

Purpose: CRM records for potential or closed buyers.

Columns:
- `id uuid primary key default gen_random_uuid()`
- `full_name text not null`
- `phone text not null`
- `email text`
- `interested_apartment_id uuid` references `apartments(id)` on delete set null
- `notes text`
- `status customer_status not null default 'new'`
- `assigned_to uuid` references `profiles(id)` on delete set null
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

Indexes:
- index on `email`
- index on `phone`

## `inquiries`

Purpose: Leads from public contact/inquiry forms.

Columns:
- `id uuid primary key default gen_random_uuid()`
- `name text not null`
- `phone text not null`
- `email text`
- `message text not null`
- `preferred_apartment_id uuid` references `apartments(id)` on delete set null
- `status inquiry_status not null default 'new'`
- `assigned_to uuid` references `profiles(id)` on delete set null
- `is_archived boolean not null default false`
- `source text not null default 'website'`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

Indexes:
- index on `status`
- index on `created_at desc`

## `sales`

Purpose: Completed or in-progress apartment sales.

Columns:
- `id uuid primary key default gen_random_uuid()`
- `apartment_id uuid not null unique` references `apartments(id)` on delete restrict
- `customer_id uuid not null` references `customers(id)` on delete restrict
- `agent_id uuid` references `profiles(id)` on delete set null
- `selling_price numeric(12,2) not null check (selling_price >= 0)`
- `sale_date date not null`
- `payment_status payment_status not null default 'pending'`
- `notes text`
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

Business rule:
- One apartment can have at most one sale row (enforced by unique on `apartment_id`).

## `company_settings`

Purpose: Singleton-style table for website and company metadata.

Columns:
- `id uuid primary key default gen_random_uuid()`
- `company_name text not null`
- `logo_path text`
- `phone text`
- `email text`
- `address text`
- `website_banner_path text`
- `social_links jsonb not null default '{}'::jsonb`
- `updated_by uuid` references `profiles(id)` on delete set null
- `created_at timestamptz not null default now()`
- `updated_at timestamptz not null default now()`

Constraint:
- enforce single-row via unique functional index on `(true)`

## Relationships Summary

- `projects` 1 -> N `buildings`
- `buildings` 1 -> N `apartments`
- `apartments` 1 -> N `apartment_images`
- `apartments` 1 -> N `inquiries`
- `apartments` 1 -> 1 `sales` (max one sale row)
- `customers` 1 -> N `sales`
- `profiles` references auth users and is reused for assignment/audit fields

## RLS Strategy

All tables have RLS enabled.

## Helper Functions (security definer)

- `public.get_my_role()` -> returns current profile role
- `public.is_employee()` -> true for authenticated and active profile
- `public.can_manage_data()` -> true for `admin` or `manager`

## Public Access Policies (anonymous + authenticated visitors)

Read-only policies for:
- `projects`: `is_public = true`
- `buildings`: `is_public = true` and parent project public
- `apartments`: `is_public = true` and status in (`available`, `reserved`, `sold`) and parent project/building public
- `apartment_images`: only for public apartments
- `company_settings`: select allowed

Public insert policy:
- `inquiries`: `insert` allowed without auth for website form
  - with validation constraints (required fields, optional apartment reference)

No public update/delete policies.

## Employee Policies

For authenticated employees (`is_employee()`):
- full `select` on all business tables.

For data modification:
- `admin` and `manager`: insert/update/delete on all business tables.
- `sales_agent`:
  - read all
  - insert/update on `customers`, `inquiries`, `sales`
  - update limited fields on `apartments` only through service logic (optionally enforced later via RPC/view policies).

## Triggers and Data Integrity

- `set_updated_at` trigger on mutable tables.
- `handle_new_user` trigger on `auth.users` insert creates `profiles` row with default role.
- `sales_status_sync` trigger:
  - on `sales` insert/update:
    - set linked apartment status to `sold` when payment is `paid` or `partial`
    - optionally keep `reserved` for pending flows (configurable in service logic)

## Storage Design (for later SQL + Supabase dashboard setup)

Buckets:
- `project-media` (public read for public pages, employee write)
- `apartment-media` (public read for published images, employee write)
- `company-branding` (public read for logo/banner, admin/manager write)

Policies:
- public read only where intended
- writes restricted to authenticated employees

## Indexing Plan

Create indexes on:
- foreign keys: `project_id`, `building_id`, `apartment_id`, `customer_id`, `assigned_to`
- filter/sort columns:
  - `projects(status, display_order)`
  - `apartments(status, price, area_sqm, floor)`
  - `inquiries(status, created_at desc)`
  - `sales(sale_date, payment_status)`

## Migration Plan

Migration 1:
- extensions, enums, core tables, constraints, indexes, triggers, helper functions.

Migration 2:
- RLS enablement and policies for each table.

Migration 3 (optional but recommended):
- seed baseline `company_settings` row and optional sample statuses.

