// ============================================================================
// DEVELCODE × GLAUCO GUEDES — BASE DE DADOS ESTRUTURADA E VERIFICÁVEL
// Todas as informações aqui refletem fielmente o currículo e materiais fornecidos.
// ============================================================================

export const CANDIDATE_CONFIG = {
  fullName: "Glauco Guedes de Lima Sobrinho",
  displayName: "GLAUCO GUEDES",
  headline: "FULL STACK DEVELOPER | IT INFRASTRUCTURE | CLOUD AWS & AI",
  heroTagline: "Transformando conhecimento, iniciativa e tecnologia em soluções.",
  centralManifesto:
    "Não estou apenas enviando meu currículo. Estou apresentando o que posso construir, como posso contribuir e por que gostaria de fazer parte da Devel Code.",
  closingQuote: "Talvez esta seja a primeira página de uma grande parceria.",
  location: "Catolé do Rocha, Paraíba, Brasil",
  workMode: "100% disponível para atuação remota ou híbrida",
  phoneDisplay: "(83) 99972-9699",
  whatsappUrl:
    "https://wa.me/5583999729699?text=Ol%C3%A1%20Glauco!%20Vi%20sua%20apresenta%C3%A7%C3%A3o%20personalizada%20para%20a%20Develcode%20e%20gostaria%20de%20conversar.",
  email: "glaucoguedes16@gmail.com",
  githubUrl: "https://github.com/glaucoguedes",
  linkedinUrl: "https://www.linkedin.com/in/glauco-guedes",
  resumePdfUrl: "./assets/docs/Glauco-Guedes-Curriculo.pdf",
  languages: [
    { name: "Português", level: "Nativo" },
    { name: "Inglês", level: "Intermediário" },
    { name: "Espanhol", level: "Intermediário" }
  ]
};

export const DEVELCODE_ALIGNMENT = {
  companyName: "Develcode",
  tagline: "Own the Shift",
  heroFormula: "SHIFT = Software em Produção.",
  summary:
    "Empresa brasileira de engenharia de software, estratégia digital, cloud e Data & AI com mais de 12 anos de atuação, +150 especialistas em 18 estados, +300 projetos entregues e certificação Great Place to Work (GPTW) desde 2021.",
  pillars: [
    {
      id: "shift-build",
      badge: "SHIFT BUILD",
      title: "Engenharia de Software & Sustentação",
      develcodeFocus:
        "Construção de produtos digitais do Discovery ao software em produção, modernização de aplicações, AI-Augmented Delivery e sustentação técnica.",
      glaucoSynergy:
        "Minha experiência prática com desenvolvimento Full Stack (Python, Java/Spring Boot, PHP, React, Next.js, REST APIs) aliada à vivência real de suporte e sustentação em produção me permite enxergar o ciclo completo: código limpo, operação estável e empatia com quem usa o sistema."
    },
    {
      id: "shift-data-ai",
      badge: "SHIFT DATA & AI",
      title: "Automação de Processos, Dados & IA Aplicada",
      develcodeFocus:
        "Agentes inteligentes com governança, automação de fluxos operacionais, engenharia de dados e integração prática de IA aos processos do negócio.",
      glaucoSynergy:
        "Já aplico automação no dia a dia com Python, PowerShell, Bash e Google Apps Script para eliminar tarefas manuais repetitivas, além de construir modelos práticos de Machine Learning (TensorFlow, Keras, Scikit-learn) e estudar arquiteturas de AI Agents."
    },
    {
      id: "cloud-infra",
      badge: "CLOUD & INFRAESTRUTURA",
      title: "Ambientes Resilientes, Redes & Observabilidade",
      develcodeFocus:
        "Arquiteturas cloud-native, infraestrutura versionada, segurança e operação observável onde estado e incidentes ficam visíveis para a engenharia.",
      glaucoSynergy:
        "Certificado AWS Certified Cloud Practitioner (válida até out/2028) e com vivência diária em Windows Server, Active Directory, Linux, redes e monitoramento com Grafana e Zabbix — levando mentalidade de observabilidade e troubleshooting para cada entrega."
    },
    {
      id: "cultura-pessoas",
      badge: "CULTURA · OWN THE SHIFT",
      title: "“A IA acelera. Pessoas dão a direção.”",
      develcodeFocus:
        "Cultura remota nacional (“O talento importa, não o CEP”), aprendizado contínuo, mentoria estruturada e ambiente colaborativo reconhecido pelo selo GPTW.",
      glaucoSynergy:
        "Atuando de Catolé do Rocha (PB) com disciplina autodidata e evolução constante, identifico-me profundamente com uma cultura que valoriza compromisso, aprendizado contínuo, julgamento técnico humano e colaboração real entre times."
    }
  ]
};

