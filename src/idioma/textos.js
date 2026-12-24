// Dicionário único de textos do portfólio (pt/en), aprovado em
// 17/12/2026. Só o texto muda com o idioma: layout, identidade
// Janela do Sistema, carrosséis e animações ficam intactos.
// Os textos em português são os que já estavam no site, sem reescrita;
// os em inglês são os da prévia aprovada pelo Luiz.

export const textos = {
  pt: {
    meta: {
      lang: 'pt-BR',
      locale: 'pt_BR',
      titulo: 'LuizGSN — Suporte Técnico | Desenvolvimento Full Stack',
      descricao:
        'Portfólio de LuizGSN — Suporte Técnico & Sistemas e Desenvolvimento Full Stack em Fortaleza. Atendimento remoto a usuários, GLPI, Active Directory, infraestrutura de TI, React e Node.js. Resultados, projetos, formação, habilidades e contato.',
      descricaoSocial:
        'Portfólio de LuizGSN — Suporte Técnico & Sistemas e Desenvolvimento Full Stack em Fortaleza. Atendimento remoto a usuários, GLPI, Active Directory e infraestrutura de TI.',
    },
    cabecalho: {
      nav: ['Início', 'Resultados', 'Sobre', 'Experiência', 'Habilidades', 'Projetos', 'Formação', 'Contato'],
      ativarClaro: 'Ativar modo claro',
      ativarEscuro: 'Ativar modo escuro',
      abrirMenu: 'Abrir menu',
      fecharMenu: 'Fechar menu',
      navegacaoPrincipal: 'Navegação principal',
      trocarIdioma: 'Trocar idioma',
    },
    hero: {
      kicker: 'Suporte Técnico & Sistemas · Desenvolvimento Full Stack',
      texto:
        'Suporte técnico remoto com GLPI, Active Directory e Microsoft 365, inglês fluente e desenvolvimento Full Stack em projetos pessoais. Pronto para atuar de onde sua equipe estiver.',
      verProjetos: 'Ver projetos',
      baixarCurriculo: 'Baixar currículo',
      areaDestaque: 'Área em destaque',
      areaSuporte: 'Suporte Técnico',
      areaDev: 'Desenvolvimento Full Stack',
      atributos: ['Suporte técnico', 'Infraestrutura de TI', 'Desenvolvimento Full Stack', 'Inglês fluente'],
      faixa: ['GLPI', 'Active Directory', 'Microsoft 365', 'React', 'Node.js', 'PostgreSQL', 'Docker', 'Python'],
    },
    resultados: {
      titulo: 'Resultados',
      subtitulo: 'Números reais do suporte técnico na Emilio Ribas, extraídos do GLPI.',
      estatisticas: [
        { numero: '1.100', rotulo: 'chamados resolvidos desde jul/2026' },
        { numero: '100%', rotulo: 'dos chamados dentro do SLA' },
        { numero: '264', rotulo: 'chamados no mês de pico (out/2026)' },
        { numero: '6', rotulo: 'meses de operação, de jul a dez/2026' },
      ],
      tituloGrafico: 'Chamados resolvidos por mês',
      legendaGrafico: 'Emilio Ribas · suporte técnico · fonte: painel GLPI/Grafana',
      ariaGrafico:
        'Chamados resolvidos por mês: julho 114, agosto 153, setembro 200, outubro 264, novembro 210, dezembro 159 (parcial)',
      meses: ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez*'],
      notaGrafico: '* Dezembro parcial, até 24/12/2026.',
    },
    sobre: {
      titulo: 'Sobre Mim',
      paragrafos: [
        [
          { texto: 'Sou ' },
          { texto: 'Suporte Técnico na Emilio Ribas', destaque: true },
          { texto: ', com atuação em atendimento a usuários, Active Directory, GLPI e infraestrutura de TI. Também desenvolvo em ' },
          { texto: 'Full Stack', destaque: true },
          { texto: ' com formação prática pela ' },
          { texto: 'Infinity School', destaque: true },
          { texto: ' e cursando ' },
          { texto: 'Análise e Desenvolvimento de Sistemas', destaque: true },
          { texto: ' na Unifor, em projetos pessoais. Trabalho com ' },
          { texto: 'JavaScript, React, Node.js e Python', destaque: true },
          { texto: ' com ' },
          { texto: '6 anos de experiência corporativa', destaque: true },
          { texto: ' no Itaú Unibanco.' },
        ],
        [
          { texto: 'Meu diferencial é unir ' },
          { texto: 'visão de negócios', destaque: true },
          { texto: ' com a prática diária do suporte. Como profissional ' },
          { texto: 'bilíngue', destaque: true },
          { texto: ', consigo colaborar em projetos internacionais e absorver conteúdos técnicos globais.' },
        ],
        [
          { texto: 'Stack principal: ' },
          { texto: 'JavaScript, React, Vite, Node.js e Express', destaque: true },
          { texto: ', ' },
          { texto: 'PostgreSQL/Neon, Tailwind CSS e Styled Components', destaque: true },
          { texto: ', ' },
          { texto: 'Docker, Git, GitHub, Render e Vercel', destaque: true },
          { texto: '.' },
        ],
      ],
      destaques: [
        { rotulo: 'Objetivo:', texto: 'Buscando oportunidade remota em Suporte Técnico, Suporte a Sistemas ou Desenvolvimento.' },
        { rotulo: 'Idiomas:', texto: 'Português (nativo) | Inglês (fluente — técnico e conversação)' },
        { rotulo: 'Localização:', texto: 'Fortaleza, CE — trabalho remoto' },
      ],
      altFoto: 'LuizGSN',
    },
    experiencia: {
      titulo: 'Experiência',
      emAtividade: 'em atividade',
      itens: [
        {
          cargo: 'Suporte Técnico',
          empresa: 'Emilio Ribas',
          periodo: 'jul/2026 – presente',
          atual: true,
          bullets: [
            'Atendimento remoto a usuários em ambiente de saúde',
            'Gestão de chamados e ativos de TI com GLPI',
            'Suporte a Active Directory, Microsoft 365 e infraestrutura de TI',
            { texto: '1.100 chamados resolvidos, 100% dentro do SLA (jul–dez/2026)', destaque: true },
          ],
        },
        {
          cargo: 'Estagiário de TI',
          empresa: 'Rede Oto',
          periodo: 'mar–jul/2026',
          bullets: [
            'Suporte técnico a usuários e estações de trabalho',
            'Auxílio na manutenção de redes, Wi-Fi e impressoras',
            'Registro e acompanhamento de chamados de TI',
          ],
        },
        {
          cargo: 'Gerente de Empresas',
          empresa: 'Itaú Unibanco',
          periodo: 'out/2021 – jun/2023',
          bullets: [
            'Gestão de carteira de clientes pessoa jurídica (PJ)',
            'Estratégias personalizadas para clientes',
            'Mentoria de novos agentes',
            'Automação de processos para aumentar a eficiência',
          ],
        },
        {
          cargo: 'Agente de Negócios',
          empresa: 'Itaú Unibanco',
          periodo: 'jun/2017 – out/2021',
          bullets: [
            '−23% no tempo de atendimento',
            '+47% na satisfação dos clientes',
            'Análise de risco de crédito de pessoas físicas',
            'Atendimento a mais de 33 clientes pessoa física por mês',
          ],
          fonte: 'Medidos conforme as métricas de eficiência do banco.',
        },
      ],
    },
    habilidades: {
      titulo: 'Minhas Habilidades',
      ariaCarrossel: 'Habilidades',
      ariaRoleDescricao: 'carrossel',
      janelaAnterior: 'Janela anterior',
      proximaJanela: 'Próxima janela',
      irParaJanela: (n) => `Ir para a janela ${n}`,
      suporteTitulo: 'Suporte & Infraestrutura',
      suporte: ['GLPI', 'Active Directory', 'Microsoft 365', 'SLA', 'Acesso Remoto', 'Redes / Wi-Fi', 'Impressoras', 'Backup e Restauração', 'Inventário / Patrimônio'],
      devTitulo: 'Desenvolvimento',
      devGrupos: ['Front-end', 'Back-end e dados', 'Ferramentas'],
      trabalhoTitulo: 'Como eu trabalho',
      evidencias: [
        { nome: 'Priorização', prova: 'Fila ordenada por impacto, urgência e SLA' },
        { nome: 'Comunicação', prova: 'Atendimento remoto diário · inglês fluente' },
        { nome: 'Resolução de problemas', prova: 'Diagnóstico no suporte e nos projetos' },
        { nome: 'Trabalho em equipe', prova: 'Mentoria no Itaú · +47% de satisfação' },
      ],
    },
    projetos: {
      titulo: 'Meus Projetos',
      subtitulo: 'Projetos de desenvolvimento — incluindo a ferramenta que uso no suporte.',
      ariaCarrossel: 'Projetos',
      ariaRoleDescricao: 'carrossel',
      verProjeto: 'Ver projeto',
      projetoAnterior: 'Projeto anterior',
      proximoProjeto: 'Próximo projeto',
      irParaProjeto: (nome) => `Ir para o projeto ${nome}`,
      itens: [
        {
          destaque: 'Diagnóstico e automação para suporte técnico',
          descricao:
            ' — ferramenta que estou implementando no meu trabalho: agente Python no Windows, API REST e dashboard das estações.',
        },
        {
          destaque: 'Controle financeiro pessoal full stack',
          descricao: ' — receitas, despesas, dashboard com analytics e investimentos, com login JWT e acesso demo.',
        },
        {
          destaque: 'Gerenciamento de tarefas full stack',
          descricao: ' — API REST, filtros de listagem, prioridade urgente e interface React com dark mode.',
        },
        {
          destaque: 'Loja virtual em React',
          descricao: ' — catálogo de produtos, carrinho de compras, favoritos e navegação entre páginas.',
        },
      ],
    },
    formacao: {
      titulo: 'Formação',
      subtitulo: 'Formação acadêmica e técnica.',
      emAtividade: 'em atividade',
      itens: [
        {
          titulo: 'Análise e Desenvolvimento de Sistemas',
          instituicao: 'Universidade de Fortaleza (Unifor) · EAD',
          descricao: 'Graduação tecnológica em andamento — 3º semestre, entrando no 4º no início de 2027.',
          selo: 'Em andamento',
          ativo: true,
        },
        {
          titulo: 'Administração',
          instituicao: 'Graduação · 2012–2017',
          descricao:
            'Formação que sustenta a visão de negócios: processos, atendimento e gestão — base dos 6 anos de experiência corporativa no Itaú Unibanco.',
          selo: 'Concluído',
        },
        {
          titulo: 'Inglês — Diploma CNA',
          instituicao: 'CNA · diploma emitido em dez/2010',
          descricao:
            'Inglês fluente, técnico e de conversação — leitura de documentação, conteúdos globais e colaboração em projetos internacionais.',
          selo: 'Fluente',
        },
        {
          titulo: 'Desenvolvimento Full Stack',
          instituicao: 'Infinity School · 2023–2025',
          descricao: 'Formação prática em desenvolvimento web — a base dos projetos FinanceTrack, TaskTrack e Keeg Store.',
          selo: 'Concluído',
        },
      ],
    },
    contato: {
      titulo: 'Vamos Conversar?',
      mensagem:
        'Estou buscando uma oportunidade remota em suporte técnico, suporte a sistemas ou desenvolvimento. Se a sua equipe precisa de alguém que atenda usuários com calma, documente as soluções e cuide da infraestrutura de TI, vamos conversar!',
      whatsapp: 'Falar pelo WhatsApp',
      localizacao: 'Fortaleza, CE · Trabalho remoto',
    },
    rodape: {
      enviarEmail: 'Enviar e-mail',
      direitos: 'Todos os direitos reservados',
    },
  },

  en: {
    meta: {
      lang: 'en',
      locale: 'en_US',
      titulo: 'LuizGSN — Technical Support | Full Stack Development',
      descricao:
        'Portfolio of LuizGSN — Technical & Systems Support and Full Stack Development in Fortaleza, Brazil. Remote user support, GLPI, Active Directory, IT infrastructure, React and Node.js. Results, projects, education, skills and contact.',
      descricaoSocial:
        'Portfolio of LuizGSN — Technical & Systems Support and Full Stack Development in Fortaleza, Brazil. Remote user support, GLPI, Active Directory and IT infrastructure.',
    },
    cabecalho: {
      nav: ['Home', 'Results', 'About', 'Experience', 'Skills', 'Projects', 'Education', 'Contact'],
      ativarClaro: 'Switch to light mode',
      ativarEscuro: 'Switch to dark mode',
      abrirMenu: 'Open menu',
      fecharMenu: 'Close menu',
      navegacaoPrincipal: 'Main navigation',
      trocarIdioma: 'Switch language',
    },
    hero: {
      kicker: 'Technical & Systems Support · Full Stack Development',
      texto:
        'Remote technical support with GLPI, Active Directory and Microsoft 365, fluent English and Full Stack development in personal projects. Ready to work from wherever your team is.',
      verProjetos: 'View projects',
      baixarCurriculo: 'Download résumé',
      areaDestaque: 'Featured area',
      areaSuporte: 'Technical Support',
      areaDev: 'Full Stack Development',
      atributos: ['Technical Support', 'IT Infrastructure', 'Full Stack Development', 'Fluent English'],
      faixa: ['Technical Support', 'Active Directory', 'GLPI', 'Microsoft 365', '100% SLA', 'Fluent English', 'React', 'Node.js'],
    },
    resultados: {
      titulo: 'Results',
      subtitulo: 'Real technical support numbers at Emilio Ribas, taken from GLPI.',
      estatisticas: [
        { numero: '1,100', rotulo: 'tickets resolved since Jul 2026' },
        { numero: '100%', rotulo: 'of tickets within SLA' },
        { numero: '264', rotulo: 'tickets in the peak month (Oct 2026)' },
        { numero: '6', rotulo: 'months of operation, Jul–Dec 2026' },
      ],
      tituloGrafico: 'Tickets resolved per month',
      legendaGrafico: 'Emilio Ribas · technical support · source: GLPI/Grafana dashboard',
      ariaGrafico:
        'Tickets resolved per month: July 114, August 153, September 200, October 264, November 210, December 159 (partial)',
      meses: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec*'],
      notaGrafico: '* December is partial, through Dec 24, 2026.',
    },
    sobre: {
      titulo: 'About Me',
      paragrafos: [
        [
          { texto: "I'm a " },
          { texto: 'Technical Support specialist at Emilio Ribas', destaque: true },
          { texto: ', working with user support, Active Directory, GLPI and Microsoft 365 — 1,100 tickets resolved since July 2026, all within SLA. I also develop ' },
          { texto: 'full stack web applications', destaque: true },
          { texto: ", which gives me the full picture: from the user's ticket to the fix in the system." },
        ],
        [
          { texto: 'What sets me apart is combining ' },
          { texto: 'business vision', destaque: true },
          { texto: ' with day-to-day support practice. As a ' },
          { texto: 'bilingual professional', destaque: true },
          { texto: ' with 6 years of banking experience, I bring a rare mix of customer service, processes and technology to technical support.' },
        ],
        [
          { texto: 'Main stack: ' },
          { texto: 'JavaScript, React, Vite, Node.js and Express', destaque: true },
          { texto: ', ' },
          { texto: 'PostgreSQL/Neon, Tailwind CSS and Styled Components', destaque: true },
          { texto: '.' },
        ],
      ],
      destaques: [
        { rotulo: 'Goal:', texto: 'Looking for a remote opportunity in Technical Support, Systems Support or Development.' },
        { rotulo: 'Languages:', texto: 'Portuguese (native) | English (fluent — technical and conversational)' },
        { rotulo: 'Location:', texto: 'Fortaleza, CE, Brazil — remote work' },
      ],
      altFoto: 'LuizGSN',
    },
    experiencia: {
      titulo: 'Experience',
      emAtividade: 'currently active',
      itens: [
        {
          cargo: 'Technical Support',
          empresa: 'Emilio Ribas',
          periodo: 'Jul 2026 – present',
          atual: true,
          bullets: [
            'Remote user support in a healthcare environment',
            'Ticket and IT asset management with GLPI',
            'Support for Active Directory, Microsoft 365 and IT infrastructure',
            { texto: '1,100 tickets resolved, 100% within SLA (Jul–Dec 2026)', destaque: true },
          ],
        },
        {
          cargo: 'IT Intern',
          empresa: 'Rede Oto',
          periodo: 'Mar–Jul 2026',
          bullets: [
            'Technical support for users and workstations',
            'Helped maintain networks, Wi-Fi and printers',
            'Logging and tracking IT tickets',
          ],
        },
        {
          cargo: 'Business Manager',
          empresa: 'Itaú Unibanco',
          periodo: 'Oct 2021 – Jun 2023',
          bullets: [
            'Managed a portfolio of corporate (PJ) clients',
            'Tailored strategies for clients',
            'Mentored new agents',
            'Process automation to increase efficiency',
          ],
        },
        {
          cargo: 'Business Agent',
          empresa: 'Itaú Unibanco',
          periodo: 'Jun 2017 – Oct 2021',
          bullets: [
            '−23% in service time',
            '+47% in customer satisfaction',
            'Credit risk analysis for individual clients',
            'Served more than 33 individual clients per month',
          ],
          fonte: "Measured by the bank's efficiency metrics.",
        },
      ],
    },
    habilidades: {
      titulo: 'My Skills',
      ariaCarrossel: 'Skills',
      ariaRoleDescricao: 'carousel',
      janelaAnterior: 'Previous window',
      proximaJanela: 'Next window',
      irParaJanela: (n) => `Go to window ${n}`,
      suporteTitulo: 'Support & Infrastructure',
      suporte: ['GLPI', 'Active Directory', 'Microsoft 365', 'SLA', 'Remote Access', 'Networks / Wi-Fi', 'Printers', 'Backup & Restore', 'Inventory / Assets'],
      devTitulo: 'Development',
      devGrupos: ['Front-end', 'Back-end & Data', 'Tools'],
      trabalhoTitulo: 'How I Work',
      evidencias: [
        { nome: 'Prioritization', prova: 'Queue ordered by impact, urgency and SLA' },
        { nome: 'Communication', prova: 'Daily remote support · fluent English' },
        { nome: 'Problem-solving', prova: 'Diagnostics in support and in projects' },
        { nome: 'Teamwork', prova: 'Mentoring at Itaú · +47% satisfaction' },
      ],
    },
    projetos: {
      titulo: 'My Projects',
      subtitulo: 'Development projects — including the tool I use in technical support.',
      ariaCarrossel: 'Projects',
      ariaRoleDescricao: 'carousel',
      verProjeto: 'View project',
      projetoAnterior: 'Previous project',
      proximoProjeto: 'Next project',
      irParaProjeto: (nome) => `Go to project ${nome}`,
      itens: [
        {
          destaque: 'Diagnostics and automation for technical support',
          descricao:
            " — a tool I'm rolling out in my day job: a Python agent on Windows, a REST API and a workstation dashboard.",
        },
        {
          destaque: 'Full stack personal finance management',
          descricao: ' — income, expenses, an analytics dashboard and investments, with JWT login and demo access.',
        },
        {
          destaque: 'Full stack task management',
          descricao: ' — REST API, list filters, urgent priority and a React interface with dark mode.',
        },
        {
          destaque: 'Online store built with React',
          descricao: ' — product catalog, shopping cart, favorites and page navigation.',
        },
      ],
    },
    formacao: {
      titulo: 'Education',
      subtitulo: 'Academic and technical background.',
      emAtividade: 'currently active',
      itens: [
        {
          titulo: 'Systems Analysis and Development',
          instituicao: 'University of Fortaleza (Unifor) · distance learning',
          descricao: 'Technology degree in progress — 3rd semester, moving into the 4th in early 2027.',
          selo: 'In Progress',
          ativo: true,
        },
        {
          titulo: 'Business Administration',
          instituicao: "Bachelor's degree · 2012–2017",
          descricao:
            'The background behind my business vision: processes, customer service and management — the foundation of my 6 years at Itaú.',
          selo: 'Completed',
        },
        {
          titulo: 'English — CNA Diploma',
          instituicao: 'CNA · diploma issued Dec 2010',
          descricao:
            'Fluent English, technical and conversational — reading documentation, global content and international collaboration.',
          selo: 'Fluent',
        },
        {
          titulo: 'Full Stack Development',
          instituicao: 'Infinity School · 2023–2025',
          descricao: 'Hands-on web development training — the foundation of the FinanceTrack, TaskTrack and Keeg Store projects.',
          selo: 'Completed',
        },
      ],
    },
    contato: {
      titulo: "Let's Talk?",
      mensagem:
        "I'm looking for a remote opportunity in technical support, systems support or development. If your team needs someone who supports users well, resolves within SLA and also understands code, get in touch.",
      whatsapp: 'Chat on WhatsApp',
      localizacao: 'Fortaleza, CE, Brazil · Remote work',
    },
    rodape: {
      enviarEmail: 'Send email',
      direitos: 'All rights reserved',
    },
  },
};
