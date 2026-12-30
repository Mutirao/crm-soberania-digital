"""Gera o esquema `crm` para o Supabase de produção a partir do dump do CRM local (esquema public).
Mudanças em relação ao Atomic CRM original:
  - tudo em `crm` (não mistura com as tabelas do Farol em public);
  - sem gatilho em auth.users: ninguém vira membro da equipe só por ter Conta da Rede;
  - RLS: só membros ativos da equipe (crm.sales) leem e escrevem; anon só vê o init_state;
  - sem consulta externa: get_domain_favicon devolve null; sem chamadas à função de anexos;
  - fora: as visões de integração locais (rede_mapas_agentes, rede_decidim_reunioes, rede_pessoas_sistemas).
Saída: crm_esquema.sql"""
import re, sys
D = "/home/lucas/.hermes/cache/scratch/crm-prod"
t = open(f"{D}/esquema_public.sql").read()

# 1. separa em blocos do pg_dump (cada objeto começa com "--\n-- Name:")
blocos = re.split(r"\n(?=--\n-- Name: )", t)
fora_nomes = ("rede_mapas_agentes", "rede_decidim_reunioes", "rede_pessoas_sistemas", "handle_new_user", "handle_update_user",
              "cleanup_note_attachments", "get_note_attachments_function_url")
saida, tirados = [], []
for b in blocos:
    m = re.match(r"--\n-- Name: ([^;]+); Type: ([^;]+);", b)
    if m:
        nome, tipo = m.group(1), m.group(2)
        if tipo == "POLICY" or tipo == "SCHEMA" or tipo == "COMMENT" and "SCHEMA" in nome or any(f in nome for f in fora_nomes):
            tirados.append(f"{tipo}:{nome}"); continue
        if tipo == "TRIGGER" and "note_attachments" in nome:
            tirados.append(f"{tipo}:{nome}"); continue
    saida.append(b)
s = "\n".join(saida)
s = s.replace("CREATE SCHEMA public;", "").replace("COMMENT ON SCHEMA public IS 'standard public schema';", "")

# 2. public -> crm
s = re.sub(r"\bpublic\.", "crm.", s)
s = s.replace("SET search_path TO 'public'", "SET search_path TO 'crm'")
# 3. no Supabase de produção o unaccent está em public
s = s.replace("extensions.unaccent('extensions.unaccent'::regdictionary, value)", "public.unaccent('public.unaccent'::regdictionary, value)")
assert "extensions.unaccent" not in s
# 4. sem consulta externa no favicon
s = re.sub(r"(CREATE FUNCTION crm\.get_domain_favicon\(domain_name text\) RETURNS text\n(?:.*\n)*?    AS \$\$)(?:.*\n)*?(\s*\$\$;)",
           r"\1\n    -- Soberania Digital: sem consulta externa (favicon do domínio).\n    begin\n      return null;\n    end;\n\2", s, count=1)
assert "http_get" not in s and "http_set_curlopt" not in s, "favicon ainda consulta fora"
for proibido in ("ON auth.users", "net.http_post", "rede_mapas", "decidim_ro", "mapas_ro"):
    assert proibido not in s, proibido

cab = """-- Atomic CRM no Supabase de produção (base.mutirao.org.br), esquema crm. Gerado por gerar_esquema.py.
begin;
create extension if not exists citext with schema extensions;
create schema if not exists crm;
"""
rls = """
-- ===== Acesso: só a equipe do CRM =====
-- Membro ativo da equipe: tem linha em crm.sales com o próprio auth.uid() e não está desativado.
create or replace function crm.e_membro() returns boolean
  language sql stable security definer set search_path to '' as $$
  select exists (select 1 from crm.sales s where s.user_id = auth.uid() and coalesce(s.disabled, false) = false)
$$;
revoke all on function crm.e_membro() from public, anon;
grant execute on function crm.e_membro() to authenticated, service_role;

do $$
declare t text;
begin
  foreach t in array array['companies','contacts','contact_notes','deals','deal_notes','tasks','tags','favicons_excluded_domains'] loop
    execute format('alter table crm.%I enable row level security', t);
    execute format('create policy equipe_le on crm.%I for select to authenticated using (crm.e_membro())', t);
    execute format('create policy equipe_cria on crm.%I for insert to authenticated with check (crm.e_membro())', t);
    execute format('create policy equipe_altera on crm.%I for update to authenticated using (crm.e_membro()) with check (crm.e_membro())', t);
    execute format('create policy equipe_apaga on crm.%I for delete to authenticated using (crm.e_membro())', t);
  end loop;
end $$;

alter table crm.sales enable row level security;
create policy equipe_le on crm.sales for select to authenticated using (crm.e_membro());
create policy admin_altera on crm.sales for update to authenticated using (crm.is_admin()) with check (crm.is_admin());

alter table crm.configuration enable row level security;
create policy equipe_le on crm.configuration for select to authenticated using (crm.e_membro());
create policy admin_cria on crm.configuration for insert to authenticated with check (crm.is_admin());
create policy admin_altera on crm.configuration for update to authenticated using (crm.is_admin()) with check (crm.is_admin());

alter table crm.user_invitations enable row level security;
create policy admin_tudo on crm.user_invitations for all to authenticated using (crm.is_admin()) with check (crm.is_admin());

-- Permissões: anon só lê o init_state (a tela inicial pergunta se já há equipe).
grant usage on schema crm to anon, authenticated, service_role;
grant all on all tables in schema crm to authenticated, service_role;
grant all on all sequences in schema crm to authenticated, service_role;
grant execute on all functions in schema crm to authenticated, service_role;
revoke all on all tables in schema crm from anon;
revoke execute on all functions in schema crm from anon, public;
grant execute on function crm.e_membro() to authenticated;
-- busca de id por e-mail em auth.users: só o servidor (service_role), nunca a equipe pelo navegador
revoke execute on function crm.get_user_id_by_email(text) from authenticated;
grant select on crm.init_state to anon;
alter default privileges in schema crm grant all on tables to authenticated, service_role;
alter default privileges in schema crm grant all on sequences to authenticated, service_role;

-- O init_state roda como dono (security_invoker=off) e só devolve a contagem da equipe.
commit;
"""
open(f"{D}/crm_esquema.sql", "w").write(cab + s + rls)
print("tirados:", len(tirados)); [print(" ", x) for x in tirados]
print("CREATE FUNCTION:", s.count("CREATE FUNCTION"), "| CREATE TABLE:", s.count("CREATE TABLE"), "| CREATE VIEW:", s.count("CREATE VIEW"),
      "| CREATE TRIGGER:", s.count("CREATE TRIGGER"), "| 'public.' restante:", len(re.findall(r"\bpublic\.", s)))
