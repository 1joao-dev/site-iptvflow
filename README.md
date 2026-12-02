# IPTV FLOW — Plataforma comercial

Plataforma multi-página Next.js com cadastro, login, área do cliente, painel administrativo, checkout e suporte.

## Funcionalidades
- Cadastro, login, confirmação de e-mail e recuperação de senha via Supabase Auth.
- Perfis e papéis customer/admin separados e protegidos por RLS.
- Área do cliente com histórico de pedidos, planos e vencimentos.
- Painel administrativo com clientes, pedidos, ativações e chamados.
- Planos: 24 horas, 7 dias, 30 dias, 90 dias, 1 ano e vitalício.
- Stripe Checkout com webhook assinado.
- Supabase e Resend para persistência e notificações.

## Banco e autenticação
1. Ative o projeto Supabase dedicado ao IPTV FLOW.
2. Execute `supabase/schema.sql` no SQL Editor.
3. Configure no Vercel `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`.
4. Configure os URLs de redirecionamento do Supabase Auth para o domínio de produção.
5. Crie sua conta em `/cadastro`, confirme o e-mail e execute `supabase/SETUP_ADMIN.sql` substituindo o e-mail.
6. Acesse `/admin/login`. Clientes usam `/login` e `/cadastro`.

As senhas ficam exclusivamente no Supabase Auth. As tabelas do site usam prefixo `flow_` para não colidir com outras tabelas do projeto IPTV. O papel admin é controlado no banco, não por metadados editáveis pelo usuário. RLS limita cada cliente aos próprios registros.

## Checkout e assinaturas
Crie um preço Stripe para cada período e configure `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` e os seis `STRIPE_PRICE_*`. Cadastre `https://SEU-DOMINIO/api/webhook` para `checkout.session.completed` e `checkout.session.async_payment_succeeded`.

O checkout exige login e associa a sessão ao ID do cliente. O webhook cria pedido e assinatura como `pending_activation`. O administrador ativa o plano; o vencimento começa no momento da ativação. Vitalício não recebe vencimento programado.

## Suporte e entrega
Chamados são gravados em `flow_support_tickets`. Se o cliente estiver logado, o chamado é associado ao seu ID. Configure Resend para notificações. A integração de provisionamento automático depende da API documentada do provedor autorizado.

## Segurança e publicação
- Nunca exponha `SUPABASE_SERVICE_ROLE_KEY` em variáveis `NEXT_PUBLIC_*`.
- O primeiro admin é promovido manualmente por SQL após cadastro e confirmação do e-mail.
- Configure SMTP confiável para confirmação e recuperação de senha.
- Defina preços, política de cancelamento, prazos e compatibilidade antes das vendas.
- Disponibilize somente conteúdos e serviços que a operação esteja autorizada a distribuir.
