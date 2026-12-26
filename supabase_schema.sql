-- =============================================================================
-- CertiVerify — Supabase PostgreSQL schema
-- Run this in the Supabase SQL Editor (Dashboard → SQL → New query)
-- =============================================================================

-- Extensions
create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- Helper: updated_at trigger
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- admin_profiles
-- Linked 1:1 with auth.users. Admins are created only from the Supabase
-- dashboard / SQL — never via public registration.
-- -----------------------------------------------------------------------------
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  email text not null unique,
  created_at timestamptz not null default timezone('utc', now())
);

-- -----------------------------------------------------------------------------
-- certificates
-- -----------------------------------------------------------------------------
create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  certificate_id text not null unique,
  student_name text not null,
  certificate_title text not null,
  course_name text not null,
  issuing_organization text not null,
  issue_date date not null,
  description text,
  status text not null default 'active' check (status in ('active', 'revoked')),
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint certificate_id_format check (
    certificate_id ~ '^CERT-[0-9]{4}-[0-9]{3,}$'
  )
);

drop trigger if exists certificates_set_updated_at on public.certificates;
create trigger certificates_set_updated_at
before update on public.certificates
for each row execute procedure public.set_updated_at();

-- -----------------------------------------------------------------------------
-- verification_logs
-- Stores every public verification attempt (found, not found, revoked).
-- certificate_id is the public ID string the visitor typed, not a FK,
-- so invalid IDs can still be logged.
-- -----------------------------------------------------------------------------
create table if not exists public.verification_logs (
  id uuid primary key default gen_random_uuid(),
  certificate_id text not null,
  verification_status text not null check (
    verification_status in ('verified', 'not_found', 'revoked')
  ),
  created_at timestamptz not null default timezone('utc', now())
);

-- -----------------------------------------------------------------------------
-- contact_messages
-- -----------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default timezone('utc', now()),
  constraint contact_email_format check (email ~* '^[^@]+@[^@]+\.[^@]+$')
);

-- -----------------------------------------------------------------------------
-- Indexes
-- -----------------------------------------------------------------------------
create index if not exists idx_certificates_certificate_id
  on public.certificates (certificate_id);

create index if not exists idx_certificates_student_name
  on public.certificates (student_name);

create index if not exists idx_certificates_status
  on public.certificates (status);

create index if not exists idx_certificates_created_at
  on public.certificates (created_at desc);

create index if not exists idx_verification_logs_created_at
  on public.verification_logs (created_at desc);

create index if not exists idx_verification_logs_certificate_id
  on public.verification_logs (certificate_id);

create index if not exists idx_contact_messages_created_at
  on public.contact_messages (created_at desc);

-- -----------------------------------------------------------------------------
-- is_admin() — used by RLS. SECURITY DEFINER so policies can check membership
-- without exposing admin_profiles to anonymous users.
-- -----------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = auth.uid()
  );
$$;

-- -----------------------------------------------------------------------------
-- next_certificate_id() — CERT-YYYY-NNN sequence, admin only
-- -----------------------------------------------------------------------------
create or replace function public.next_certificate_id()
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  yr text := to_char(timezone('utc', now()), 'YYYY');
  prefix text := 'CERT-' || yr || '-';
  max_n integer;
begin
  if not public.is_admin() then
    raise exception 'Not authorized';
  end if;

  select coalesce(
    max(substring(certificate_id from length(prefix) + 1)::integer),
    0
  )
  into max_n
  from public.certificates
  where certificate_id like prefix || '%';

  return prefix || lpad((max_n + 1)::text, 3, '0');
end;
$$;

