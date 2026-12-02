# IPTV FLOW — Plataforma comercial

Site multi-página em Next.js para apresentação de planos, checkout, acompanhamento de pedidos e central de suporte.

## Stack
- Next.js 15 + React 19 + TypeScript
- Framer Motion para transições e microinterações
- Stripe Checkout + webhook assinado para confirmação de pagamento
- Supabase para persistência de pedidos e chamados
- Resend opcional para e-mails transacionais

## Rodar localmente
1. Instale Node.js 20 ou superior.
2. Execute `npm install`.
3. Copie `.env.example` para `.env.local` e preencha as variáveis.
4. Execute `npm run dev` e abra `http://localhost:3000`.

## Configurar pagamentos
1. Crie no Stripe os preços mensal, trimestral e anual.
2. Copie os Price IDs para `STRIPE_PRICE_MENSAL`, `STRIPE_PRICE_TRIMESTRAL` e `STRIPE_PRICE_ANUAL`.
3. Configure `STRIPE_SECRET_KEY`.
4. Cadastre o webhook `https://SEU-DOMINIO/api/webhook` para `checkout.session.completed` e `checkout.session.async_payment_succeeded`.
5. Salve o signing secret em `STRIPE_WEBHOOK_SECRET`.

A página de retorno não é considerada prova de pagamento. A confirmação confiável é feita pelo webhook assinado do Stripe.

## Configurar Supabase
1. Crie um projeto Supabase.
2. Execute `supabase/schema.sql` no SQL Editor.
3. Configure `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` nas variáveis de ambiente do servidor.
4. Nunca use a service role key em variáveis `NEXT_PUBLIC_*`.

## E-mail e suporte
Configure Resend e um domínio remetente verificado para enviar confirmações e notificações. Os chamados são gravados em `support_tickets`. O assistente virtual responde perguntas frequentes no navegador; WhatsApp automatizado ou IA generativa exigem integração oficial e credenciais próprias.

## Entrega do serviço
O webhook registra pedidos pagos com status `awaiting_delivery`. A entrega automática de credenciais/serviço depende da API documentada do provedor autorizado. Não foi inventada uma integração de provisionamento sem conhecer essa API.

## Antes de publicar
- Substituir textos, preços e duração dos planos em `lib/plans.ts`.
- Configurar Stripe, Supabase, domínio, e-mail e canal oficial de atendimento.
- Informar prazos, política de cancelamento/reembolso, compatibilidade e horários de suporte.
- Disponibilizar somente conteúdos e serviços que a operação esteja autorizada a distribuir.
- Executar `npm run build` e validar os fluxos em ambiente de teste antes de ativar pagamentos reais.
