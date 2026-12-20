import type { CrmMessages } from "./englishCrmMessages";

export const brazilianPortugueseCrmMessages = {
  resources: {
    companies: {
      name: "Organização |||| Organizações",
      forcedCaseName: "Organização",
      fields: {
        name: "Nome da organização",
        website: "Site",
        linkedin_url: "URL do LinkedIn",
        phone_number: "Telefone",
        created_at: "Criada em",
        nb_contacts: "Número de contatos",
        revenue: "Receita",
        sector: "Setor",
        size: "Porte",
        tax_identifier: "CNPJ",
        address: "Endereço",
        city: "Cidade",
        zipcode: "CEP",
        state_abbr: "Estado",
        country: "País",
        description: "Descrição",
        context_links: "Links de contexto",
        sales_id: "Responsável",
      },
      empty: {
        description: "Parece que sua lista de organizações está vazia.",
        title: "Nenhuma organização encontrada",
      },
      import: {
        title: "Importar organizações",
      },
      field_categories: {
        contact: "Dados de contato",
        additional_info: "Informações adicionais",
        address: "Endereço",
        context: "Contexto",
      },
      action: {
        create: "Criar organização",
        edit: "Editar organização",
        new: "Nova organização",
        show: "Ver organização",
      },
      added_on: "Adicionada em %{date}",
      followed_by: "Acompanhada por %{name}",
      followed_by_you: "Acompanhada por você",
      no_contacts: "Nenhum contato",
      nb_contacts: "%{smart_count} contato |||| %{smart_count} contatos",
      nb_deals: "%{smart_count} negociação |||| %{smart_count} negociações",
      sizes: {
        one_employee: "1 pessoa",
        two_to_nine_employees: "2 a 9 pessoas",
        ten_to_forty_nine_employees: "10 a 49 pessoas",
        fifty_to_two_hundred_forty_nine_employees: "50 a 249 pessoas",
        two_hundred_fifty_or_more_employees: "250 pessoas ou mais",
      },
      autocomplete: {
        create_error: "Ocorreu um erro ao criar a organização",
        create_item: "Criar %{item}",
        create_label: "Comece a digitar para criar uma nova organização",
      },
    },
    contacts: {
      name: "Contato |||| Contatos",
      forcedCaseName: "Contato",
      field_categories: {
        background_info: "Histórico",
        identity: "Identidade",
        misc: "Outros",
        personal_info: "Informações pessoais",
        position: "Cargo",
      },
      fields: {
        first_name: "Nome",
        last_name: "Sobrenome",
        last_seen: "Último contato",
        title: "Cargo",
        company_id: "Organização",
        email_jsonb: "Endereços de e-mail",
        email: "E-mail",
        phone_jsonb: "Telefones",
        phone_number: "Telefone",
        linkedin_url: "URL do LinkedIn",
        background: "Histórico (bio, como se conheceram etc.)",
        has_newsletter: "Recebe newsletter",
        sales_id: "Responsável",
      },
      action: {
        add: "Adicionar contato",
        add_first: "Adicione seu primeiro contato",
        create: "Criar contato",
        edit: "Editar contato",
        export_vcard: "Exportar para vCard",
        new: "Novo contato",
        show: "Ver contato",
      },
      autocomplete: {
        create_item: "Criar %{item}",
        create_label: "Comece a digitar para criar um novo contato",
      },
      background: {
        last_activity_on: "Última atividade em %{date}",
        added_on: "Adicionado em %{date}",
        followed_by: "Acompanhado por %{name}",
        followed_by_you: "Acompanhado por você",
        status_none: "Nenhum",
      },
      position_at: "%{title} em",
      position_at_company: "%{title} em %{company}",
      empty: {
        description: "Parece que sua lista de contatos está vazia.",
        title: "Nenhum contato encontrado",
      },
      import: {
        title: "Importar contatos",
      },
      inputs: {
        genders: {
          male: "Ele/Dele",
          female: "Ela/Dela",
          nonbinary: "Elu/Delu",
        },
        personal_info_types: {
          work: "Trabalho",
          home: "Pessoal",
          other: "Outro",
        },
      },
      list: {
        error_loading: "Erro ao carregar os contatos",
      },
      show: {
        error_loading: "Erro ao carregar o contato",
      },
      bulk_tag: {
        action: "Etiquetar",
        back: "Voltar às etiquetas",
        create_description:
          "Crie uma nova etiqueta e aplique-a aos contatos selecionados.",
        description:
          "Escolha uma etiqueta existente ou crie uma nova para os contatos selecionados.",
        empty:
          "Ainda não há etiquetas. Crie uma para etiquetar os contatos selecionados.",
        error: "Falha ao adicionar a etiqueta aos contatos",
        removed:
          "Etiqueta removida de %{smart_count} contato |||| Etiqueta removida de %{smart_count} contatos",
        success:
          "Etiqueta adicionada a %{smart_count} contato |||| Etiqueta adicionada a %{smart_count} contatos",
        title: "Adicionar etiqueta aos contatos",
      },
      merge: {
        action: "Mesclar com outro contato",
        confirm: "Mesclar contatos",
        current_contact: "Contato atual (será excluído)",
        description: "Mescle este contato com outro.",
        error: "Falha ao mesclar os contatos",
        merging: "Mesclando...",
        no_additional_data: "Nenhum dado adicional para mesclar",
        select_target: "Selecione um contato para mesclar",
        success: "Contatos mesclados com sucesso",
        target_contact: "Contato de destino (será mantido)",
        title: "Mesclar contato",
        warning_description:
          "Todos os dados serão transferidos para o segundo contato. Esta ação não pode ser desfeita.",
        warning_title: "Atenção: operação destrutiva",
        what_will_be_merged: "O que será mesclado:",
      },
      filters: {
        before_last_month: "Antes do mês passado",
        before_this_month: "Antes deste mês",
        before_this_week: "Antes desta semana",
        managed_by_me: "Sob minha responsabilidade",
        search: "Buscar nome, organização...",
        this_week: "Esta semana",
        today: "Hoje",
        tags: "Etiquetas",
        tasks: "Tarefas",
      },
      hot: {
        empty_change_status:
          'Altere o status de um contato adicionando uma nota a ele e clicando em "mostrar opções".',
        empty_hint: 'Contatos com status "quente" aparecerão aqui.',
        title: "Contatos quentes",
      },
    },
    deals: {
      name: "Negociação |||| Negociações",
      fields: {
        name: "Nome",
        description: "Descrição",
        company_id: "Organização",
        contact_ids: "Contatos",
        categories: "Categorias",
        amount: "Orçamento",
        expected_closing_date: "Data prevista de conclusão",
        stage: "Etapa",
      },
      action: {
        back_to_deal: "Voltar à negociação",
        create: "Criar negociação",
        new: "Nova negociação",
      },
      field_categories: {
        misc: "Outros",
      },
      filters: {
        only_mine: "Somente negociações sob minha responsabilidade",
      },
      archived: {
        action: "Arquivar",
        error: "Erro: a negociação não foi arquivada",
        list_title: "Negociações arquivadas",
        success: "Negociação arquivada",
        title: "Negociação arquivada",
        view: "Ver negociações arquivadas",
      },
      inputs: {
        linked_to: "Vinculada a",
      },
      unarchived: {
        action: "Devolver ao quadro",
        error: "Erro: a negociação não foi desarquivada",
        success: "Negociação desarquivada",
      },
      updated: "Negociação atualizada",
      empty: {
        before_create: "antes de criar uma negociação.",
        description: "Parece que sua lista de negociações está vazia.",
        title: "Nenhuma negociação encontrada",
      },
      import: {
        title: "Importar negociações",
      },
      invalid_date: "Data inválida",
      no_closing_date: "Sem data de conclusão",
    },
    notes: {
      name: "Nota |||| Notas",
      forcedCaseName: "Nota",
      fields: {
        status: "Status",
        date: "Data",
        attachments: "Anexos",
        contact_id: "Contato",
        deal_id: "Negociação",
      },
      action: {
        add: "Adicionar nota",
        add_first: "Adicione sua primeira nota",
        delete: "Excluir nota",
        edit: "Editar nota",
        update: "Atualizar nota",
        add_this: "Adicionar esta nota",
      },
      sheet: {
        create: "Criar nota",
        create_for: "Criar nota para %{name}",
        edit: "Editar nota",
        edit_for: "Editar nota de %{name}",
      },
      deleted: "Nota excluída",
      empty: "Ainda não há notas",
      author_added: "%{name} adicionou uma nota",
      you_added: "Você adicionou uma nota",
      me: "Eu",
      list: {
        error_loading: "Erro ao carregar as notas",
      },
      note_for_contact: "Nota para %{name}",
      stepper: {
        hint: "Acesse a página de um contato e adicione uma nota",
      },
      added: "Nota adicionada",
      inputs: {
        add_note: "Adicionar uma nota",
        options_hint: "(anexar arquivos ou alterar detalhes)",
        show_options: "Mostrar opções",
      },
      actions: {
        attach_document: "Anexar documento",
      },
      validation: {
        note_or_attachment_required:
          "É necessário informar uma nota ou um anexo",
      },
    },
    sales: {
      name: "Usuário |||| Usuários",
      fields: {
        first_name: "Nome",
        last_name: "Sobrenome",
        email: "E-mail",
        secondary_email: "E-mail secundário",
        secondary_emails: "E-mails secundários",
        administrator: "Administrador",
        disabled: "Desativado",
      },
      create: {
        error: "Ocorreu um erro ao criar o usuário.",
        success:
          "Usuário criado. Em breve ele receberá um e-mail para definir a senha.",
        title: "Criar um novo usuário",
      },
      edit: {
        error: "Ocorreu um erro. Tente novamente.",
        record_not_found: "Registro não encontrado",
        success: "Usuário atualizado com sucesso",
        title: "Editar %{name}",
      },
      action: {
        new: "Novo usuário",
      },
    },
    tasks: {
      name: "Tarefa |||| Tarefas",
      forcedCaseName: "Tarefa",
      fields: {
        text: "Descrição",
        due_date: "Prazo",
        type: "Tipo",
        contact_id: "Contato",
        due_short: "prazo",
      },
      action: {
        add: "Adicionar tarefa",
        create: "Criar tarefa",
        edit: "Editar tarefa",
      },
      actions: {
        postpone_next_week: "Adiar para a próxima semana",
        postpone_tomorrow: "Adiar para amanhã",
        title: "ações da tarefa",
      },
      added: "Tarefa adicionada",
      deleted: "Tarefa excluída com sucesso",
      dialog: {
        create: "Criar tarefa",
        create_for: "Criar tarefa para %{name}",
      },
      sheet: {
        edit: "Editar tarefa",
        edit_for: "Editar tarefa de %{name}",
      },
      empty: "Ainda não há tarefas",
      empty_list_hint:
        "As tarefas adicionadas aos seus contatos aparecerão aqui.",
      filters: {
        later: "Mais tarde",
        overdue: "Atrasadas",
        this_week: "Esta semana",
        today: "Hoje",
        tomorrow: "Amanhã",
        with_pending: "Com tarefas pendentes",
      },
      regarding_contact: "(Ref.: %{name})",
      updated: "Tarefa atualizada",
    },
    tags: {
      name: "Etiqueta |||| Etiquetas",
      action: {
        add: "Adicionar etiqueta",
        create: "Criar nova etiqueta",
      },
      dialog: {
        color: "Cor",
        create_title: "Criar uma nova etiqueta",
        edit_title: "Editar etiqueta",
        name_label: "Nome da etiqueta",
        name_placeholder: "Digite o nome da etiqueta",
      },
      empty: "Ainda não há etiquetas.",
    },
  },
  crm: {
    action: {
      reset_password: "Redefinir senha",
    },
    auth: {
      first_name: "Nome",
      last_name: "Sobrenome",
      confirm_password: "Confirmar senha",
      confirmation_required:
        "Clique no link que acabamos de enviar por e-mail para confirmar sua conta.",
      recovery_email_sent:
        "Se você tiver cadastro, receberá em breve um e-mail para recuperar sua senha.",
      sign_in_failed: "Falha ao entrar.",
      sign_in_google_workspace: "Entrar com o Google Workspace",
      signup: {
        create_account: "Criar conta",
        create_first_user:
          "Crie a primeira conta de usuário para concluir a configuração.",
        creating: "Criando...",
        initial_user_created: "Usuário inicial criado com sucesso",
      },
      welcome_title: "Boas-vindas ao Atomic CRM",
    },
    common: {
      account_manager: "Responsável",
      activity: "Atividade",
      added: "adicionado",
      details: "Detalhes",
      last_activity_with_date: "última atividade %{date}",
      load_more: "Carregar mais",
      misc: "Outros",
      past: "Passadas",
      read_more: "Ler mais",
      retry: "Tentar novamente",
      show_less: "Mostrar menos",
      copied: "Copiado!",
      copy: "Copiar",
      loading: "Carregando...",
      me: "Eu",
      task_count: "%{smart_count} tarefa |||| %{smart_count} tarefas",
    },
    changelog: {
      title: "Novidades",
    },
    activity: {
      added_company: "%{name} adicionou a organização",
      you_added_company: "Você adicionou a organização",
      added_contact: "%{name} adicionou",
      you_added_contact: "Você adicionou",
      added_note: "%{name} adicionou uma nota sobre",
      you_added_note: "Você adicionou uma nota sobre",
      added_note_about_deal: "%{name} adicionou uma nota sobre a negociação",
      you_added_note_about_deal: "Você adicionou uma nota sobre a negociação",
      added_deal: "%{name} adicionou a negociação",
      you_added_deal: "Você adicionou a negociação",
      at_company: "em",
      to: "a",
      load_more: "Carregar mais atividades",
    },
    dashboard: {
      deals_chart: "Receita prevista das negociações",
      deals_pipeline: "Funil de negociações",
      latest_activity: "Atividades recentes",
      latest_activity_error: "Erro ao carregar as atividades recentes",
      latest_notes: "Minhas notas recentes",
      latest_notes_added_ago: "adicionada %{timeAgo}",
      stepper: {
        install: "Instalar o Atomic CRM",
        progress: "%{step}/3 concluídos",
        whats_next: "Próximos passos",
      },
      upcoming_tasks: "Próximas tarefas",
    },
    data_import: {
      button: "Importar CSV",
      complete:
        "Importação concluída. %{importCount} registros importados, com %{errorCount} erros",
      csv_file: "Arquivo CSV",
      error:
        "Falha ao importar este arquivo. Verifique se você enviou um arquivo CSV válido.",
      in_progress: "Importação em andamento…",
      progress:
        "%{importCount} / %{rowCount} registros importados, com %{errorCount} erros.",
      remaining_time: "Tempo restante estimado:",
      resource: "Recurso",
      sample_download: "Baixar CSV de exemplo",
      sample_hint:
        "Aqui está um arquivo CSV de exemplo que você pode usar como modelo",
      start: "Iniciar importação",
      stop: "Interromper importação",
      stopped:
        "Importação interrompida. %{importCount} registros importados, com %{errorCount} erros",
      title: "Importar dados",
    },
    header: {
      import_data: "Importar de JSON",
    },
    search: {
      title: "Buscar",
      placeholder:
        "Buscar contatos, organizações, negociações, tarefas e notas...",
      hint: "Digite pelo menos %{min} caracteres para buscar",
      recent_contacts: "Vistos recentemente",
      empty: "Nenhum resultado encontrado",
      error: "A busca está indisponível no momento. Tente novamente.",
      untitled_result: "(sem título)",
      show_more: "Mostrar mais",
      groups: {
        contacts: "Contatos",
        companies: "Organizações",
        deals: "Negociações",
        tasks: "Tarefas",
        contact_notes: "Notas de contatos",
        deal_notes: "Notas de negociações",
      },
    },
    image_editor: {
      change: "Alterar",
      drop_hint: "Arraste um arquivo para enviar ou clique para selecioná-lo.",
      title: "Enviar e redimensionar imagem",
      update_image: "Atualizar imagem",
    },
    import: {
      action: {
        download_error_report: "Baixar o relatório de erros",
        import: "Importar",
        import_another: "Importar outro arquivo",
      },
      error: {
        unable: "Não foi possível importar este arquivo.",
      },
      idle: {
        description_1:
          "Você pode importar usuários, organizações, contatos, notas e tarefas.",
        description_2:
          "Os dados devem estar em um arquivo JSON no formato do exemplo a seguir:",
      },
      status: {
        all_success: "Todos os registros foram importados com sucesso.",
        complete: "Importação concluída.",
        failed: "Falhou",
        imported: "Importado",
        in_progress: "Importação em andamento. Não saia desta página.",
        some_failed: "Alguns registros não foram importados.",
        table_caption: "Status da importação",
      },
      title: "Importar de JSON",
    },
    settings: {
      about: "Sobre",
      companies: {
        sectors: "Setores",
      },
      dark_mode_logo: "Logo do modo escuro",
      deals: {
        categories: "Categorias",
        currency: "Moeda",
        pipeline_help:
          "Selecione quais etapas de negociação devem contar como negociações em andamento no funil.",
        pipeline_statuses: "Status do funil",
        stages: "Etapas",
      },
      light_mode_logo: "Logo do modo claro",
      notes: {
        statuses: "Status",
      },
      reset_defaults: "Restaurar padrões",
      save_error: "Falha ao salvar a configuração",
      saved: "Configuração salva com sucesso",
      saving: "Salvando...",
      tasks: {
        types: "Tipos",
      },
      preferences: "Preferências",
      title: "Configurações",
      app_title: "Título do aplicativo",
      sections: {
        branding: "Identidade visual",
      },
      validation: {
        duplicate: "%{display_name} duplicados: %{items}",
        in_use:
          "Não é possível remover %{display_name} ainda usados por negociações: %{items}",
        validating: "Validando\u2026",
        entities: {
          categories: "categorias",
          stages: "etapas",
        },
      },
    },
    theme: {
      dark: "Escuro",
      label: "Tema",
      light: "Claro",
      system: "Sistema",
    },
    language: "Idioma",
    navigation: {
      label: "Navegação do CRM",
    },
    profile: {
      add_secondary_email: "Adicionar um e-mail",
      email_taken: "%{email} já está em uso por outro usuário",
      no_secondary_emails: "Nenhum",
      secondary_email_invalid: "%{email} não é um endereço de e-mail válido",
      secondary_email_is_primary: "%{email} já é seu endereço principal",
      secondary_email_taken: "%{email} já está em uso por outro usuário",
      too_many_secondary_emails:
        "Não é possível adicionar mais de 10 endereços de e-mail secundários",
      secondary_emails_help:
        "Outros endereços dos quais você envia e-mails. Deixe um campo vazio para removê-lo.",
      inbound: {
        description:
          "Você pode começar a enviar e-mails para o endereço de recebimento do seu servidor, por exemplo adicionando-o ao campo %{field}. O Atomic CRM processará os e-mails e adicionará notas aos contatos correspondentes.",
        title: "E-mail de entrada",
      },
      mcp: {
        title: "Servidor MCP",
        description:
          "Use esta URL para conectar seu assistente de IA aos dados do CRM via Model Context Protocol (MCP).",
      },
      password: {
        change: "Alterar senha",
      },
      password_reset_sent:
        "Um e-mail para redefinir a senha foi enviado para seu endereço",
      record_not_found: "Registro não encontrado",
      title: "Perfil",
      updated: "Seu perfil foi atualizado",
      update_error: "Ocorreu um erro. Tente novamente",
    },
    validation: {
      invalid_url: "Deve ser uma URL válida",
      invalid_linkedin_url: "A URL deve ser do linkedin.com",
    },
  },
} satisfies CrmMessages;