export const DELIVERABLES = [
  {
    code: "01",
    area: "Desenvolvimento Full Stack & APIs",
    title: "Aplicações Web, Backend & Integrações",
    description:
      "Construção de interfaces responsivas e serviços backend estruturados com Python, Java (Spring Boot), PHP, JavaScript/TypeScript, React, Next.js, HTML5, CSS3 e bancos relacionais SQL/MySQL.",
    tags: ["Python", "Java / Spring Boot", "React & Next.js", "REST APIs", "SQL / MySQL"]
  },
  {
    code: "02",
    area: "Infraestrutura, Redes & Sistemas",
    title: "Operação Estável & Administração de Ambientes",
    description:
      "Administração de ambientes Windows, Windows Server, Active Directory, Linux, conectividade LAN, switches, roteadores, ONUs e diagnóstico estruturado de incidentes N1/N2.",
    tags: ["Windows Server", "Active Directory", "Linux", "Redes LAN / Wi-Fi", "ITIL v4 / SLA"]
  },
  {
    code: "03",
    area: "Observabilidade & Diagnóstico",
    title: "Monitoramento Proativo & Resolução de Incidentes",
    description:
      "Acompanhamento de disponibilidade, latência e métricas operacionais com Grafana, Zabbix, WinMTR e ferramentas de diagnóstico remoto, reduzindo tempo de resposta em ambientes reais.",
    tags: ["Grafana", "Zabbix", "WinMTR", "AnyDesk / TeamViewer", "Troubleshooting"]
  },
  {
    code: "04",
    area: "Automação & Produtividade",
    title: "Eliminação de Tarefas Repetitivas",
    description:
      "Desenvolvimento de scripts e fluxos automatizados em Python, PowerShell, Bash e Google Apps Script para padronizar rotinas administrativas, operacionais e de suporte.",
    tags: ["Python Scripts", "PowerShell", "Bash", "Google Apps Script", "Automação"]
  },
  {
    code: "05",
    area: "Cloud AWS & Inteligência Artificial",
    title: "Base Cloud-Native & Experimentação em IA",
    description:
      "Fundamentos validados na nuvem AWS (EC2, S3, VPC, IAM, RDS, CloudWatch), contenedores Docker/Kubernetes e desenvolvimento de projetos de Machine Learning e fluxos com IA Generativa.",
    tags: ["AWS Certified", "Docker & K8s", "TensorFlow / Keras", "Scikit-learn", "AI Agents"]
  }
];

