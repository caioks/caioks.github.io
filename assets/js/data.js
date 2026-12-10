/* Fonte única de conteúdo: o site, o PDF, o DOCX e o chatbot leem daqui. */
window.CV = {
  name: "Caio Kellermann Sabino",
  short: "Caio Sabino",
  contact: {
    email: "caioks@gmail.com",
    phone: "+55 (11) 91511-5427",
    phoneHref: "+5511915115427",
    linkedin: "linkedin.com/in/caioks",
    github: "github.com/caioks",
    site: "caioks.github.io"
  },

  pt: {
    role: "Especialista OutSystems & Desenvolvedor com IA",
    roles: ["OutSystems ODC & O11", "Claude Code no dia a dia", "Apps mobile com IA", "Integrações & APIs"],
    location: "São Paulo, Brasil",
    status: "Desenvolvedor OutSystems na Smart Coding Lab",
    osLead: "Desde 2019 entregando aplicações corporativas em O11 e ODC: Traditional, Reactive e Mobile, com integrações REST e SOAP e bancos MySQL e Oracle.",
    summary:
      "Desenvolvedor certificado OutSystems (O11 e ODC) com mais de 5 anos entregando aplicações corporativas web e mobile. Hoje na Smart Coding Lab, combino low-code com desenvolvimento assistido por IA: uso o Claude Code com servidores MCP para analisar, planejar, implementar e testar funcionalidades em OutSystems ODC, sempre com decisões documentadas e critérios de aceite. Fora do trabalho, crio apps Android e pipelines de conteúdo de ponta a ponta com o Claude Code, do código à publicação na Google Play.",
    about: [
      "Comecei em suporte técnico e liderança de equipes em Lisboa, onde aprendi a medir o que importa: CSAT, resolução no primeiro contato, retrabalho. Em 2019 migrei para o desenvolvimento e passei 5 anos e meio construindo plataformas OutSystems para clientes globais na Moxie Lead.",
      "Em 2026 a IA virou parte central do meu jeito de trabalhar. Uso o Claude Code como um par de programação: escrevo especificações, deixo o agente propor um plano, reviso, aprovo e valido cada entrega com testes e evidências. Criei skills, conectei MCPs (OutSystems, Gmail, Drive, Calendar), automatizei tarefas agendadas e publiquei apps reais assim.",
      "Gosto de problemas concretos, de entregar rápido sem abrir mão de qualidade e de deixar tudo documentado para o próximo dev."
    ],
    stats: [
      { n: 5, suffix: "+", label: "anos com OutSystems" },
      { n: 4, suffix: "", label: "certificações OutSystems" },
      { n: 2, suffix: "", label: "apps Android criados com Claude Code" },
      { n: 200, suffix: "+", label: "vídeos produzidos com pipeline de IA" }
    ],
    experience: [
      {
        id: "scl",
        role: "Desenvolvedor OutSystems (ODC)",
        company: "Smart Coding Lab",
        place: "Remoto, Brasil",
        period: "Nov 2026 até hoje",
        current: true,
        summary: "Alocado em projeto de reembolso de saúde para uma cooperativa médica, em OutSystems Developer Cloud.",
        bullets: [
          "Desenvolve e mantém funcionalidades em aplicações Reactive no ODC: fluxos de solicitação de reembolso, filtros dinâmicos, ações em lote e timers.",
          "Usa o Claude Code conectado ao MCP da OutSystems para ler revisões do tenant, mapear dependências (quem chama e quem grava cada entidade) e propor planos curtos antes de editar.",
          "Documenta cada decisão com contexto, opções, impacto e critérios de aceite no formato Dado/Quando/Então, seguindo os padrões de desenvolvimento do cliente.",
          "Investiga desempenho e integrações REST (CRM, autenticação, geração de PDF), entregando relatórios de análise com evidências de teste.",
          "Publica fase a fase em Development, com validação antes de cada promoção de ambiente."
        ],
        tags: ["OutSystems ODC", "Reactive", "Claude Code", "MCP", "REST", "Playwright"]
      },
      {
        id: "moxie",
        role: "Desenvolvedor OutSystems",
        company: "Moxie Lead",
        place: "Lisboa, Portugal",
        period: "Mai 2019 a Nov 2024",
        bullets: [
          "Atuou no ciclo completo de desenvolvimento (SDLC) de aplicações críticas, liderando entregas de plataformas globais com 95% de satisfação dos usuários.",
          "Otimizou queries e estruturas de banco (MySQL, Oracle), reduzindo em 40% o tempo de resposta das aplicações.",
          "Implementou integrações complexas via APIs REST e SOAP, aumentando em 30% a estabilidade da troca de dados com sistemas legados.",
          "Trabalhou em times Scrum, reduzindo bugs pós-produção com testes de componentes e entregas contínuas."
        ],
        tags: ["OutSystems O11", "Traditional & Reactive", "Mobile", "SQL", "REST/SOAP", "Scrum"]
      },
      {
        id: "gopro",
        role: "Quality Analyst",
        company: "GoPro Tech Support",
        place: "Lisboa, Portugal",
        period: "Out 2016 a Jan 2018",
        bullets: [
          "Implantou auditorias de qualidade e ciclos de feedback contínuo, reduzindo em 25% a taxa de rechamada e elevando a resolução no primeiro contato."
        ],
        tags: ["Qualidade", "KPIs", "Feedback"]
      },
      {
        id: "netflix",
        role: "Team Leader",
        company: "Netflix Tech Support",
        place: "Lisboa, Portugal",
        period: "Mar 2015 a Set 2016",
        bullets: [
          "Liderou equipe técnica acompanhando KPIs e padrões de excelência, mantendo o CSAT do time acima de 90%."
        ],
        tags: ["Liderança", "CSAT", "Gestão de equipe"]
      }
    ],
    projects: [
      {
        id: "skore",
        size: "big",
        title: "Skore: Jurado de Batalha",
        kind: "ai",
        kindLabel: "App Android",
        year: "2026",
        status: "Google Play",
        icon: "assets/img/skore-icon.webp",
        images: [],
        tagline: "O app do jurado de batalha de rima. 100% offline.",
        description:
          "Nasceu da minha experiência organizando a batalha Gigantes à Margem. O jurado cria o evento, monta os duelos, dá notas volta a volta e exporta o relatório em PDF. Escrito do zero com o Claude Code, da especificação ao pacote para a Play Store.",
        highlights: [
          "Três sistemas de avaliação: configurável (escala e meio ponto), CLAMP com 5 critérios e estrelas",
          "Cada nota é gravada na hora em SQLite: fechar o app não perde nada",
          "Relatório do evento em PDF e guia de jurados embutido",
          "Sem login, sem anúncios, sem coleta de dados"
        ],
        process: ["Especificação escrita antes do código: regras de pontuação, telas e casos-limite", "Implementação em ciclos curtos, com o plano do agente revisado e aprovado a cada etapa", "Build e assinatura com EAS, publicação acompanhada até a Google Play"],
        controls: ["Revisão humana de cada mudança antes de aceitar", "Dados só no aparelho (SQLite), sem login nem coleta, o que simplifica privacidade e as regras da loja", "Roteiro de testes manuais por sistema de avaliação antes de cada versão"],
        impact: ["Publicado na Google Play", "Do zero à loja por uma pessoa, com o agente na implementação e eu na revisão"],
        stack: ["React Native", "Expo", "TypeScript", "Expo Router", "SQLite", "EAS Build"],
        link: null
      },
      {
        id: "juntai",
        size: "big",
        title: "Juntaí: Merge Brasileiro",
        kind: "ai",
        kindLabel: "Jogo Android",
        year: "2026",
        status: "Google Play",
        icon: "assets/img/juntai-icon.webp",
        images: [],
        tagline: "Jogo de drop-merge com a fauna, as frutas e o folclore do Brasil.",
        description:
          "Jogo de física para Android desenvolvido principalmente por prompts com o Claude Code, em sprints com decisões registradas. Três mundos (Fauna, Pomar, Folclore), ranking global, trilha em clima de bossa sintetizada em tempo real e arte gerada com IA por um pipeline próprio em Python.",
        highlights: [
          "Física com Matter.js e empacotamento nativo com Capacitor",
          "Ranking global no Firestore com login anônimo e apelidos gerados (sem conteúdo livre para moderar)",
          "Analytics, Crashlytics, Remote Config e AdMob",
          "Áudio 100% procedural em Web Audio: sem arquivos de terceiros",
          "Pipeline Python para recorte, fatiamento e exportação de arte gerada por IA"
        ],
        process: ["Sprints com decisões registradas em arquivo do próprio projeto", "Pipeline Python próprio para tratar arte gerada por IA: recorte, fatiamento e exportação", "Integração com Firebase (Firestore, Analytics, Crashlytics, Remote Config) validada em aparelho real"],
        controls: ["Ranking com login anônimo e apelidos gerados: nenhum texto livre de usuário para moderar", "Áudio 100% procedural: nenhum arquivo de terceiros, sem risco de licença", "Teste fechado na Google Play antes do lançamento"],
        impact: ["Publicado na Google Play", "Três mundos, ranking global e monetização com AdMob prontos"],
        stack: ["Phaser 3", "Matter.js", "TypeScript", "Capacitor", "Firebase", "AdMob", "Python"],
        link: null
      },
      {
        id: "arquivo",
        size: "wide",
        title: "Arquivo Proibido",
        kind: "ai",
        kindLabel: "Pipeline de conteúdo",
        year: "2026",
        status: "Canais PT e EN",
        icon: null,
        images: [],
        tagline: "Canais de YouTube Shorts produzidos com um pipeline de IA de ponta a ponta.",
        description:
          "Mais de 200 vídeos em português e inglês sobre histórias reais pouco conhecidas. Criei skills do Claude para cada etapa e um motor de renderização em Python que monta narração, imagens, legendas e créditos.",
        highlights: [
          "Skills próprias: pesquisa de tendência, roteiro, prompts visuais por cena, SEO e análise de métricas",
          "Motor em Python para áudio, stills, legendas e créditos, com builds em lote por idioma",
          "Vozes com ElevenLabs e imagens/vídeo com modelos generativos",
          "Rotinas agendadas para upload e análise semanal de desempenho"
        ],
        process: ["Cada etapa virou uma skill reutilizável: pesquisa de tendência, roteiro, prompts visuais por cena, SEO e análise de métricas", "Motor de renderização em Python que monta narração, imagens, legendas e créditos em lote por idioma", "Rotinas agendadas para upload e análise semanal de desempenho"],
        controls: ["Revisão humana do roteiro e dos fatos antes de gerar qualquer mídia", "Modelo e ferramenta escolhidos por etapa para controlar custo", "Métricas do YouTube Studio decidem o que dobrar e o que cortar"],
        impact: ["Mais de 200 vídeos publicados em português e inglês", "Uma produção manual virou um pipeline repetível"],
        stack: ["Claude Code", "Skills", "Python", "ElevenLabs", "IA generativa", "YouTube"],
        link: null
      },
      {
        id: "automacoes",
        size: "small",
        title: "Agentes e automações pessoais",
        kind: "ai",
        kindLabel: "Agentes agendados",
        year: "2026",
        status: "Em uso",
        icon: null,
        images: [],
        tagline: "Tarefas agendadas com agentes que pesquisam, registram e avisam.",
        description:
          "Uso tarefas agendadas do Claude para rotinas reais: monitor diário de preço com busca de cupons, histórico em Markdown e aviso no WhatsApp; resumos de e-mail; análises semanais de métricas.",
        highlights: [
          "Agente agendado com notificação por WhatsApp e push como reserva",
          "Integrações via MCP com Gmail, Google Drive e Google Calendar",
          "Memória persistente e regras de segurança para ações irreversíveis"
        ],
        process: ["Tarefas agendadas com instruções versionadas e histórico em Markdown", "Integrações via MCP com Gmail, Google Drive e Google Calendar", "Notificação por WhatsApp, com push como reserva"],
        controls: ["Confirmação obrigatória para ações irreversíveis: enviar, publicar, apagar, pagar", "Memória persistente com escopo limitado e sem segredos", "Saída de comandos condensada para gastar menos tokens"],
        impact: ["Rotinas diárias rodando sem intervenção", "Monitor de preço com busca de cupons e aviso automático"],
        stack: ["Claude", "Tarefas agendadas", "MCP", "PowerShell", "WhatsApp API"],
        link: null
      },
      {
        id: "sinal",
        size: "half",
        title: "Plataforma de reembolso de saúde",
        kind: "outsystems",
        kindLabel: "OutSystems ODC",
        year: "2026",
        status: "Smart Coding Lab",
        icon: null,
        images: [],
        tagline: "Desenvolvimento assistido por IA em um projeto corporativo de ODC.",
        description:
          "Projeto de cliente na Smart Coding Lab. Combino o Claude Code e o MCP da OutSystems para analisar o modelo do app, propor mudanças pequenas e seguras e documentar decisões, testes e evidências para o time.",
        highlights: [
          "Filtros dinâmicos ligados a cards de status, com critérios de aceite Dado/Quando/Então",
          "Análise de caminhos de escrita de dados e de desempenho de geração de PDF",
          "Skills de projeto com padrões visuais e de layout de ações do time"
        ],
        stack: ["OutSystems ODC", "Reactive", "Claude Code", "MCP", "REST", "Postman"],
        link: null
      },
      {
        id: "redcross",
        size: "half",
        title: "Plataforma Red Cross",
        kind: "outsystems",
        kindLabel: "OutSystems",
        year: "Moxie Lead",
        status: "Entregue",
        icon: null,
        images: [],
        tagline: "Plataforma unificada desenvolvida de ponta a ponta.",
        description:
          "Liderei o desenvolvimento de uma plataforma unificada, do modelo de dados à lógica de back-office e à interface para o usuário final.",
        highlights: ["Arquitetura de dados", "Back-office e regras de negócio", "Interface para o público"],
        stack: ["OutSystems", "SQL", "REST"],
        link: null
      },
      {
        id: "rh",
        size: "half",
        title: "Automação de RH",
        kind: "outsystems",
        kindLabel: "OutSystems",
        year: "Moxie Lead",
        status: "Entregue",
        icon: null,
        images: [],
        tagline: "Web e mobile para processos de RH e liderança.",
        description:
          "Soluções web e mobile que automatizaram processos operacionais e de liderança, poupando mais de 100 horas mensais de trabalho manual.",
        highlights: ["100+ horas/mês economizadas", "Apps web e mobile", "Fluxos de aprovação"],
        stack: ["OutSystems", "Mobile", "Reactive"],
        link: null
      },
      {
        id: "kings",
        size: "half",
        title: "Ecossistema Kings III",
        kind: "outsystems",
        kindLabel: "OutSystems",
        year: "Moxie Lead",
        status: "Entregue",
        icon: null,
        images: [],
        tagline: "Funcionalidades e manutenção em vários apps reativos e mobile.",
        description:
          "Entreguei funcionalidades de alto valor em diversos apps reativos e mobile e corrigi gargalos que aumentaram a estabilidade da operação.",
        highlights: ["Vários apps Reactive e Mobile", "Manutenção corretiva crítica", "Mais estabilidade operacional"],
        stack: ["OutSystems", "Reactive", "Mobile"],
        link: null
      }
    ],
    ai: {
      lead: "Uso agentes de IA como ferramenta de engenharia, com os controles de um time sério: escopo definido, revisão humana, permissões mínimas e evidência de teste.",
      cards: [
        { title: "Ferramentas agênticas", text: "Claude Code com subagentes, worktrees em paralelo, hooks e skills próprias. Servidores MCP ligam o agente ao OutSystems ODC, Gmail, Drive, Calendar e ao navegador." },
        { title: "Supervisão humana", text: "Especificação, plano revisado e aprovado, implementação e validação. Enviar, publicar, fazer commit ou push só acontece com aprovação explícita." },
        { title: "Governança e segurança", text: "Regras por projeto que proíbem credenciais e dados sensíveis no contexto do agente, permissões por ferramenta, dados de cliente fora de serviços externos e repositórios privados separados dos públicos." },
        { title: "Verificação com evidência", text: "Testes, lint, revisão de código por agente e checagem no navegador antes de entregar. Cada entrega diz o que foi testado e o que não foi." },
        { title: "Custo e escolha de modelo", text: "O modelo certo para cada tarefa: modelos rápidos para buscas e rotinas, um subagente dedicado para decisões críticas, saída de comandos condensada para gastar menos tokens." },
        { title: "Rastreabilidade", text: "Decisões registradas com contexto, opções, impacto e critérios Dado/Quando/Então. Mudanças pequenas e reversíveis, publicadas fase a fase." },
        { title: "Automação em operação", text: "Agentes agendados com histórico persistente e notificação, rodando rotinas reais todos os dias." }
      ]
    },
    skills: [
      { group: "Low-code", items: ["OutSystems ODC", "OutSystems O11", "Reactive Web", "Traditional Web", "Mobile (OutSystems)", "ODC Mentor", "Arquitetura de software"] },
      { group: "IA", items: ["Claude Code", "Claude (agentes e skills)", "MCP", "Engenharia de prompt", "Subagentes e worktrees", "Tarefas agendadas", "IA generativa (imagem, vídeo, voz)"] },
      { group: "Mobile & Web", items: ["React Native", "Expo", "TypeScript", "Phaser 3", "Capacitor", "Firebase", "HTML/CSS/JS"] },
      { group: "Dados & Integrações", items: ["SQL (MySQL, Oracle)", "Otimização de banco", "REST", "SOAP", "Postman", "SQLite", "Firestore"] },
      { group: "Processo", items: ["Agile / Scrum", "Jira", "CI/CD", "Testes e evidências", "Playwright", "Git e GitHub", "Documentação de decisões"] }
    ],
    certs: [
      { t: "Web Developer Specialist (ODC)", d: "OutSystems, nov 2026" },
      { t: "Specialist Web Developer (O11)", d: "OutSystems, set 2024" },
      { t: "Associate Developer (ODC)", d: "OutSystems, abr 2024" },
      { t: "Associate Developer (O11)", d: "OutSystems, ago 2021" },
      { t: "Associate Traditional Web Developer (O11)", d: "OutSystems, jul 2020" }
    ],
    education: [{ t: "Bootcamp de Fullstack Development", d: "Code for All (antiga Academia de Código), Lisboa" }],
    languages: [
      { t: "Português", d: "Nativo" },
      { t: "Inglês", d: "Fluente (C1)" }
    ],
    interests: "Artes marciais, cultura hip-hop (organizador da batalha de rima Gigantes à Margem), tecnologia e cultura maker."
  },

  en: {
    role: "OutSystems Specialist & AI-Augmented Developer",
    roles: ["OutSystems ODC & O11", "Claude Code every day", "Mobile apps built with AI", "Integrations & APIs"],
    location: "São Paulo, Brazil",
    status: "OutSystems Developer at Smart Coding Lab",
    osLead: "Shipping enterprise applications since 2019 on O11 and ODC: Traditional, Reactive and Mobile, with REST and SOAP integrations and MySQL and Oracle databases.",
    summary:
      "Certified OutSystems developer (O11 and ODC) with 5+ years delivering enterprise web and mobile applications. Now at Smart Coding Lab, I combine low-code with AI-assisted development: I use Claude Code with MCP servers to analyze, plan, build and test features in OutSystems ODC, always with documented decisions and acceptance criteria. Outside work, I build Android apps and content pipelines end to end with Claude Code, from code to Google Play release.",
    about: [
      "I started in technical support and team leadership in Lisbon, where I learned to measure what matters: CSAT, first-contact resolution, rework. In 2019 I moved into development and spent five and a half years building OutSystems platforms for global clients at Moxie Lead.",
      "In 2026 AI became central to how I work. I use Claude Code as a pair programmer: I write the spec, let the agent propose a plan, review, approve, and validate every delivery with tests and evidence. I have written skills, connected MCPs (OutSystems, Gmail, Drive, Calendar), automated scheduled tasks and shipped real apps this way.",
      "I like concrete problems, shipping fast without cutting quality, and leaving everything documented for the next developer."
    ],
    stats: [
      { n: 5, suffix: "+", label: "years with OutSystems" },
      { n: 4, suffix: "", label: "OutSystems certifications" },
      { n: 2, suffix: "", label: "Android apps built with Claude Code" },
      { n: 200, suffix: "+", label: "videos made with an AI pipeline" }
    ],
    experience: [
      {
        id: "scl",
        role: "OutSystems Developer (ODC)",
        company: "Smart Coding Lab",
        place: "Remote, Brazil",
        period: "Nov 2026 to present",
        current: true,
        summary: "Assigned to a health-care reimbursement project for a medical cooperative, on OutSystems Developer Cloud.",
        bullets: [
          "Builds and maintains features in ODC Reactive apps: reimbursement request flows, dynamic filters, batch actions and timers.",
          "Uses Claude Code connected to the OutSystems MCP to read tenant revisions, map dependencies (who calls and who writes each entity) and propose short plans before editing.",
          "Documents every decision with context, options, impact and Given/When/Then acceptance criteria, following the client's development standards.",
          "Investigates performance and REST integrations (CRM, authentication, PDF generation), delivering analysis reports backed by test evidence.",
          "Publishes phase by phase to Development, validating before each environment promotion."
        ],
        tags: ["OutSystems ODC", "Reactive", "Claude Code", "MCP", "REST", "Playwright"]
      },
      {
        id: "moxie",
        role: "OutSystems Developer",
        company: "Moxie Lead",
        place: "Lisbon, Portugal",
        period: "May 2019 to Nov 2024",
        bullets: [
          "Worked across the full SDLC of critical applications, leading global platform deliveries with a 95% user satisfaction score.",
          "Optimized queries and database structures (MySQL, Oracle), cutting application response times by 40%.",
          "Implemented complex REST and SOAP integrations, improving data-exchange stability with legacy systems by 30%.",
          "Worked in Scrum teams, reducing post-release bugs through component testing and continuous delivery."
        ],
        tags: ["OutSystems O11", "Traditional & Reactive", "Mobile", "SQL", "REST/SOAP", "Scrum"]
      },
      {
        id: "gopro",
        role: "Quality Analyst",
        company: "GoPro Tech Support",
        place: "Lisbon, Portugal",
        period: "Oct 2016 to Jan 2018",
        bullets: [
          "Introduced quality audits and continuous feedback loops, reducing call-back rates by 25% and raising first-contact resolution."
        ],
        tags: ["Quality", "KPIs", "Feedback"]
      },
      {
        id: "netflix",
        role: "Team Leader",
        company: "Netflix Tech Support",
        place: "Lisbon, Portugal",
        period: "Mar 2015 to Sep 2016",
        bullets: [
          "Led a technical support team tracking KPIs and quality standards, keeping team CSAT consistently above 90%."
        ],
        tags: ["Leadership", "CSAT", "Team management"]
      }
    ],
    projects: [
      {
        id: "skore",
        size: "big",
        title: "Skore: Rap Battle Judge",
        kind: "ai",
        kindLabel: "Android app",
        year: "2026",
        status: "Google Play",
        icon: "assets/img/skore-icon.webp",
        images: [],
        tagline: "The rap battle judge's app. 100% offline.",
        description:
          "Born from my experience organizing the Gigantes à Margem rap battle. Judges create the event, set up duels, score round by round and export a PDF report. Built from scratch with Claude Code, from spec to Play Store bundle.",
        highlights: [
          "Three scoring systems: configurable (scale and half points), 5-criteria CLAMP and stars",
          "Every score is saved instantly to SQLite: closing the app loses nothing",
          "Event report as PDF and a built-in judging guide",
          "No login, no ads, no data collection"
        ],
        process: ["Spec written before any code: scoring rules, screens and edge cases", "Built in short cycles, with the agent's plan reviewed and approved at each step", "Build and signing with EAS, release followed through to Google Play"],
        controls: ["Human review of every change before it is accepted", "Data stays on the device (SQLite), no login and no tracking, which keeps privacy and store rules simple", "Scripted manual test pass per scoring system before each release"],
        impact: ["Published on Google Play", "From zero to the store by one person, the agent implementing and me reviewing"],
        stack: ["React Native", "Expo", "TypeScript", "Expo Router", "SQLite", "EAS Build"],
        link: null
      },
      {
        id: "juntai",
        size: "big",
        title: "Juntaí: Brazilian Merge",
        kind: "ai",
        kindLabel: "Android game",
        year: "2026",
        status: "Google Play",
        icon: "assets/img/juntai-icon.webp",
        images: [],
        tagline: "A drop-merge game featuring Brazil's wildlife, fruits and folklore.",
        description:
          "Physics game for Android built mostly through prompts with Claude Code, in sprints with logged decisions. Three worlds (Wildlife, Orchard, Folklore), a global leaderboard, a bossa-style soundtrack synthesized in real time and AI-generated art through my own Python pipeline.",
        highlights: [
          "Matter.js physics and native packaging with Capacitor",
          "Global leaderboard on Firestore with anonymous sign-in and generated nicknames (no free text to moderate)",
          "Analytics, Crashlytics, Remote Config and AdMob",
          "100% procedural Web Audio: no third-party sound files",
          "Python pipeline to cut out, slice and export AI-generated art"
        ],
        process: ["Sprints with decisions recorded in a file inside the project", "My own Python pipeline for AI-generated art: cut-out, slicing and export", "Firebase integration (Firestore, Analytics, Crashlytics, Remote Config) validated on a real device"],
        controls: ["Leaderboard with anonymous sign-in and generated nicknames: no free user text to moderate", "Fully procedural audio: no third-party files, no licensing risk", "Closed testing on Google Play before launch"],
        impact: ["Published on Google Play", "Three worlds, global leaderboard and AdMob monetization ready"],
        stack: ["Phaser 3", "Matter.js", "TypeScript", "Capacitor", "Firebase", "AdMob", "Python"],
        link: null
      },
      {
        id: "arquivo",
        size: "wide",
        title: "Arquivo Proibido",
        kind: "ai",
        kindLabel: "Content pipeline",
        year: "2026",
        status: "PT and EN channels",
        icon: null,
        images: [],
        tagline: "YouTube Shorts channels produced with an end-to-end AI pipeline.",
        description:
          "200+ videos in Portuguese and English about little-known true stories. I wrote Claude skills for each stage and a Python render engine that assembles narration, images, captions and credits.",
        highlights: [
          "Custom skills: trend research, scripting, per-scene visual prompts, SEO and metrics analysis",
          "Python engine for audio, stills, captions and credits, with batch builds per language",
          "ElevenLabs voices and generative image/video models",
          "Scheduled routines for uploads and weekly performance reviews"
        ],
        process: ["Each step became a reusable skill: trend research, script, per-scene visual prompts, SEO and metrics analysis", "A Python render engine that assembles narration, images, captions and credits in batches per language", "Scheduled routines for uploads and weekly performance review"],
        controls: ["Human review of the script and the facts before any media is generated", "Model and tool chosen per step to keep cost under control", "YouTube Studio metrics decide what to double down on and what to cut"],
        impact: ["More than 200 videos published in Portuguese and English", "A manual production became a repeatable pipeline"],
        stack: ["Claude Code", "Skills", "Python", "ElevenLabs", "Generative AI", "YouTube"],
        link: null
      },
      {
        id: "automacoes",
        size: "small",
        title: "Personal agents & automations",
        kind: "ai",
        kindLabel: "Scheduled agents",
        year: "2026",
        status: "In use",
        icon: null,
        images: [],
        tagline: "Scheduled agents that research, log and notify.",
        description:
          "I run Claude scheduled tasks for real routines: a daily price monitor with coupon search, Markdown history and WhatsApp alerts; email digests; weekly metrics reviews.",
        highlights: [
          "Scheduled agent with WhatsApp notification and push fallback",
          "MCP integrations with Gmail, Google Drive and Google Calendar",
          "Persistent memory and safety rules for irreversible actions"
        ],
        process: ["Scheduled tasks with versioned instructions and history in Markdown", "MCP integrations with Gmail, Google Drive and Google Calendar", "WhatsApp notifications, with push as a fallback"],
        controls: ["Mandatory confirmation for irreversible actions: send, publish, delete, pay", "Persistent memory with limited scope and no secrets", "Condensed command output to spend fewer tokens"],
        impact: ["Daily routines running unattended", "Price monitor with coupon search and automatic alerts"],
        stack: ["Claude", "Scheduled tasks", "MCP", "PowerShell", "WhatsApp API"],
        link: null
      },
      {
        id: "sinal",
        size: "half",
        title: "Health-care reimbursement platform",
        kind: "outsystems",
        kindLabel: "OutSystems ODC",
        year: "2026",
        status: "Smart Coding Lab",
        icon: null,
        images: [],
        tagline: "AI-assisted development on an enterprise ODC project.",
        description:
          "Client project at Smart Coding Lab. I combine Claude Code and the OutSystems MCP to analyze the app model, propose small, safe changes and document decisions, tests and evidence for the team.",
        highlights: [
          "Dynamic filters tied to status cards, with Given/When/Then acceptance criteria",
          "Analysis of data write paths and PDF generation performance",
          "Project skills encoding the team's visual and action-layout standards"
        ],
        stack: ["OutSystems ODC", "Reactive", "Claude Code", "MCP", "REST", "Postman"],
        link: null
      },
      {
        id: "redcross",
        size: "half",
        title: "Red Cross Platform",
        kind: "outsystems",
        kindLabel: "OutSystems",
        year: "Moxie Lead",
        status: "Delivered",
        icon: null,
        images: [],
        tagline: "A unified platform built end to end.",
        description:
          "Led development of a unified platform, from the data model to back-office logic and the public-facing interface.",
        highlights: ["Data architecture", "Back-office and business rules", "Public-facing UI"],
        stack: ["OutSystems", "SQL", "REST"],
        link: null
      },
      {
        id: "rh",
        size: "half",
        title: "HR Process Automation",
        kind: "outsystems",
        kindLabel: "OutSystems",
        year: "Moxie Lead",
        status: "Delivered",
        icon: null,
        images: [],
        tagline: "Web and mobile tools for HR and leadership processes.",
        description:
          "Web and mobile solutions that automated operational and leadership workflows, saving 100+ hours of manual work per month.",
        highlights: ["100+ hours/month saved", "Web and mobile apps", "Approval workflows"],
        stack: ["OutSystems", "Mobile", "Reactive"],
        link: null
      },
      {
        id: "kings",
        size: "half",
        title: "Kings III Ecosystem",
        kind: "outsystems",
        kindLabel: "OutSystems",
        year: "Moxie Lead",
        status: "Delivered",
        icon: null,
        images: [],
        tagline: "Features and maintenance across reactive and mobile apps.",
        description:
          "Delivered high-value features across several reactive and mobile apps and fixed bottlenecks, increasing operational stability.",
        highlights: ["Multiple Reactive and Mobile apps", "Critical corrective maintenance", "Higher operational stability"],
        stack: ["OutSystems", "Reactive", "Mobile"],
        link: null
      }
    ],
    ai: {
      lead: "I use AI agents as an engineering tool, with the controls of a serious team: defined scope, human review, least privilege and test evidence.",
      cards: [
        { title: "Agentic tooling", text: "Claude Code with subagents, parallel worktrees, hooks and my own skills. MCP servers connect the agent to OutSystems ODC, Gmail, Drive, Calendar and the browser." },
        { title: "Human oversight", text: "Spec, a plan reviewed and approved, implementation and validation. Sending, publishing, committing or pushing only happens with explicit approval." },
        { title: "Governance and security", text: "Per-project rules that keep credentials and sensitive data out of the agent's context, per-tool permissions, client data kept away from external services, private repositories kept apart from public ones." },
        { title: "Verification with evidence", text: "Tests, linting, agent code review and a browser check before handing over. Every delivery states what was tested and what was not." },
        { title: "Cost and model choice", text: "The right model for each task: fast models for search and routine work, a dedicated subagent for critical decisions, condensed command output to spend fewer tokens." },
        { title: "Traceability", text: "Decisions recorded with context, options, impact and Given/When/Then criteria. Small, reversible changes, shipped phase by phase." },
        { title: "Automation in operation", text: "Scheduled agents with persistent history and notifications, running real routines every day." }
      ]
    },
    skills: [
      { group: "Low-code", items: ["OutSystems ODC", "OutSystems O11", "Reactive Web", "Traditional Web", "Mobile (OutSystems)", "ODC Mentor", "Software architecture"] },
      { group: "AI", items: ["Claude Code", "Claude (agents & skills)", "MCP", "Prompt engineering", "Subagents & worktrees", "Scheduled tasks", "Generative AI (image, video, voice)"] },
      { group: "Mobile & Web", items: ["React Native", "Expo", "TypeScript", "Phaser 3", "Capacitor", "Firebase", "HTML/CSS/JS"] },
      { group: "Data & Integrations", items: ["SQL (MySQL, Oracle)", "Database optimization", "REST", "SOAP", "Postman", "SQLite", "Firestore"] },
      { group: "Process", items: ["Agile / Scrum", "Jira", "CI/CD", "Testing & evidence", "Playwright", "Git & GitHub", "Decision records"] }
    ],
    certs: [
      { t: "Web Developer Specialist (ODC)", d: "OutSystems, nov 2026" },
      { t: "Specialist Web Developer (O11)", d: "OutSystems, sep 2024" },
      { t: "Associate Developer (ODC)", d: "OutSystems, apr 2024" },
      { t: "Associate Developer (O11)", d: "OutSystems, aug 2021" },
      { t: "Associate Traditional Web Developer (O11)", d: "OutSystems, jul 2020" }
    ],
    education: [{ t: "Fullstack Development Bootcamp", d: "Code for All (formerly Academia de Código), Lisbon" }],
    languages: [
      { t: "Portuguese", d: "Native" },
      { t: "English", d: "Fluent (C1)" }
    ],
    interests: "Martial arts, hip-hop culture (organizer of the Gigantes à Margem rap battle), technology and maker culture."
  }
};