-- -----------------------------------------------------------------------------
-- verify_certificate(p_id) — public RPC
-- Logs the attempt and returns only approved public fields.
-- -----------------------------------------------------------------------------
create or replace function public.verify_certificate(p_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  cert public.certificates%rowtype;
  normalized text;
  v_status text;
begin
  normalized := upper(trim(coalesce(p_id, '')));

  if normalized = '' then
    return jsonb_build_object('status', 'not_found', 'certificate', null);
  end if;

  select *
  into cert
  from public.certificates
  where upper(certificate_id) = normalized
  limit 1;

  if not found then
    v_status := 'not_found';
    insert into public.verification_logs (certificate_id, verification_status)
    values (normalized, v_status);

    return jsonb_build_object('status', v_status, 'certificate', null);
  end if;

  if cert.status = 'revoked' then
    v_status := 'revoked';
  else
    v_status := 'verified';
  end if;

  insert into public.verification_logs (certificate_id, verification_status)
  values (cert.certificate_id, v_status);

  return jsonb_build_object(
    'status', v_status,
    'certificate', jsonb_build_object(
      'certificate_id', cert.certificate_id,
      'student_name', cert.student_name,
      'certificate_title', cert.certificate_title,
      'course_name', cert.course_name,
      'issuing_organization', cert.issuing_organization,
      'issue_date', cert.issue_date
    )
  );
end;
$$;

-- -----------------------------------------------------------------------------
-- Row Level Security
-- -----------------------------------------------------------------------------
alter table public.admin_profiles enable row level security;
alter table public.certificates enable row level security;
alter table public.verification_logs enable row level security;
alter table public.contact_messages enable row level security;

-- Drop existing policies if re-running
drop policy if exists "admins can read own profile" on public.admin_profiles;
drop policy if exists "admins can update own profile" on public.admin_profiles;
drop policy if exists "admins can read all admin profiles" on public.admin_profiles;
drop policy if exists "admins manage certificates" on public.certificates;
drop policy if exists "admins read verification logs" on public.verification_logs;
drop policy if exists "anyone can submit contact" on public.contact_messages;
drop policy if exists "admins read contact messages" on public.contact_messages;
drop policy if exists "admins delete contact messages" on public.contact_messages;

-- admin_profiles: no public access; admins can read all, update own
create policy "admins can read all admin profiles"
  on public.admin_profiles
  for select
  to authenticated
  using (public.is_admin());

create policy "admins can update own profile"
  on public.admin_profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- No INSERT/DELETE policies for admin_profiles on purpose.
-- Create admins only via SQL / Dashboard (service role).

-- certificates: admin-only table access (public uses verify_certificate RPC)
create policy "admins manage certificates"
  on public.certificates
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- verification_logs: admins read only; inserts happen inside the RPC
create policy "admins read verification logs"
  on public.verification_logs
  for select
  to authenticated
  using (public.is_admin());

-- contact_messages: anonymous insert, admin read/delete
create policy "anyone can submit contact"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (
    char_length(trim(name)) between 2 and 120
    and char_length(trim(subject)) between 3 and 200
    and char_length(trim(message)) between 10 and 4000
    and char_length(email) between 5 and 255
  );

create policy "admins read contact messages"
  on public.contact_messages
  for select
  to authenticated
  using (public.is_admin());

create policy "admins delete contact messages"
  on public.contact_messages
  for delete
  to authenticated
  using (public.is_admin());

-- -----------------------------------------------------------------------------
-- Grants
-- -----------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;

grant select, update on public.admin_profiles to authenticated;

grant select, insert, update, delete on public.certificates to authenticated;

grant select on public.verification_logs to authenticated;

grant insert on public.contact_messages to anon, authenticated;
grant select, delete on public.contact_messages to authenticated;

grant execute on function public.is_admin() to authenticated;
grant execute on function public.next_certificate_id() to authenticated;
grant execute on function public.verify_certificate(text) to anon, authenticated;

-- -----------------------------------------------------------------------------
-- FIRST ADMIN SETUP (run after creating the user in Authentication)
-- 1. Dashboard → Authentication → Users → Add user (email + password)
-- 2. Copy the user's UUID
-- 3. Uncomment and run:
--
-- insert into public.admin_profiles (id, full_name, email)
-- values (
--   'PASTE-AUTH-USER-UUID-HERE',
--   'CertiVerify Admin',
--   'admin@example.com'
-- );
-- -----------------------------------------------------------------------------