export const EXPERIENCES = [
  {
    id: "acao-contabilidade",
    period: "Outubro/2026 – Atual",
    status: "Atual",
    role: "Assistente de Redes · Tempo integral",
    company: "Ação Contabilidade & Consultoria",
    location: "Catolé do Rocha – PB · No local",
    summary:
      "Atuação na linha de frente da infraestrutura de TI, suporte técnico presencial e remoto de alto volume e desenvolvimento de melhorias e automações internas.",
    highlights: [
      "Atendimento técnico presencial e remoto aos colaboradores (~70 a 80 solicitações/dia), abrangendo instalação, configuração e manutenção de computadores, notebooks, periféricos, impressoras e sistemas corporativos.",
      "Administração, configuração, manutenção e troubleshooting de redes, conectividade LAN, roteadores, switches e equipamentos de infraestrutura.",
      "Administração de ambientes Windows, Windows Server e Active Directory (gerenciamento de usuários, grupos, permissões, acessos e compartilhamentos de rede).",
      "Monitoramento de infraestrutura com Grafana e Zabbix, diagnóstico e resolução de incidentes de hardware, software e conectividade, inventário de ativos e documentação técnica.",
      "Automação de rotinas operacionais por meio de scripts, ferramentas de IA e soluções tecnológicas para reduzir tarefas repetitivas.",
      "Desenvolvimento e aprimoramento de sistemas internos, aplicações web, dashboards e ferramentas digitais para otimização de processos."
    ],
    tools: ["Windows Server", "Active Directory", "Grafana", "Zabbix", "Redes LAN", "Scripts & IA", "Sistemas Internos"]
  },
  {
    id: "freelancer-ti",
    period: "Janeiro/2020 – Atual",
    status: "Atuação Contínua",
    role: "Especialista em TI (Autônomo)",
    company: "Freelancer",
    location: "Paraíba – Brasil · Híbrido",
    summary:
      "Atendimento técnico de ponta a ponta em diagnóstico, manutenção preventiva e corretiva, montagem, configuração e otimização de computadores e redes.",
    highlights: [
      "Diagnóstico, manutenção preventiva e corretiva, montagem, desmontagem e upgrade de hardware em desktops e notebooks.",
      "Instalação, configuração, atualização e recuperação de sistemas operacionais Windows, drivers e aplicativos.",
      "Formatação, particionamento e gerenciamento de unidades HDD, SSD e NVMe, além de ajustes de configurações de BIOS/UEFI.",
      "Configuração de periféricos, impressoras, redes domésticas, conexões Wi-Fi e recursos de compartilhamento."
    ],
    tools: ["Hardware & Upgrades", "Windows", "HDD / SSD / NVMe", "BIOS/UEFI", "Redes Wi-Fi"]
  },
  {
    id: "alsol-veloz",
    period: "Fevereiro/2024 – Setembro/2025",
    status: "1 ano e 8 meses",
    role: "Suporte Técnico · Tempo integral",
    company: "Provedor Alsol + Veloz",
    location: "Catolé do Rocha – PB · No local",
    summary:
      "Diagnóstico avançado de conectividade, atendimento técnico multicanal e monitoramento de infraestrutura de rede em provedor de internet.",
    highlights: [
      "Atendimento técnico especializado aos clientes por canais digitais e telefônicos, com abertura, classificação, registro e acompanhamento de chamados.",
      "Diagnóstico e resolução de problemas de conectividade, instabilidade de sinal, indisponibilidade de serviços e acesso à internet.",
      "Suporte técnico e orientação sobre roteadores, ONUs, redes Wi-Fi e equipamentos de acesso.",
      "Monitoramento e análise de redes utilizando Grafana, GeoGrid e AirGrid, além de operação de UNM, Elitesoft, Integrator, ISPChat e Native.",
      "Acesso remoto com AnyDesk e TeamViewer, escalonamento estruturado e documentação de ocorrências e soluções aplicadas."
    ],
    tools: ["Grafana", "GeoGrid", "AirGrid", "UNM", "Integrator", "Elitesoft", "ISPChat", "AnyDesk", "TeamViewer"]
  },
  {
    id: "lima-guedes",
    period: "Janeiro/2020 – Janeiro/2023",
    status: "3 anos",
    role: "Auxiliar de Escritório · Tempo integral",
    company: "Lima e Guedes Construções",
    location: "Catolé do Rocha – PB · Híbrido",
    summary:
      "Base sólida de organização administrativa, atendimento ao cliente, processos documentais e sistemas CRM.",
    highlights: [
      "Suporte às atividades administrativas e comerciais, atendimento a clientes por telefone, e-mail e presencialmente, e organização de fluxo de informações entre setores.",
      "Elaboração, atualização e controle de documentos, cadastros, contratos e processos imobiliários.",
      "Utilização de Microsoft Word, Excel, sistemas de CRM e plataformas de gestão para controle de registros e padronização de rotinas."
    ],
    tools: ["CRM", "Microsoft Excel", "Microsoft Word", "Documentação", "Atendimento"]
  }
];

