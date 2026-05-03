create extension if not exists pgcrypto;

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  appointment_date date not null,
  appointment_time text not null,
  customer_name text not null,
  phone text not null,
  pet_type text not null,
  service_plan text not null,
  note text,
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.appointments enable row level security;

create index if not exists appointments_created_at_idx
  on public.appointments (created_at desc);

create index if not exists appointments_appointment_date_idx
  on public.appointments (appointment_date);
