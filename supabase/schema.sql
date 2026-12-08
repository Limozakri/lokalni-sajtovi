-- Sema baze za platformu lokalnih sajtova. Pokrenuti jednom u Supabase SQL editoru.
create extension if not exists pgcrypto;

create table if not exists businesses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  domain text unique,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists owners (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  password_hash text not null,
  business_id uuid not null references businesses(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists entries (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references businesses(id) on delete cascade,
  type text not null check (type in ('porudzbina','rezervacija','termin','upit')),
  data jsonb not null,
  status text not null default 'novo' check (status in ('novo','potvrdjeno','zavrseno','otkazano')),
  created_at timestamptz not null default now()
);
create index if not exists entries_biz_created on entries (business_id, created_at desc);

-- Pristup ide samo preko servera (service key). Javni kljuc ne vidi nista.
alter table businesses enable row level security;
alter table owners enable row level security;
alter table entries enable row level security;

-- Javni folder za slike koje vlasnici ucitaju.
insert into storage.buckets (id, name, public) values ('images', 'images', true) on conflict (id) do nothing;
