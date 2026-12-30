import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@supabase/supabase-js";
import { config } from "../../root/config";

let supabaseClient: SupabaseClient | null = null;

export const getSupabaseClient = () => {
  if (!supabaseClient) {
    supabaseClient = createClient(
      config.supabaseUrl!,
      config.supabasePublishableKey!,
      // Em produção o CRM fica no esquema crm do Supabase da Conta da Rede.
      { db: { schema: config.supabaseSchema || "public" } },
      // O tipo do cliente fixa "public"; o esquema real vem da configuração.
    ) as unknown as SupabaseClient;
  }
  return supabaseClient;
};