export const PROJECTS = [
  {
    id: "keyconnect-desk",
    category: "engenharia",
    featured: true,
    badge: "Segurança & Arquitetura em Rede",
    name: "KeyConnect Desk",
    tagline: "Conexão e controle remoto seguro entre computadores em rede local",
    description:
      "Sistema cliente-servidor desenvolvido em Python para conexão e controle remoto seguro entre estações dentro da mesma rede local (LAN), utilizando pareamento por código e criptografia moderna ponta a ponta.",
    objective:
      "Desenvolver uma solução própria de conexão e controle remoto entre estações em rede local com foco em baixa latência, simplicidade de pareamento e segurança criptográfica.",
    problem:
      "Ambientes locais frequentemente precisam de suporte e controle remoto rápido sem depender de ferramentas externas pesadas ou tráfego fora da rede interna, mantendo proteção contra interceptação.",
    solution:
      "Arquitetura cliente-servidor sobre sockets TCP em Python com autenticação por código de pareamento efêmero, troca de chaves assimétrica X25519, derivação de chave de sessão com HKDF e cifragem autenticada com ChaCha20.",
    technologies: ["Python", "TCP Sockets", "X25519", "HKDF", "ChaCha20", "Pareamento por Código", "Cliente-Servidor"],
    contribution:
      "Idealização, arquitetura de protocolo e implementação integral do cliente, servidor, handshake criptográfico e fluxo de pareamento.",
    statusLabel: "Projeto Técnico Autoral",
    repoUrl: "https://github.com/glaucoguedes"
  },
  {
    id: "mini-itsm",
    category: "operacoes",
    featured: true,
    badge: "ITIL v4 · Service Desk & NetOps",
    name: "Mini-ITSM — IT Service Desk & Technical Support Portal",
    tagline: "Plataforma web corporativa de Gestão de Incidentes, SLA, CMDB e NetOps Lab",
    description:
      "Plataforma web corporativa de Gerenciamento de Serviços de TI (ITSM) alinhada ao framework ITIL v4, construída sob arquitetura SPA client-side com HTML5, CSS3, JavaScript (ES6+), Chart.js, LocalStorage API e hospedagem via GitHub Pages.",
    objective:
      "Construir uma aplicação web de gerenciamento de serviços de TI alinhada às boas práticas ITIL v4 para triagem N1 → N2, controle de prazos e diagnóstico técnico integrado.",
    problem:
      "Centralizar em uma interface leve e responsiva o fluxo de chamados (Lista e Quadro Kanban), cálculo automático de SLA por criticidade (P1 a P4), inventário CMDB e utilitários práticos de rede e sysadmin.",
    solution:
      "SPA modular com checklists obrigatórios de diagnóstico (ICMP, sinal óptico, DNS e logs) antes do escalonamento, inventário CMDB (Windows/Linux, OLTs GPON, roteadores BGP, switches e instâncias AWS EC2), calculadora IPv4/CIDR, simulador óptico PON/FTTH (dBm), analisador de logs WinMTR/mtr, gerador de scripts PowerShell/Bash, runbooks pesquisáveis, dashboard executivo e exportação CSV/JSON.",
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Chart.js", "LocalStorage API", "GitHub Pages"],
    contribution:
      "Desenvolvimento completo de ponta a ponta: modelagem de fluxo ITIL v4, regras de SLA, ferramentas NetOps/SysAdmin, visualizações analíticas e publicação.",
    statusLabel: "Aplicação Web SPA",
    repoUrl: "https://github.com/glaucoguedes"
  },
  {
    id: "acao-digital",
    category: "web",
    featured: true,
    badge: "Protótipo Visual Corporativo",
    name: "Ação Digital",
    tagline: "Proposta de plataforma digital integrada para contabilidade e consultoria",
    description:
      "Protótipo visual de plataforma web concebida para centralizar serviços digitais, simuladores, conteúdos informativos e recursos de IA para a Ação Contabilidade & Consultoria.",
    objective:
      "Idealizar e estruturar um portal unificado reunindo serviços digitais, simuladores operacionais, conteúdos informativos e apoio inteligente ao cliente.",
    problem:
      "Reduzir a fragmentação no acesso a ferramentas internas, simuladores e canais de atendimento em um ambiente web moderno e organizado.",
    solution:
      "Interface web responsiva com módulos organizados por jornada do cliente e áreas de serviço. Nota de transparência: encontra-se em estágio de protótipo visual e a ativação oficial dos módulos depende de autorização interna da empresa.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Arquitetura Web Modular", "Conceitos de IA"],
    contribution:
      "Concepção da arquitetura funcional e desenvolvimento integral do protótipo visual navegável.",
    statusLabel: "Protótipo Visual (Aguardando Homologação)",
    repoUrl: "https://github.com/glaucoguedes"
  },
  {
    id: "purple-arcade-lab",
    category: "web",
    featured: false,
    badge: "Criatividade & Front-end Interativo",
    name: "Purple Arcade Lab",
    tagline: "Portfólio tecnológico interativo com jogos e experiências criativas na web",
    description:
      "Laboratório digital autoral com jogos e experiências interativas no navegador para demonstrar domínio de lógica de programação, manipulação de estado e design de interface.",
    objective:
      "Explorar mecânicas interativas, loops de renderização, animações responsivas e feedback visual imediato em JavaScript puro.",
    problem:
      "Ir além de páginas estáticas tradicionais, criando experiências que engajam o visitante por meio de interatividade real no navegador.",
    solution:
      "Ambiente web estilizado com múltiplos mini-jogos e experimentos visuais construídos com HTML5, CSS3, JavaScript (ES6+) e Web APIs.",
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)", "Canvas / Web APIs"],
    contribution:
      "Design visual, programação das mecânicas de jogo, controle de eventos de teclado/mouse e otimização de performance.",
    statusLabel: "Laboratório Interativo",
    repoUrl: "https://github.com/glaucoguedes"
  },
  {
    id: "automacao-curriculos",
    category: "automacao",
    featured: false,
    badge: "Automação & Google Workspace",
    name: "Automação de Envio de Currículos",
    tagline: "Orquestração automatizada e individualizada de candidaturas via Google Apps Script",
    description:
      "Automação desenvolvida em Google Apps Script integrada ao Gmail e ao Google Drive para leitura de contatos, personalização individualizada de mensagens, anexo automático de PDF e registro de status.",
    objective:
      "Automatizar e padronizar o envio individualizado de currículos para empresas utilizando o ecossistema Google Workspace.",
    problem:
      "Eliminar o trabalho manual repetitivo, evitar falhas de anexo ou destinatário e manter rastreabilidade clara de cada envio realizado.",
    solution:
      "Script automatizado que lê registros estruturados, localiza o currículo atualizado no Google Drive, monta e-mails individualizados via Gmail Service e atualiza o status de execução.",
    technologies: ["Google Apps Script", "Gmail Service", "Google Drive", "Google Sheets", "JavaScript"],
    contribution:
      "Desenvolvimento completo da lógica de leitura, validação, integração entre serviços Google e controle de execução.",
    statusLabel: "Automação Funcional",
    repoUrl: "https://github.com/glaucoguedes"
  },
  {
    id: "ml-labs",
    category: "ia",
    featured: true,
    badge: "Machine Learning & Deep Learning",
    name: "Laboratórios Práticos de Machine Learning",
    tagline: "Recomendação (KNN), Visão Computacional (CNN), PLN e Regressão Linear",
    description:
      "Conjunto de quatro modelos de Machine Learning e Redes Neurais desenvolvidos em Python (certificação freeCodeCamp Machine Learning with Python — Nov/2026) cobrindo recomendação, visão computacional, PLN e regressão.",
    objective:
      "Consolidar fundamentos de ciência de dados, pré-processamento e redes neurais por meio de modelos treinados e avaliados em dados reais.",
    problem:
      "Resolver quatro problemas clássicos de aprendizado de máquina: recomendação colaborativa de livros, classificação de imagens de gatos e cachorros, detecção de spam em SMS e previsão de custos de saúde.",
    solution:
      "Implementação de: (1) Book Recommendation Engine com KNN e distância cosseno (Scikit-learn, Pandas); (2) Cat and Dog Image Classifier com Rede Neural Convolucional (CNN) em TensorFlow/Keras atingindo 74% de precisão no conjunto de teste; (3) Neural Network SMS Text Classifier para detecção de spam com PLN; (4) Health Cost Prediction com Regressão Linear avaliado por MAE, RMSE e R² (NumPy, Pandas).",
    technologies: ["Python", "TensorFlow", "Keras", "Scikit-learn", "Pandas", "NumPy"],
    contribution:
      "Pré-processamento de dados, engenharia de atributos, construção e treinamento das arquiteturas e avaliação com métricas apropriadas.",
    statusLabel: "4 Modelos Implementados",
    repoUrl: "https://github.com/glaucoguedes"
  }
];

