create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  stripe_session_id text unique not null,
  stripe_payment_intent_id text,
  customer_email text,
  customer_name text,
  plan_id text not null,
  plan_name text not null,
  amount_total integer,
  currency text,
  payment_status text not null default 'pending',
  fulfillment_status text not null default 'pending_activation',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.support_tickets (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  topic text not null,
  message text not null,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

-- Perfil público mínimo do cliente. Senhas ficam exclusivamente no Supabase Auth.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- A função do usuário é controlada pelo banco; nunca aceite role enviada pelo navegador.
create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.orders
  add column if not exists user_id uuid references auth.users(id) on delete set null;
alter table public.support_tickets
  add column if not exists user_id uuid references auth.users(id) on delete set null;

-- Vincula compras antigas ao cadastro quando o e-mail corresponder.
update public.orders o
set user_id = u.id
from auth.users u
where o.user_id is null
  and o.customer_email is not null
  and lower(o.customer_email) = lower(u.email);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.orders(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_id text not null,
  plan_name text not null,
  duration_hours integer,
  status text not null default 'pending_activation'
    check (status in ('pending_activation', 'active', 'expired', 'cancelled')),
  starts_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_user_created_idx on public.orders(user_id, created_at desc);
create index if not exists subscriptions_user_created_idx on public.subscriptions(user_id, created_at desc);
create index if not exists support_tickets_user_created_idx on public.support_tickets(user_id, created_at desc);

-- Função privada para autorização administrativa; não depende de metadados editáveis pelo usuário.
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = (select auth.uid())
      and role = 'admin'
  );
$$;

revoke all on function private.is_admin() from public, anon;
grant execute on function private.is_admin() to authenticated;

-- O trigger cria automaticamente o perfil e a função customer para novos cadastros.
create or replace function public.handle_new_iptvflow_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'full_name', ''), new.email)
  on conflict (id) do update
    set email = excluded.email,
        full_name = case when public.profiles.full_name = '' then excluded.full_name else public.profiles.full_name end;

  insert into public.user_roles (user_id, role)
  values (new.id, 'customer')
  on conflict (user_id) do nothing;

  return new;
end;
$$;

revoke all on function public.handle_new_iptvflow_user() from public, anon, authenticated;
drop trigger if exists on_auth_user_created_iptvflow on auth.users;
create trigger on_auth_user_created_iptvflow
  after insert on auth.users
  for each row execute procedure public.handle_new_iptvflow_user();

-- Sincroniza e-mail quando o usuário altera o endereço de autenticação.
create or replace function public.sync_iptvflow_profile_email()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.email is distinct from old.email then
    update public.profiles
      set email = new.email, updated_at = now()
      where id = new.id;
  end if;
  return new;
end;
$$;

revoke all on function public.sync_iptvflow_profile_email() from public, anon, authenticated;
drop trigger if exists on_auth_user_email_updated_iptvflow on auth.users;
create trigger on_auth_user_email_updated_iptvflow
  after update of email on auth.users
  for each row execute procedure public.sync_iptvflow_profile_email();

-- Row Level Security: cliente consulta apenas os próprios registros; admin consulta e gerencia a operação.
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.orders enable row level security;
alter table public.subscriptions enable row level security;
alter table public.support_tickets enable row level security;

drop policy if exists "iptvflow_profiles_read_self_or_admin" on public.profiles;
create policy "iptvflow_profiles_read_self_or_admin"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or private.is_admin());

drop policy if exists "iptvflow_profiles_update_self" on public.profiles;
create policy "iptvflow_profiles_update_self"
  on public.profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

drop policy if exists "iptvflow_roles_read_self_or_admin" on public.user_roles;
create policy "iptvflow_roles_read_self_or_admin"
  on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()) or private.is_admin());

drop policy if exists "iptvflow_orders_read_owner_or_admin" on public.orders;
create policy "iptvflow_orders_read_owner_or_admin"
  on public.orders for select to authenticated
  using (user_id = (select auth.uid()) or private.is_admin());

drop policy if exists "iptvflow_orders_admin_update" on public.orders;
create policy "iptvflow_orders_admin_update"
  on public.orders for update to authenticated
  using (private.is_admin())
  with check (private.is_admin());

drop policy if exists "iptvflow_subscriptions_read_owner_or_admin" on public.subscriptions;
create policy "iptvflow_subscriptions_read_owner_or_admin"
  on public.subscriptions for select to authenticated
  using (user_id = (select auth.uid()) or private.is_admin());

drop policy if exists "iptvflow_subscriptions_admin_update" on public.subscriptions;
create policy "iptvflow_subscriptions_admin_update"
  on public.subscriptions for update to authenticated
  using (private.is_admin())
  with check (private.is_admin());

drop policy if exists "iptvflow_tickets_read_owner_or_admin" on public.support_tickets;
create policy "iptvflow_tickets_read_owner_or_admin"
  on public.support_tickets for select to authenticated
  using (user_id = (select auth.uid()) or private.is_admin());

drop policy if exists "iptvflow_tickets_admin_update" on public.support_tickets;
create policy "iptvflow_tickets_admin_update"
  on public.support_tickets for update to authenticated
  using (private.is_admin())
  with check (private.is_admin());

-- Concede acesso ao Data API somente aos papéis autenticados. RLS continua protegendo as linhas.
grant select on public.profiles to authenticated;
grant update (full_name) on public.profiles to authenticated;
grant select on public.user_roles to authenticated;
grant select on public.orders to authenticated;
grant update (fulfillment_status) on public.orders to authenticated;
grant select on public.subscriptions to authenticated;
grant update (status, starts_at, expires_at) on public.subscriptions to authenticated;
grant select on public.support_tickets to authenticated;
grant update (status) on public.support_tickets to authenticated;
