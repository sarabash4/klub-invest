-- Milestone 2: baseline singleton settings row.

insert into public.company_settings (
  company_name,
  phone,
  email,
  address,
  social_links
)
values (
  'Klub Invest',
  '',
  '',
  '',
  jsonb_build_object(
    'facebook', '',
    'instagram', '',
    'linkedin', '',
    'youtube', ''
  )
)
on conflict ((true)) do nothing;
