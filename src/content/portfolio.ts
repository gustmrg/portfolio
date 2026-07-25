import type { Locale, PortfolioContent, Project } from "./types";

const repository = (name: string) => `https://github.com/gustmrg/${name}`;

const englishProjects: Project[] = [
  {
    id: "fleet",
    title: "Fleet",
    summary:
      "A local control plane for persistent coding-agent sandboxes, designed around terminal and Remote SSH workflows.",
    outcome:
      "Keeps sandbox lifecycle, persistent workspaces, profiles, and runtime state behind one provider-neutral interface.",
    trace: ["CLI", "Express API", "PostgreSQL", "Docker"],
    technologies: ["TypeScript", "React", "Docker", "SSH"],
    repositoryUrl: repository("fleet"),
  },
  {
    id: "bitfinance",
    title: "BitFinance",
    summary:
      "A multi-tenant finance platform for managing bills, expenses, budgets, and organization activity.",
    outcome:
      "Connects a typed web client, a .NET API, persistent services, and an MCP surface for agent-compatible workflows.",
    trace: ["React", ".NET API", "PostgreSQL", "MCP"],
    technologies: ["TypeScript", "C#", "PostgreSQL", "Redis"],
    repositoryUrl: repository("bitfinance"),
    productUrl: "https://bitfinance.gustavomiranda.dev/",
  },
  {
    id: "echo",
    title: "Echo",
    summary:
      "An audio workflow that records, transcribes, reviews, and restructures spoken ideas into useful written formats.",
    outcome:
      "Separates ingestion from queued transcription work using a .NET API, Go worker, broker, and object storage.",
    trace: [".NET API", "RabbitMQ", "Go worker", "S3 storage"],
    technologies: ["C#", "Go", "RabbitMQ", "Docker"],
    repositoryUrl: repository("echo"),
  },
  {
    id: "devlog",
    title: "DevLog",
    summary:
      "A developer activity tool that reconstructs a workday from local Git and collaboration signals.",
    outcome:
      "Builds reviewable, evidence-backed timelines and summaries while keeping source contents out of collection.",
    trace: ["Collectors", "Correlation", "SQLite", "Go server"],
    technologies: ["Go", "SQLite", "Docker", "Git"],
    repositoryUrl: repository("devlog"),
  },
  {
    id: "lofi",
    title: "LoFi",
    summary:
      "A minimal, keyboard-driven terminal player for lofi live streams with persistent custom stations.",
    outcome:
      "Wraps stream resolution and local player control in a focused TUI with an installable update path.",
    trace: ["Bubble Tea", "yt-dlp", "mpv IPC", "Audio"],
    technologies: ["Go", "Bubble Tea", "Lip Gloss", "GitHub Releases"],
    repositoryUrl: repository("lofi"),
  },
  {
    id: "lutra",
    title: "Lutra",
    summary:
      "A self-contained CLI for scheduled backups of databases running in Docker on Linux servers.",
    outcome:
      "Coordinates native dump tools, compression, checksums, retention, and systemd timers without a custom daemon.",
    trace: [".NET CLI", "Docker exec", "Dump tools", "systemd"],
    technologies: ["C#", ".NET", "Docker", "Linux"],
    repositoryUrl: repository("lutra"),
  },
];

const portugueseProjects: Project[] = [
  {
    ...englishProjects[0],
    summary:
      "Um control plane local para sandboxes persistentes de agentes de código, pensado para fluxos via terminal e Remote SSH.",
    outcome:
      "Centraliza ciclo de vida, workspaces persistentes, perfis e estado de runtime atrás de uma interface independente de provedor.",
  },
  {
    ...englishProjects[1],
    summary:
      "Uma plataforma financeira multi-tenant para gerenciar contas, despesas, orçamentos e atividades de organizações.",
    outcome:
      "Conecta um cliente web tipado, uma API .NET, serviços persistentes e uma interface MCP para fluxos compatíveis com agentes.",
  },
  {
    ...englishProjects[2],
    summary:
      "Um fluxo de áudio que grava, transcreve, revisa e transforma ideias faladas em formatos escritos úteis.",
    outcome:
      "Separa ingestão e transcrição assíncrona com uma API .NET, worker em Go, mensageria e object storage.",
  },
  {
    ...englishProjects[3],
    summary:
      "Uma ferramenta que reconstrói o dia de trabalho de um desenvolvedor a partir de sinais locais do Git e de colaboração.",
    outcome:
      "Cria linhas do tempo e resumos revisáveis, baseados em evidências, sem coletar o conteúdo do código-fonte.",
  },
  {
    ...englishProjects[4],
    summary:
      "Um player minimalista de streams lofi no terminal, controlado por teclado e com estações personalizadas persistentes.",
    outcome:
      "Reúne resolução de streams e controle local do player em uma TUI focada, com um caminho simples de instalação e atualização.",
  },
  {
    ...englishProjects[5],
    summary:
      "Uma CLI autocontida para backups agendados de bancos de dados executados em Docker em servidores Linux.",
    outcome:
      "Coordena ferramentas nativas de dump, compressão, checksums, retenção e timers do systemd sem criar um daemon próprio.",
  },
];

