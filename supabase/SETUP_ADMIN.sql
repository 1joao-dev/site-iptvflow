-- Crie sua conta normalmente em /cadastro e confirme o e-mail.
-- Substitua o endereço abaixo pelo e-mail exato usado no cadastro.
insert into public.flow_user_roles(user_id,role)
select id,'admin' from auth.users
where lower(email)=lower('SEU_EMAIL_AQUI')
on conflict(user_id) do update set role='admin';

-- Verifique a promoção:
select u.id,u.email,r.role
from auth.users u
join public.flow_user_roles r on r.user_id=u.id
where lower(u.email)=lower('SEU_EMAIL_AQUI');
