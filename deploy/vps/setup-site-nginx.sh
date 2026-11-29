#!/usr/bin/env bash
# Configura o domínio do site no nginx compartilhado da VPS (container clinicmedia_nginx).
#
# Uso (como root na VPS):
#   bash setup-site-nginx.sh http                  # 1) bloco HTTP (permite validar o Let's Encrypt)
#   EMAIL=voce@exemplo.com bash setup-site-nginx.sh cert   # 2) emite o certificado
#   bash setup-site-nginx.sh https                 # 3) bloco final HTTPS + redirect
#   bash setup-site-nginx.sh remove                # remove o bloco do site
#
# Segurança: faz backup do nginx.conf, valida com `nginx -t` e restaura o backup se falhar.
# O arquivo é reescrito no mesmo inode (cat >), o que mantém o bind mount do container funcionando.
set -euo pipefail

DOMAIN="gestao.integradata.app.br"
UPSTREAM="integradata_site"
CONF="/root/clinicmedia/nginx.conf"
NGINX="clinicmedia_nginx"
LE_CONF="/opt/integradata-automation/certbot/conf"
LE_WWW="/opt/integradata-automation/certbot/www"
BEGIN_MARK="# BEGIN integradata-site"
END_MARK="# END integradata-site"

proxy_location() {
  cat <<'EOF'
    location / {
        resolver 127.0.0.11 valid=10s ipv6=off;
        set $integradata_site http://integradata_site:80;
        proxy_pass $integradata_site;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
EOF
}

block_http() {
  cat <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN};

    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }

$(proxy_location)
}
EOF
}

block_https() {
  cat <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN};

    location /.well-known/acme-challenge/ {
        root /var/www/certbot;
    }

    location / {
        return 301 https://\$host\$request_uri;
    }
}

server {
    listen 443 ssl;
    listen [::]:443 ssl;
    server_name ${DOMAIN};

    ssl_certificate     /etc/letsencrypt/live/${DOMAIN}/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/${DOMAIN}/privkey.pem;

    add_header Strict-Transport-Security "max-age=31536000" always;

$(proxy_location)
}
EOF
}

apply_block() {
  local block="$1"
  local backup="${CONF}.bak.$(date +%Y%m%d%H%M%S)"
  local clean tmp last
  clean="$(mktemp)"; tmp="$(mktemp)"
  cp -p "$CONF" "$backup"
  echo "Backup: $backup"

  # remove versão anterior do bloco (idempotente)
  awk -v b="$BEGIN_MARK" -v e="$END_MARK" '$0==b{skip=1} !skip{print} $0==e{skip=0}' "$CONF" > "$clean"

  if [ -n "$block" ]; then
    # insere antes do último "}" da coluna 0 (fechamento do bloco http)
    last="$(grep -n '^}[[:space:]]*$' "$clean" | tail -1 | cut -d: -f1)"
    if [ -z "$last" ]; then
      echo "ERRO: não encontrei o fechamento do bloco http em $CONF"; rm -f "$clean" "$tmp"; exit 1
    fi
    {
      head -n $((last - 1)) "$clean"
      echo "$BEGIN_MARK"
      echo "$block"
      echo "$END_MARK"
      tail -n +"$last" "$clean"
    } > "$tmp"
  else
    cp "$clean" "$tmp"
  fi

  cat "$tmp" > "$CONF"
  rm -f "$clean" "$tmp"

  if docker exec "$NGINX" nginx -t; then
    docker exec "$NGINX" nginx -s reload
    echo "OK: nginx recarregado."
  else
    echo "ERRO: configuração inválida. Restaurando backup..."
    cat "$backup" > "$CONF"
    docker exec "$NGINX" nginx -t && docker exec "$NGINX" nginx -s reload || true
    exit 1
  fi
}

case "${1:-}" in
  http)   apply_block "$(block_http)" ;;
  https)
    if [ ! -f "${LE_CONF}/live/${DOMAIN}/fullchain.pem" ]; then
      echo "ERRO: certificado não encontrado em ${LE_CONF}/live/${DOMAIN}. Rode o passo 'cert' antes."; exit 1
    fi
    apply_block "$(block_https)" ;;
  remove) apply_block "" ;;
  cert)
    : "${EMAIL:?Informe o e-mail: EMAIL=voce@exemplo.com bash $0 cert}"
    docker run --rm \
      -v "${LE_CONF}:/etc/letsencrypt" \
      -v "${LE_WWW}:/var/www/certbot" \
      certbot/certbot certonly --webroot -w /var/www/certbot \
      -d "$DOMAIN" --email "$EMAIL" --agree-tos --no-eff-email --non-interactive
    ;;
  *) echo "Uso: $0 http | cert | https | remove"; exit 1 ;;
esac
