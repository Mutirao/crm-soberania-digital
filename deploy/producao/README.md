# CRM da Rede em produção

- **Endereço:** https://crm.soberania.digital (k3s, `clusters/production/applications/crm` no gitops).
- **Dados:** Supabase `base.mutirao.org.br`, esquema `crm` (o mesmo Supabase da Conta da Rede e do Farol).
- **Entrada:** celular com código no WhatsApp (`VITE_PHONE_AUTHENTICATION=true`); só quem tem Conta da Rede recebe código, e só quem está em `crm.sales` vê dados.
- **Acesso no banco:** `gerar_esquema.py` gera o esquema a partir do Atomic CRM: sem gatilho em `auth.users` (ninguém vira equipe por ter Conta da Rede), RLS por `crm.e_membro()`, anon só vê `init_state`, sem consulta externa (favicon/Gravatar). `testes_acesso.sql` confere isso.
- **Pôr alguém na equipe:** inserir em `crm.sales` com o `user_id` da pessoa em `auth.users` (como `supabase_admin`). A função `users` (convite por e-mail) não existe aqui.
- **Build:** `build.sh` (lê a chave anon do Secret `site-supabase`), depois imagem nginx com `nginx.conf` e o `dist/` sem `.map`.
- **Fora por enquanto:** anexos (sem bucket), funções edge (convites, mesclar contatos, e-mail de entrada), visões de integração com Mapas e Decidim.
