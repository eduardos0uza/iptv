# HidenSystems – Site de captação e gestão de assinaturas (Front-end)

Este projeto entrega um front-end completo e responsivo para captação de clientes de IPTV, com páginas essenciais, painel do cliente e administrativo, e placeholders para integração com pagamentos e autenticação segura.

## Páginas
- `index.html`: apresentação dos serviços e chamadas para ação.
- `plans.html`: planos Mensal (30 dias), Trimestral (90 dias), Anual (365 dias).
- `signup.html` e `login.html`: cadastro e login de clientes.
- `dashboard.html`: painel do cliente (status da assinatura, faturas, recorrência).
- `admin.html`: painel administrativo com métricas e tabela de assinaturas.
- `support.html`: suporte ao cliente com formulário e contatos.

## Tecnologias
- HTML, CSS (responsivo), JavaScript.
- Chart.js para gráficos simples no admin.
- `assets/js/api.js` possui modo `mock` para navegação sem backend.
- `assets/js/config.js` define `apiBaseUrl` e chaves de gateways.

## Integrações de Pagamento
Integrações reais exigem backend:
- Mercado Pago: gerar preferência via API (server-side) e redirecionar para checkout. Habilitar assinaturas para recorrência.
- PagSeguro: criar sessão, checkout/assinaturas e enviar notificações.
No front-end, `startCheckout(planId)` apenas redireciona para a URL retornada do backend.

## Autenticação e Segurança
- Autenticação real deve ser feita no backend (JWT/Sessions, cookies HTTPOnly).
- SSL: habilitar HTTPS no servidor (Let's Encrypt, Cloudflare ou provedor) e HSTS.
- Proteção DDoS: usar WAF/CDN (Cloudflare/AWS/Azure), rate limiting e caching.
- Backup diário: snapshots do banco de dados e storage (ex.: RDS snapshots; S3/Blob Storage + versionamento).
- Notificações por e-mail: integrar com serviços como SendGrid, SES ou Postmark.

## Relatórios e Faturas
- Admin exibe métricas e gráfico simples (mock). Para dados reais, expor endpoints: `/admin/metrics` e `/admin/subscriptions`.
- Faturas: gerar PDFs no backend e disponibilizar links de download.

## Próximos Passos (Backend)
1. Implementar API em `apiBaseUrl` com:
   - `/auth/signup`, `/auth/login`, `/auth/logout` (sessions/JWT).
   - `/subscriptions/me`, `/subscriptions/update` (status, recorrência, cancelamento).
   - `/payments/checkout` (criar sessão/preferência com gateway e retornar URL).
   - `/admin/metrics`, `/admin/subscriptions` (autenticadas e autorizadas).
2. Persistência: banco de dados (PostgreSQL/MySQL) com modelos de Usuário, Assinatura, Fatura.
3. Jobs: rotinas para cobrança recorrente e envio de e-mails de renovação/lembranças.
4. Observabilidade: logs, métricas e alertas (Grafana/Datadog/Cloud provider).

## Desenvolvimento Local
Qualquer servidor estático funciona (ex.: `python -m http.server 8000`). Abra `index.html`.

## Licenças e Conteúdo
Certifique-se de respeitar as leis locais sobre transmissão de conteúdo e direitos autorais. Este projeto é um template front-end e não inclui conteúdo de streaming.