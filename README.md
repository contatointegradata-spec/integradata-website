# Integradata — site institucional

Landing page + portfólio da Integradata (automação, software sob medida, consultoria, dados e growth marketing tech).

**Stack:** Vue 3 + Vite + Tailwind CSS (JavaScript). Site 100% estático: o build gera `dist/`, servido por Nginx.

## Requisitos

- Node.js 18+ (recomendado 20 LTS)
- npm
- Docker (opcional, para deploy)

## Rodando localmente

```bash
cp .env.example .env   # ajuste os valores
npm install
npm run dev            # http://localhost:5173
```

## Build de produção

```bash
npm run build          # gera dist/
npm run preview        # serve o dist/ em http://localhost:4173
```

## Variáveis de ambiente

Definidas em `.env` (veja `.env.example`). São lidas **no momento do build** e ficam **públicas** no JavaScript final — não coloque segredos.

| Variável | Uso | Se vazia |
| --- | --- | --- |
| `VITE_CRM_URL` | Botão "Área do cliente" (abre em nova aba) | Botão desabilitado + aviso no console |
| `VITE_WHATSAPP_NUMBER` | Links `wa.me` (DDI+DDD+número, só dígitos) | Usa 5534992465078 |
| `VITE_LEAD_WEBHOOK_URL` | Webhook do n8n que recebe o formulário | Formulário mostra erro com atalho para o WhatsApp |
| `VITE_SITE_URL` | Canonical e Open Graph no `index.html` | — (defina sempre) |

### Payload enviado ao webhook (POST, JSON)

```json
{
  "name": "Maria",
  "whatsapp": "5534999999999",
  "businessType": "Clínica de estética",
  "message": "Quero automatizar confirmações de agendamento",
  "source": "site-integradata",
  "page": "https://gestao.integradata.app.br/",
  "submittedAt": "2026-11-29T18:00:00.000Z"
}
```

No n8n, use um nó **Webhook** (método POST) e, em *Options → Allowed Origins (CORS)*, libere o domínio do site. Responda com status 2xx para o formulário exibir sucesso.

## Docker

```bash
docker build -t integradata-site \
  --build-arg VITE_CRM_URL=https://crm.seudominio.com.br \
  --build-arg VITE_LEAD_WEBHOOK_URL=https://n8n.seudominio.com.br/webhook/lead-site \
  --build-arg VITE_SITE_URL=https://gestao.integradata.app.br \
  .

docker run -d --name integradata-site -p 8080:80 --restart unless-stopped integradata-site
# http://localhost:8080
```

O `Dockerfile` é multi-stage: `node:20-alpine` faz o build e `nginx:alpine` serve o `dist/` com a config de `nginx.conf` (gzip, cache longo em `/assets`, cabeçalhos de segurança). Na VPS, coloque um proxy reverso com HTTPS (ex.: Nginx/Caddy/Traefik + Let's Encrypt) na frente do container.

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Todos os textos do site | `src/content/site.js` |
| Cores da marca | `tailwind.config.js` (`navy`, `brand`) |
| Logo | `src/assets/logo-integradata.jpg` e `logo-integradata-sm.jpg` |
| Favicon / imagem de compartilhamento | `public/favicon.png`, `public/apple-touch-icon.png`, `public/og-image.jpg` |
| Title, description, Open Graph | `index.html` |
| Domínio (canonical, OG, robots.txt, sitemap.xml) | variável `VITE_SITE_URL` (os dois arquivos são gerados no build, em `vite.config.js`) |

Procure por `TODO` no código para os pontos que precisam de revisão (prints do portfólio, links das redes sociais).

## Estrutura

```
src/
  components/        # uma seção por componente + ui/ (Icon, BaseButton, SectionTitle)
  composables/       # useLeadForm.js (validação + envio do formulário)
  config/env.js      # leitura das variáveis VITE_*
  content/site.js    # textos
public/              # favicon, og-image, robots.txt, sitemap.xml
```

## CI/CD (GitHub Actions → VPS)

Workflow: `.github/workflows/deploy.yml`

| Evento | O que acontece |
| --- | --- |
| Pull request para `main` | `npm ci` + `npm run build` (validação) |
| Push na `main` (ou execução manual) | build → imagem `ghcr.io/contatointegradata-spec/integradata-website:<sha>` → SSH na VPS → `docker pull` + recria o container `integradata_site` → espera healthcheck (rollback automático para a versão anterior se falhar) |

Na VPS, o container `integradata_site` não expõe porta: ele entra na mesma rede Docker do `clinicmedia_nginx`, que faz o proxy de `gestao.integradata.app.br` (configurado pelo script `deploy/vps/setup-site-nginx.sh`: `http` → `cert` → `https`).

**Configuração no GitHub** (Settings → Secrets and variables → Actions):

| Tipo | Nome | Valor |
| --- | --- | --- |
| Secret | `VPS_HOST` | `2.25.185.223` |
| Secret | `VPS_USER` | `root` |
| Secret | `VPS_SSH_KEY` | chave privada gerada para o GitHub Actions |
| Secret (opcional) | `VPS_PORT` | porta SSH, se não for 22 |
| Variable | `VPS_DOCKER_NETWORK` | `integradata_proxy` |
| Variable | `VITE_SITE_URL` | `https://gestao.integradata.app.br` |
| Variable | `VITE_CRM_URL` | URL do CRM |
| Variable | `VITE_LEAD_WEBHOOK_URL` | URL do webhook do n8n |
| Variable | `VITE_WHATSAPP_NUMBER` | `5534992465078` |

> As `VITE_*` são **embutidas no JavaScript durante o build da imagem**, não lidas em runtime.
> O workflow aceita o valor em *Variables* (recomendado: são públicas no site de qualquer forma) ou em *Secrets*.
> Se uma delas estiver vazia, o job mostra um aviso "Variáveis VITE ausentes".
>
> Depois de criar ou alterar uma `VITE_*`, rode o **workflow inteiro** (push na `main` ou **Run workflow**).
> Usar "Re-run" só no job *Deploy na VPS* reaproveita a imagem antiga, ainda sem as variáveis.

Para reimplantar sem novo commit: aba **Actions → CI/CD — site Integradata → Run workflow**.

## Animações

Sem bibliotecas de animação: tudo em CSS, `IntersectionObserver` e SVG/Canvas nativos (`src/composables/motion.js`).

- `v-reveal` / `v-reveal.stagger` (diretiva global): fade + deslocamento ao entrar na tela.
- `ui/FxCard.vue`: elevação, spotlight que segue o mouse, borda em gradiente e tilt 3D (`tilt`).
- `ui/NetworkBackground.vue`: rede de nós do hero (canvas, ~30 fps, pausa fora da tela).
- `ui/AutomationFlow.vue`: diagrama do fluxo de automação com pulsos em SVG (SMIL).
- Com `prefers-reduced-motion: reduce`, nada se move e todo o conteúdo aparece direto.

## Vídeo institucional

O vídeo em loop da seção "Integradata em ação" (`src/components/ShowcaseSection.vue`) é gerado a partir de uma cena
animada em `scripts/video/scene.html`, que lê os textos de `src/content/site.js` e os ícones de `ui/Icon.vue`.
Depois de mudar o conteúdo, regrave com:

```bash
npm run video
```

Precisa de Playwright com Chromium e `ffmpeg` (com `libvpx-vp9` e `libx264`). O comando gera `src/assets/video/`
(webm + mp4 em 720p e o poster em webp) e um master em 1080p na pasta temporária, útil para redes sociais.
Para conferir um instante sem gravar tudo: `npm run video -- --preview 9.5`.
