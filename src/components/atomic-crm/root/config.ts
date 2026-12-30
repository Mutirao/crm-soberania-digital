/**
 * Deployment settings (Supabase instance, inbound email...), read at runtime
 * so that one build can be deployed to any environment.
 *
 * They come from window._atomicCrmConfig, set by the config.js file that
 * index.html loads before the app, rendered by scripts/renderRuntimeConfig.ts.
 */
export interface RuntimeConfig {
  supabaseUrl?: string;
  supabasePublishableKey?: string;
  isDemo?: boolean;
  inboundEmail?: string;
  attachmentsBucket?: string;
  googleWorkplaceDomain?: string;
  disableEmailPasswordAuthentication?: boolean;
  /** Esquema do Postgres com as tabelas do CRM (padrão public). Em produção: crm. */
  supabaseSchema?: string;
  /** Entrada pelo celular com código (Conta da Rede, código no WhatsApp). */
  phoneAuthentication?: boolean;
  /** Chave pública do Turnstile, exigido pelo Supabase Auth no envio do código. */
  turnstileSiteKey?: string;
}

declare global {
  interface Window {
    _atomicCrmConfig?: RuntimeConfig;
  }
}

export const config: RuntimeConfig = window._atomicCrmConfig ?? {};
