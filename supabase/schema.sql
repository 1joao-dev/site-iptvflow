create extension if not exists pgcrypto;

-- Todas as tabelas do site usam o prefixo flow_ para não colidir com o banco do gerador IPTV existente.
create table if not exists public.flow_orders (
  id uuid primary key default gen_random_uuid(),
  stripe_session_id text unique not null,
  stripe_payment_intent_id text,
  user_id uuid references auth.users(id) on delete set null,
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

create table if not exists public.flow_support_tickets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  email text not null,
  topic text not null,
  message text not null,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

create table if not exists public.flow_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.flow_user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.flow_subscriptions (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.flow_orders(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_id text not null,
  plan_name text not null,
  duration_hours integer,
  status text not null default 'pending_activation'
    check (status in ('pending_activation','active','expired','cancelled')),
  starts_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists flow_orders_user_created_idx on public.flow_orders(user_id,created_at desc);
create index if not exists flow_subscriptions_user_created_idx on public.flow_subscriptions(user_id,created_at desc);
create index if not exists flow_tickets_user_created_idx on public.flow_support_tickets(user_id,created_at desc);

create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create or replace function private.flow_is_admin()
returns boolean language sql stable security definer set search_path=''
as $$
  select exists(select 1 from public.flow_user_roles where user_id=(select auth.uid()) and role='admin');
$$;
revoke all on function private.flow_is_admin() from public,anon;
grant execute on function private.flow_is_admin() to authenticated;

create or replace function public.flow_handle_new_user()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  insert into public.flow_profiles(id,full_name,email)
  values(new.id,coalesce(new.raw_user_meta_data->>'full_name',''),new.email)
  on conflict(id) do update set email=excluded.email;
  insert into public.flow_user_roles(user_id,role) values(new.id,'customer') on conflict(user_id) do nothing;
  return new;
end;
$$;
revoke all on function public.flow_handle_new_user() from public,anon,authenticated;
drop trigger if exists flow_on_auth_user_created on auth.users;
create trigger flow_on_auth_user_created after insert on auth.users for each row execute procedure public.flow_handle_new_user();

create or replace function public.flow_sync_user_email()
returns trigger language plpgsql security definer set search_path=''
as $$
begin
  if new.email is distinct from old.email then
    update public.flow_profiles set email=new.email,updated_at=now() where id=new.id;
  end if;
  return new;
end;
$$;
revoke all on function public.flow_sync_user_email() from public,anon,authenticated;
drop trigger if exists flow_on_auth_email_updated on auth.users;
create trigger flow_on_auth_email_updated after update of email on auth.users for each row execute procedure public.flow_sync_user_email();

alter table public.flow_profiles enable row level security;
alter table public.flow_user_roles enable row level security;
alter table public.flow_orders enable row level security;
alter table public.flow_subscriptions enable row level security;
alter table public.flow_support_tickets enable row level security;

drop policy if exists flow_profiles_read_self_admin on public.flow_profiles;
create policy flow_profiles_read_self_admin on public.flow_profiles for select to authenticated using(id=(select auth.uid()) or private.flow_is_admin());
drop policy if exists flow_profiles_update_self on public.flow_profiles;
create policy flow_profiles_update_self on public.flow_profiles for update to authenticated using(id=(select auth.uid())) with check(id=(select auth.uid()));

drop policy if exists flow_roles_read_self_admin on public.flow_user_roles;
create policy flow_roles_read_self_admin on public.flow_user_roles for select to authenticated using(user_id=(select auth.uid()) or private.flow_is_admin());

drop policy if exists flow_orders_read_owner_admin on public.flow_orders;
create policy flow_orders_read_owner_admin on public.flow_orders for select to authenticated using(user_id=(select auth.uid()) or private.flow_is_admin());
drop policy if exists flow_orders_admin_update on public.flow_orders;
create policy flow_orders_admin_update on public.flow_orders for update to authenticated using(private.flow_is_admin()) with check(private.flow_is_admin());

drop policy if exists flow_subscriptions_read_owner_admin on public.flow_subscriptions;
create policy flow_subscriptions_read_owner_admin on public.flow_subscriptions for select to authenticated using(user_id=(select auth.uid()) or private.flow_is_admin());
drop policy if exists flow_subscriptions_admin_update on public.flow_subscriptions;
create policy flow_subscriptions_admin_update on public.flow_subscriptions for update to authenticated using(private.flow_is_admin()) with check(private.flow_is_admin());

drop policy if exists flow_tickets_read_owner_admin on public.flow_support_tickets;
create policy flow_tickets_read_owner_admin on public.flow_support_tickets for select to authenticated using(user_id=(select auth.uid()) or private.flow_is_admin());
drop policy if exists flow_tickets_admin_update on public.flow_support_tickets;
create policy flow_tickets_admin_update on public.flow_support_tickets for update to authenticated using(private.flow_is_admin()) with check(private.flow_is_admin());

grant select on public.flow_profiles to authenticated;
grant update(full_name) on public.flow_profiles to authenticated;
grant select on public.flow_user_roles to authenticated;
grant select on public.flow_orders to authenticated;
grant update(fulfillment_status) on public.flow_orders to authenticated;
grant select on public.flow_subscriptions to authenticated;
grant update(status,starts_at,expires_at) on public.flow_subscriptions to authenticated;
grant select on public.flow_support_tickets to authenticated;
grant update(status) on public.flow_support_tickets to authenticated;