export const portfolioContent = {
  en: {
    locale: "en",
    htmlLang: "en",
    path: "/",
    alternatePath: "/pt-br",
    metadata: {
      title: "Gustavo Miranda — Backend & Platform Engineer",
      description:
        "Backend and platform engineer building reliable products, developer tools, and infrastructure with TypeScript, C#, Go, and Docker.",
    },
    navigation: {
      work: "Work",
      expertise: "Expertise",
      writing: "Writing",
      contact: "Contact",
      menu: "Menu",
      languageLabel: "Change language",
      alternateLanguage: "PT",
      skipToContent: "Skip to content",
    },
    hero: {
      eyebrow: "Backend & platform engineer",
      title: "I build software systems that stay useful after they ship.",
      introduction:
        "I work across APIs, developer tooling, product interfaces, and infrastructure—turning operational constraints into systems people can understand and run.",
      location: "Fortaleza, Brazil · Open source and product engineering",
      primaryAction: "Explore recent work",
      secondaryAction: "Start a conversation",
      systemLabel: "Product / Platform / Operations",
      systemTrace: ["Interface", "Service", "Runtime"],
      systemPrinciple: "Make the boundaries visible.",
    },
    work: {
      eyebrow: "Selected systems",
      title: "Recent work",
      introduction:
        "Products and tools shaped around explicit boundaries, reliable operations, and the people who have to use them.",
      repositoryLabel: "Source",
      productLabel: "Product",
      architectureLabel: "System trace",
      technologyLabel: "Built with",
    },
    projects: englishProjects,
    expertise: {
      eyebrow: "Working range",
      title: "From interface to runtime",
      introduction:
        "My strongest work sits where product behavior, backend boundaries, and operating conditions meet.",
      groups: [
        {
          title: "Backend & platform",
          description:
            "APIs, asynchronous workflows, multi-tenant boundaries, and command-line products with explicit failure modes.",
          technologies: [".NET", "Node.js", "Go", "REST", "RabbitMQ"],
        },
        {
          title: "Data & infrastructure",
          description:
            "Persistent services and local or self-hosted infrastructure designed for recovery, inspection, and safe operation.",
          technologies: ["PostgreSQL", "SQLite", "Redis", "Docker", "Linux", "SSH"],
        },
        {
          title: "Product delivery",
          description:
            "Typed interfaces that expose complex systems without leaking their implementation details to users.",
          technologies: ["TypeScript", "React", "Next.js", "Vite", "Accessibility"],
        },
        {
          title: "Developer tooling",
          description:
            "CLI workflows, agent integrations, automation, diagnostics, and documentation built as part of the product.",
          technologies: ["CLI design", "MCP", "AI workflows", "GitHub Actions", "Observability"],
        },
      ],
    },
    writing: {
      eyebrow: "Field notes",
      title: "Writing about systems as I build them.",
      description:
        "The blog is in development. It will collect practical notes on software architecture, developer tools, tradeoffs, and lessons from shipping side projects.",
      status: "New writing is being prepared",
      action: "Visit the blog",
      url: "https://blog.gustavomiranda.dev/",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s talk about the system you’re building.",
      description:
        "For engineering roles, product collaborations, or a thoughtful technical conversation, the simplest path is a direct message.",
      emailLabel: "Email",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
    },
    footer: "Designed and built in Fortaleza.",
  },
  "pt-br": {
    locale: "pt-br",
    htmlLang: "pt-BR",
    path: "/pt-br",
    alternatePath: "/",
    metadata: {
      title: "Gustavo Miranda — Engenheiro Backend & Plataforma",
      description:
        "Engenheiro backend e de plataforma construindo produtos, ferramentas para desenvolvedores e infraestrutura com TypeScript, C#, Go e Docker.",
    },
    navigation: {
      work: "Projetos",
      expertise: "Experiência",
      writing: "Escrita",
      contact: "Contato",
      menu: "Menu",
      languageLabel: "Mudar idioma",
      alternateLanguage: "EN",
      skipToContent: "Pular para o conteúdo",
    },
    hero: {
      eyebrow: "Engenheiro backend & plataforma",
      title: "Eu construo sistemas que continuam úteis depois de publicados.",
      introduction:
        "Trabalho entre APIs, ferramentas para desenvolvedores, interfaces de produto e infraestrutura—transformando restrições operacionais em sistemas que as pessoas conseguem entender e executar.",
      location: "Fortaleza, Brasil · Open source e engenharia de produto",
      primaryAction: "Explorar projetos recentes",
      secondaryAction: "Iniciar uma conversa",
      systemLabel: "Produto / Plataforma / Operações",
      systemTrace: ["Interface", "Serviço", "Runtime"],
      systemPrinciple: "Torne os limites visíveis.",
    },
    work: {
      eyebrow: "Sistemas selecionados",
      title: "Projetos recentes",
      introduction:
        "Produtos e ferramentas construídos com limites explícitos, operação confiável e atenção às pessoas que precisam utilizá-los.",
      repositoryLabel: "Código",
      productLabel: "Produto",
      architectureLabel: "Fluxo do sistema",
      technologyLabel: "Tecnologias",
    },
    projects: portugueseProjects,
    expertise: {
      eyebrow: "Área de atuação",
      title: "Da interface ao runtime",
      introduction:
        "Meu melhor trabalho acontece no encontro entre comportamento do produto, limites do backend e condições de operação.",
      groups: [
        {
          title: "Backend & plataforma",
          description:
            "APIs, fluxos assíncronos, limites multi-tenant e produtos de linha de comando com falhas explícitas.",
          technologies: [".NET", "Node.js", "Go", "REST", "RabbitMQ"],
        },
        {
          title: "Dados & infraestrutura",
          description:
            "Serviços persistentes e infraestrutura local ou self-hosted projetados para recuperação, inspeção e operação segura.",
          technologies: ["PostgreSQL", "SQLite", "Redis", "Docker", "Linux", "SSH"],
        },
        {
          title: "Entrega de produto",
          description:
            "Interfaces tipadas que expõem sistemas complexos sem transferir detalhes de implementação para os usuários.",
          technologies: ["TypeScript", "React", "Next.js", "Vite", "Acessibilidade"],
        },
        {
          title: "Ferramentas para devs",
          description:
            "Fluxos de CLI, integrações com agentes, automação, diagnósticos e documentação construídos como parte do produto.",
          technologies: ["Design de CLI", "MCP", "Fluxos com IA", "GitHub Actions", "Observabilidade"],
        },
      ],
    },
    writing: {
      eyebrow: "Notas de campo",
      title: "Escrevendo sobre sistemas enquanto os construo.",
      description:
        "O blog está em desenvolvimento. Ele reunirá notas práticas sobre arquitetura, ferramentas para devs, tradeoffs e aprendizados de projetos independentes.",
      status: "Novos textos estão sendo preparados",
      action: "Visitar o blog",
      url: "https://blog.gustavomiranda.dev/pt-br/",
    },
    contact: {
      eyebrow: "Contato",
      title: "Vamos conversar sobre o sistema que você está construindo.",
      description:
        "Para oportunidades de engenharia, colaboração em produtos ou uma boa conversa técnica, o caminho mais simples é uma mensagem direta.",
      emailLabel: "E-mail",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
    },
    footer: "Projetado e construído em Fortaleza.",
  },
} satisfies Record<Locale, PortfolioContent>;

export function getPortfolioContent(locale: Locale): PortfolioContent {
  return portfolioContent[locale];
}
