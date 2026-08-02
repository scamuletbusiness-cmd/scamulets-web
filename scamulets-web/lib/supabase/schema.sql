create extension if not exists pgcrypto;

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.temples (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  province text,
  description text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.masters (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  temple_id uuid references public.temples(id) on delete set null,
  specialty text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  certificate_number text unique not null,
  serial_number text unique not null,
  product_code text unique not null,
  owner_name text,
  status text not null default 'Active',
  issued_at date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  category_id uuid references public.categories(id) on delete set null,
  temple_id uuid references public.temples(id) on delete set null,
  master_id uuid references public.masters(id) on delete set null,
  certificate_id uuid references public.certificates(id) on delete set null,
  material text,
  year text,
  size text,
  weight text,
  price text,
  status text not null default 'Certified',
  images text[] default '{}',
  certificate_images text[] default '{}',
  qr_code_placeholder text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create or replace function public.update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger categories_update_updated_at before update on public.categories for each row execute function public.update_updated_at();
create trigger temples_update_updated_at before update on public.temples for each row execute function public.update_updated_at();
create trigger masters_update_updated_at before update on public.masters for each row execute function public.update_updated_at();
create trigger certificates_update_updated_at before update on public.certificates for each row execute function public.update_updated_at();
create trigger products_update_updated_at before update on public.products for each row execute function public.update_updated_at();