export const TECH_STACK = [
  // Desenvolvimento / Backend / Frontend
  {
    name: "Python",
    categories: ["Desenvolvimento", "Backend", "Inteligência artificial", "Automação"],
    level: "Experiência Prática",
    context: "Automação operacional, sockets TCP/criptografia (KeyConnect Desk), scripts e Machine Learning",
    connectedProjects: ["KeyConnect Desk", "Laboratórios Práticos de Machine Learning"],
    connectedExperiences: ["Ação Contabilidade & Consultoria"]
  },
  {
    name: "JavaScript (ES6+)",
    categories: ["Desenvolvimento", "Frontend", "Automação"],
    level: "Experiência Prática",
    context: "Aplicações SPA client-side (Mini-ITSM, Purple Arcade Lab), interfaces interativas e Apps Script",
    connectedProjects: ["Mini-ITSM — IT Service Desk & Technical Support Portal", "Purple Arcade Lab", "Ação Digital", "Automação de Envio de Currículos"],
    connectedExperiences: ["Ação Contabilidade & Consultoria"]
  },
  {
    name: "HTML5 & CSS3",
    categories: ["Desenvolvimento", "Frontend"],
    level: "Experiência Prática",
    context: "Interfaces responsivas, arquitetura visual modular, acessibilidade e design systems",
    connectedProjects: ["Mini-ITSM — IT Service Desk & Technical Support Portal", "Ação Digital", "Purple Arcade Lab"],
    connectedExperiences: ["Ação Contabilidade & Consultoria"]
  },
  {
    name: "PHP",
    categories: ["Desenvolvimento", "Backend"],
    level: "Projetos Aplicados",
    context: "Desenvolvimento backend orientado a objetos (POO) e integração com MySQL",
    connectedProjects: ["Ação Digital"],
    connectedExperiences: []
  },
  {
    name: "Java & Spring Boot",
    categories: ["Desenvolvimento", "Backend"],
    level: "Estudo & Certificação",
    context: "Programação orientada a objetos e estruturação de APIs REST corporativas",
    connectedProjects: [],
    connectedExperiences: []
  },
  {
    name: "TypeScript",
    categories: ["Desenvolvimento", "Frontend", "Backend"],
    level: "Estudo & Certificação",
    context: "Tipagem estática e escalabilidade em aplicações JavaScript modernas",
    connectedProjects: [],
    connectedExperiences: []
  },
  {
    name: "React & Next.js",
    categories: ["Desenvolvimento", "Frontend"],
    level: "Estudo & Certificação",
    context: "Componentização de interfaces reativas, roteamento e aplicações web modernas",
    connectedProjects: [],
    connectedExperiences: []
  },
  {
    name: "Ruby & Ruby on Rails",
    categories: ["Desenvolvimento", "Backend"],
    level: "Estudo & Certificação",
    context: "Fundamentos da linguagem Ruby, arquitetura MVC e especificações BDD com Cucumber",
    connectedProjects: [],
    connectedExperiences: []
  },
  {
    name: "REST APIs & Arquitetura MVC",
    categories: ["Desenvolvimento", "Backend"],
    level: "Projetos Aplicados",
    context: "Integração entre sistemas, consumo/estruturação de endpoints e separação de camadas",
    connectedProjects: ["Mini-ITSM — IT Service Desk & Technical Support Portal", "Automação de Envio de Currículos"],
    connectedExperiences: ["Ação Contabilidade & Consultoria"]
  },

  // Banco de dados
  {
    name: "SQL",
    categories: ["Banco de dados", "Backend"],
    level: "Experiência Prática",
    context: "Consultas estruturadas, modelagem relacional e manipulação de dados",
    connectedProjects: ["Mini-ITSM — IT Service Desk & Technical Support Portal"],
    connectedExperiences: ["Ação Contabilidade & Consultoria"]
  },
  {
    name: "MySQL",
    categories: ["Banco de dados", "Backend"],
    level: "Projetos Aplicados",
    context: "Persistência relacional integrada a aplicações web backend",
    connectedProjects: [],
    connectedExperiences: []
  },

  // Infraestrutura
  {
    name: "Windows Server & Active Directory",
    categories: ["Infraestrutura"],
    level: "Experiência Prática",
    context: "Administração diária de usuários, grupos, permissões, políticas e compartilhamentos de rede",
    connectedProjects: ["Mini-ITSM — IT Service Desk & Technical Support Portal"],
    connectedExperiences: ["Ação Contabilidade & Consultoria", "Freelancer – Especialista em TI"]
  },
  {
    name: "Redes de Computadores (LAN / Wi-Fi / FTTH)",
    categories: ["Infraestrutura"],
    level: "Experiência Prática",
    context: "Switches, roteadores, ONUs, TCP/IP, CIDR, diagnóstico de conectividade e estabilidade de sinal",
    connectedProjects: ["KeyConnect Desk", "Mini-ITSM — IT Service Desk & Technical Support Portal"],
    connectedExperiences: ["Ação Contabilidade & Consultoria", "Provedor Alsol + Veloz", "Freelancer – Especialista em TI"]
  },
  {
    name: "Grafana & Zabbix",
    categories: ["Infraestrutura", "Cloud"],
    level: "Experiência Prática",
    context: "Monitoramento contínuo de infraestrutura, telemetria de rede e análise de disponibilidade",
    connectedProjects: ["Mini-ITSM — IT Service Desk & Technical Support Portal"],
    connectedExperiences: ["Ação Contabilidade & Consultoria", "Provedor Alsol + Veloz"]
  },
  {
    name: "Linux & Hardening (SSH / UFW)",
    categories: ["Infraestrutura", "Cloud"],
    level: "Projetos Aplicados",
    context: "Administração de sistemas Linux, acesso remoto seguro SSH, firewall UFW e shell scripting",
    connectedProjects: ["Mini-ITSM — IT Service Desk & Technical Support Portal"],
    connectedExperiences: ["Ação Contabilidade & Consultoria"]
  },
  {
    name: "Suporte Técnico N1/N2 & ITIL v4",
    categories: ["Infraestrutura"],
    level: "Experiência Prática",
    context: "Triagem de incidentes, SLA, troubleshooting de hardware/software, BIOS/UEFI e inventário de ativos",
    connectedProjects: ["Mini-ITSM — IT Service Desk & Technical Support Portal"],
    connectedExperiences: ["Ação Contabilidade & Consultoria", "Provedor Alsol + Veloz", "Freelancer – Especialista em TI"]
  },

  // Cloud
  {
    name: "AWS (Certified Cloud Practitioner)",
    categories: ["Cloud", "Infraestrutura"],
    level: "Estudo & Certificação",
    context: "Certificação oficial válida até Out/2028 · EC2, S3, EBS, VPC, RDS, DynamoDB, IAM e CloudWatch",
    connectedProjects: ["Mini-ITSM — IT Service Desk & Technical Support Portal"],
    connectedExperiences: []
  },
  {
    name: "Docker & Kubernetes",
    categories: ["Cloud", "Infraestrutura"],
    level: "Estudo & Certificação",
    context: "Empacotamento de aplicações em contêineres e fundamentos de orquestração",
    connectedProjects: [],
    connectedExperiences: []
  },
  {
    name: "Terraform (IaC) & Jenkins CI/CD",
    categories: ["Cloud", "Automação"],
    level: "Estudo & Certificação",
    context: "Fundamentos de Infraestrutura como Código e pipelines automatizados de integração e entrega",
    connectedProjects: [],
    connectedExperiences: []
  },

  // Inteligência artificial
  {
    name: "TensorFlow & Keras",
    categories: ["Inteligência artificial", "Desenvolvimento"],
    level: "Projetos Aplicados",
    context: "Redes Neurais Convolucionais (CNN para imagens) e Processamento de Linguagem Natural (SMS Spam)",
    connectedProjects: ["Laboratórios Práticos de Machine Learning"],
    connectedExperiences: []
  },
  {
    name: "Scikit-learn, Pandas & NumPy",
    categories: ["Inteligência artificial", "Desenvolvimento"],
    level: "Projetos Aplicados",
    context: "Algoritmos KNN, Regressão Linear, engenharia de atributos, análise de dados e métricas MAE/RMSE/R²",
    connectedProjects: ["Laboratórios Práticos de Machine Learning"],
    connectedExperiences: []
  },
  {
    name: "IA Generativa, Prompt Engineering & AI Agents",
    categories: ["Inteligência artificial", "Automação"],
    level: "Estudo & Certificação",
    context: "Certificações IBM, Google, AWS SimuLearn e Fundação Bradesco/Microsoft aplicadas à produtividade",
    connectedProjects: ["Ação Digital"],
    connectedExperiences: ["Ação Contabilidade & Consultoria"]
  },

  // Automação
  {
    name: "PowerShell & Bash Scripting",
    categories: ["Automação", "Infraestrutura"],
    level: "Experiência Prática",
    context: "Automação de tarefas administrativas em Windows/Active Directory e rotinas operacionais em Linux",
    connectedProjects: ["Mini-ITSM — IT Service Desk & Technical Support Portal"],
    connectedExperiences: ["Ação Contabilidade & Consultoria"]
  },
  {
    name: "Google Apps Script",
    categories: ["Automação", "Desenvolvimento"],
    level: "Projetos Aplicados",
    context: "Integração automatizada entre Google Sheets, Google Drive e Gmail para fluxos operacionais",
    connectedProjects: ["Automação de Envio de Currículos"],
    connectedExperiences: []
  }
];

