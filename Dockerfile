# ---------- Etapa 1: build ----------
FROM node:20-alpine AS build
WORKDIR /app

# Variáveis VITE_* são embutidas no build (são públicas).
ARG VITE_CRM_URL=""
ARG VITE_WHATSAPP_NUMBER="5534992465078"
ARG VITE_LEAD_WEBHOOK_URL=""
ARG VITE_SITE_URL="https://gestao.integradata.app.br"
ENV VITE_CRM_URL=$VITE_CRM_URL \
    VITE_WHATSAPP_NUMBER=$VITE_WHATSAPP_NUMBER \
    VITE_LEAD_WEBHOOK_URL=$VITE_LEAD_WEBHOOK_URL \
    VITE_SITE_URL=$VITE_SITE_URL

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
# Diagnóstico: mostra só se a variável está definida, nunca o valor.
RUN echo "VITE_CRM_URL: $([ -n "$VITE_CRM_URL" ] && echo definida || echo 'VAZIA (botão Área do cliente desabilitado)')" \
 && echo "VITE_LEAD_WEBHOOK_URL: $([ -n "$VITE_LEAD_WEBHOOK_URL" ] && echo definida || echo VAZIA)" \
 && npm run build

# ---------- Etapa 2: Nginx ----------
FROM nginx:1.27-alpine
LABEL app=integradata-site
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost/ >/dev/null || exit 1
CMD ["nginx", "-g", "daemon off;"]
