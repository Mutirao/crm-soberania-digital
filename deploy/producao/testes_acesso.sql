-- Testes de acesso do esquema crm (rodar como superusuário; troca de papel dentro).
\set ON_ERROR_STOP 0
\echo '== contagens (dono)'
select 'contacts', count(*) from crm.contacts union all select 'companies', count(*) from crm.companies
union all select 'contact_notes', count(*) from crm.contact_notes union all select 'tags', count(*) from crm.tags
union all select 'sales', count(*) from crm.sales;
\echo '== anon: contatos (deve negar)'
set role anon; select count(*) from crm.contacts; reset role;
\echo '== anon: init_state (deve responder)'
set role anon; select * from crm.init_state; reset role;
\echo '== anon: get_user_id_by_email (deve negar)'
set role anon; select * from crm.get_user_id_by_email('lucas@soberania.digital'); reset role;
\echo '== usuário da Conta da Rede sem equipe: contatos, sales, busca (tudo 0)'
set role authenticated; set request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';
select count(*) as contatos from crm.contacts; select count(*) as resumo from crm.contacts_summary;
select count(*) as sales from crm.sales; select count(*) as notas from crm.contact_notes;
select count(*) as busca from crm.global_search('gmail');
\echo '== sem equipe tenta gravar (deve negar)'
insert into crm.tags(name, color) values ('invasor', '#000');
update crm.contacts set first_name = 'x' where id = (select min(id) from crm.contacts);
\echo '== sem equipe: get_user_id_by_email (deve negar)'
select * from crm.get_user_id_by_email('lucas@soberania.digital');
reset role;
\echo '== membro (Lucas): lê tudo'
set role authenticated; set request.jwt.claim.sub = '43f9021c-563f-49fb-9338-70bafc1286a7';
select count(*) as contatos from crm.contacts; select count(*) as resumo from crm.contacts_summary;
select crm.is_admin() as admin, crm.e_membro() as membro;
select count(*) as busca from crm.global_search('gmail');
\echo '== membro grava e desfaz'
begin; insert into crm.tags(name, color) values ('teste-ensaio', '#000') returning id; rollback;
reset role;