export const EDUCATION_AND_CERTS = {
  education: [
    {
      title: "Tecnólogo em Análise e Desenvolvimento de Sistemas (ADS)",
      institution: "Centro Universitário UniFatecie · Graduação",
      period: "Outubro/2026 – Junho/2028",
      status: "Em andamento"
    },
    {
      title: "Ensino Técnico — Computer Science",
      institution: "Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Sul (IFRS)",
      period: "Concluído",
      status: "Concluído"
    },
    {
      title: "Técnico em Marketing",
      institution: "ECIT Obdúlia Dantas",
      period: "Concluído",
      status: "Concluído"
    }
  ],
  highlights: [
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services (AWS)",
      detail: "Certificação oficial validada — válida até outubro de 2028 (além de AWS Cloud Practitioner & Technical Essentials)"
    },
    {
      title: "Machine Learning with Python",
      issuer: "freeCodeCamp · Nov/2026",
      detail: "Credencial fcc-3065278c-3843-47ee-b95d-09e552bbe16c-mlwp — KNN, CNN, PLN e Regressão Linear"
    },
    {
      title: "Soluções de IA no GitHub (15h) & Fundamentos de IA",
      issuer: "Fundação Bradesco + Microsoft",
      detail: "Soluções de IA no GitHub, Introdução aos Conceitos de IA e Introdução à IA Gerativa e aos Agentes"
    },
    {
      title: "AI Agents & AI Practitioner",
      issuer: "IBM · Google · AWS SimuLearn",
      detail: "Formação complementar em agentes inteligentes, fundamentos de IA e arquitetura cloud"
    },
    {
      title: "23 Certificações Técnicas — Growx Tech IT LLC",
      issuer: "Credenciais verificáveis concluídas",
      detail: "Windows Server, Linux, AWS, Docker & Kubernetes, Terraform (IaC), Jenkins & CI/CD, Cybersecurity, Python/Pandas, Power BI, Java, JS, React, Next.js, PHP, C#, Ruby on Rails, SwiftUI e GenAI"
    },
    {
      title: "23 Cursos Complementares — IFRS (Turma 2026B)",
      issuer: "Instituto Federal do Rio Grande do Sul",
      detail: "Análise de Sistemas, Estrutura de Dados, Python 1 & 2, PHP/MySQL, Banco de Dados 1, Redes I & II, Windows Server 2016, Sistemas Operacionais, IA I & II e Automação de Sistemas"
    }
  ]
};

