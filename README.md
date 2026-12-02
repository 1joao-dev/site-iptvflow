# IPTV FLOW — Plataforma comercial

Site multi-página Next.js para planos, contas individuais, checkout, área do cliente, painel administrativo e suporte.

## Funcionalidades
- Next.js 15 + React 19 + TypeScript + Framer Motion.
- Cadastro, login, confirmação de e-mail e recuperação de senha via Supabase Auth.
- Área do cliente com perfil, pedidos, planos e vencimentos.
- Painel administrativo protegido por papel no banco de dados.
- Planos: 24 horas, 7 dias, 30 dias, 90 dias, 1 ano e vitalício.
- Stripe Checkout e webhook assinado.
- Supabase para perfis, funções, pedidos, assinaturas e chamados.
- Resend opcional para notificações de e-mail.

## Banco e autenticação
1. Restaure/ative o projeto Supabase destinado exclusivamente ao IPTV FLOW.
2. Execute `supabase/schema.sql` no SQL Editor.
3. Configure no Vercel `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`.
4. Configure os URLs de redirecionamento do Supabase Auth para o domínio de produção e os previews necessários.
5. Crie sua conta em `/cadastro`, confirme o e-mail e execute `supabase/SETUP_ADMIN.sql` substituindo o e-mail pelo seu.
6. Acesse `/admin/login`. Clientes usam `/login` e `/cadastro`.

As senhas são armazenadas e validadas pelo Supabase Auth; o site nunca grava senhas em tabelas próprias. O papel admin é mantido em `user_roles`, não em metadados editáveis pelo cliente. RLS impede que clientes leiam compras e dados de outros usuários.

## Checkout e assinaturas
1. Crie no Stripe um preço para cada período: 24h, 7d, 30d, 90d, 365d e vitalício.
2. Configure `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` e os seis `STRIPE_PRICE_*`.
3. Cadastre `https://SEU-DOMINIO/api/webhook` no Stripe para `checkout.session.completed` e `checkout.session.async_payment_succeeded`.
4. O checkout exige login e vincula a sessão ao ID autenticado do cliente.
5. O webhook grava o pedido e cria a assinatura como `pending_activation`. O administrador ativa a assinatura no painel; a data de vencimento começa no momento da ativação. Vitalício não recebe data de vencimento.

A página de retorno do checkout não comprova pagamento. A confirmação é feita apenas pelo webhook assinado do Stripe.

## Suporte e e-mail
Chamados são gravados em `support_tickets` e aparecem no painel admin. Se o cliente estiver logado, o chamado fica associado ao seu ID. Configure Resend para notificações por e-mail.

## Entrega do serviço
O painel permite ativar a assinatura após validar a entrega. A integração de provisionamento automático depende da API documentada do provedor autorizado; nenhuma API de terceiros foi presumida.

## Segurança e publicação
- Nunca exponha `SUPABASE_SERVICE_ROLE_KEY` em variáveis `NEXT_PUBLIC_*`.
- O primeiro admin é promovido manualmente por SQL após cadastro e confirmação de e-mail.
- Configure SMTP confiável para confirmação e recuperação de senha.
- Defina preços, política de cancelamento, prazos, compatibilidade e atendimento.
- Disponibilize somente conteúdos e serviços que a operação tenha autorização para distribuir.
- Rode `npm run build` e teste cadastro, login, RLS, checkout e webhook em modo de teste antes de ativar cobranças reais.
