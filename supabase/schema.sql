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
  fulfillment_status text not null default 'awaiting_delivery',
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
alter table public.orders enable row level security;
alter table public.support_tickets enable row level security;
-- Não crie políticas públicas de leitura/escrita. As rotas do servidor usam
-- SUPABASE_SERVICE_ROLE_KEY e nunca expõem essa chave ao navegador.