export const DIFFERENTIATORS = [
  {
    number: "01",
    title: "Vivência Real com Suporte & Infraestrutura",
    text: "Experiência cotidiana sustentando ambientes corporativos e atendendo 70 a 80 solicitações diárias com calma, método e foco na continuidade operacional."
  },
  {
    number: "02",
    title: "Base Sólida em Desenvolvimento",
    text: "Capacidade de sair da análise do problema para a implementação funcional em Python, JavaScript, PHP, Java/Spring Boot e bancos SQL."
  },
  {
    number: "03",
    title: "Visão Técnica Multidisciplinar",
    text: "Compreensão de ponta a ponta: do hardware, rede física/lógica e sistema operacional até APIs, aplicações web e serviços em nuvem."
  },
  {
    number: "04",
    title: "Familiaridade com Produção & Incidentes",
    text: "Acostumado a diagnosticar falhas sob pressão, analisar logs/telemetria (Grafana, Zabbix, WinMTR) e documentar causas raiz."
  },
  {
    number: "05",
    title: "Mentalidade de Automação",
    text: "Sempre que identifico uma rotina manual repetitiva, busco criar um script ou fluxo automatizado para ganhar escala e reduzir erro humano."
  },
  {
    number: "06",
    title: "Cloud AWS & IA Aplicada",
    text: "Certificação AWS Certified Cloud Practitioner (até 2028) somada a projetos práticos com redes neurais e agentes de IA."
  },
  {
    number: "07",
    title: "Capacidade Comprovada de Aprender",
    text: "Evolução contínua documentada por graduação em ADS, certificações reconhecidas e dezenas de cursos técnicos concluídos."
  },
  {
    number: "08",
    title: "Iniciativa para Construir Soluções Próprias",
    text: "Projetos como KeyConnect Desk, Mini-ITSM e esta própria plataforma demonstram proatividade em transformar ideias em entregas reais."
  }
];

