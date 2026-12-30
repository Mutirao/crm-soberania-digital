#!/bin/sh
# Build de produção do CRM (Supabase base.mutirao.org.br, esquema crm, entrada pelo celular). Não imprime a chave.
set -e
cd /mnt/data/code/soberania-digital/crm
K=$(kubectl -n soberania-site get secret site-supabase -o jsonpath='{.data.PUBLIC_SUPABASE_ANON_KEY}' | base64 -d)
env -i PATH="$PATH" HOME="$HOME" NODE_OPTIONS=--max-old-space-size=1536 \
  VITE_SUPABASE_URL=https://base.mutirao.org.br VITE_SB_PUBLISHABLE_KEY="$K" VITE_SUPABASE_SCHEMA=crm \
  VITE_PHONE_AUTHENTICATION=true VITE_DISABLE_EMAIL_PASSWORD_AUTHENTICATION=true \
  VITE_TURNSTILE_SITEKEY=0x4AAAAAAG_DO-nMBABuEqb3 VITE_IS_DEMO=false \
  npx vite build --mode production 2>&1 | tail -3
sed -E 's/("supabasePublishableKey": ")[^"]{10}[^"]*/\1***/' dist/config.js
echo "restos locais no build: $(grep -rlE 'inbound.postmarkapp|127\.0\.0\.1:54421|blessed\.tailf51a1a' dist | wc -l)"
du -sh dist
