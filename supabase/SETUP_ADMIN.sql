-- 1. Crie sua conta normalmente em /cadastro e confirme o e-mail.
-- 2. Substitua o endereço abaixo pelo e-mail exato usado no cadastro.
-- 3. Execute este SQL no Supabase SQL Editor para conceder o papel administrativo.
insert into public.user_roles (user_id, role)
select id, 'admin'
from auth.users
where lower(email) = lower('SEU_EMAIL_AQUI')
on conflict (user_id) do update set role = 'admin';

-- Verifique se uma linha foi retornada:
select u.id, u.email, r.role
from auth.users u
join public.user_roles r on r.user_id = u.id
where lower(u.email) = lower('SEU_EMAIL_AQUI');