export const PROPOSAL_ROADMAP = [
  {
    phase: "Primeiros 30 Dias",
    title: "Imersão, Padrões & Alinhamento",
    items: [
      "Absorver a cultura Own the Shift, os processos internos e a arquitetura dos projetos da Develcode.",
      "Contribuir rapidamente em demandas estruturadas de suporte técnico, sustentação, documentação, testes ou tarefas bem delimitadas de desenvolvimento.",
      "Mapear oportunidades de automação e organização operacional no fluxo da equipe."
    ]
  },
  {
    phase: "60 Dias",
    title: "Entregas Consistentes & Automação",
    items: [
      "Assumir tarefas de desenvolvimento backend/frontend, integrações via APIs REST, rotinas de infraestrutura/cloud ou monitoramento com maior autonomia.",
      "Aplicar boas práticas de versionamento Git, observabilidade e qualidade de código acompanhado pelos mentores do time.",
      "Propor e implementar scripts ou pequenas ferramentas internas que acelerem o dia a dia operacional."
    ]
  },
  {
    phase: "90+ Dias",
    title: "Evolução Contínua & Impacto Sustentável",
    items: [
      "Consolidar minha evolução técnica dentro da stack prioritária da Develcode (Software Engineering, Cloud ou Data & AI).",
      "Atuar como um profissional versátil que conecta código, infraestrutura e visão prática de operação.",
      "Crescer com humildade, responsabilidade e entrega constante para retribuir a oportunidade."
    ]
  }
];
