// ============================================================================
// DEVEL AI | CANDIDATURA DE GLAUCO
// Assistente de apresentação profissional baseado exclusivamente nos dados
// verificados do currículo e projetos de Glauco Guedes.
// ============================================================================

import { CANDIDATE_CONFIG } from "../data/profile-data.js";

function normalizeText(str) {
  return String(str)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s]/g, " ")
    .trim();
}

const KNOWLEDGE_INTENTS = [
  {
    id: "develcode",
    label: "Alinhamento com a Develcode",
    keywords: [
      "develcode",
      "devel code",
      "shift",
      "empresa",
      "cultura",
      "motivo",
      "motivacao",
      "porque",
      "por que",
      "oportunidade",
      "gptw"
    ],
    answer: () =>
      "A escolha pela **Develcode** foi pensada de forma intencional: identifico-me diretamente com a cultura **\"Own the Shift\"** e com o princípio *\"A IA acelera. Pessoas dão a direção.\"* A atuação da Develcode unindo **Shift Build**, **Shift Data & AI** e **Cloud & Infraestrutura** conversa com minha trajetória prática entre infraestrutura/suporte em produção, desenvolvimento Full Stack, automação de rotinas e IA aplicada. Além disso, o modelo remoto nacional (*\"O talento importa, não o CEP\"*) e o ambiente reconhecido pelo selo GPTW representam exatamente onde desejo crescer e gerar valor."
  },
  {
    id: "projetos",
    label: "Projetos Técnicos",
    keywords: [
      "projeto",
      "projetos",
      "keyconnect",
      "itsm",
      "mini itsm",
      "acao digital",
      "purple arcade",
      "machine learning",
      "cnn",
      "knn",
      "github",
      "construcao",
      "apps script"
    ],
    answer: () =>
      "Glauco desenvolveu projetos autorais que unem segurança em rede, operações, web e IA:\n" +
      "• **KeyConnect Desk**: Conexão e controle remoto seguro em rede local com Python, sockets TCP, troca de chaves X25519, derivação HKDF, criptografia ChaCha20 e pareamento por código.\n" +
      "• **Mini-ITSM Portal**: Plataforma ITIL v4 client-side (HTML5, CSS3, JS ES6+, Chart.js) com Lista/Kanban, SLA P1–P4, CMDB e laboratório NetOps/SysAdmin.\n" +
      "• **Ação Digital**: Protótipo visual de portal centralizado de serviços, simuladores e recursos de IA para a Ação Contabilidade & Consultoria (em estágio de protótipo visual, sujeito à autorização interna).\n" +
      "• **Purple Arcade Lab**: Portfólio interativo com jogos e experiências criativas desenvolvidas em JavaScript.\n" +
      "• **Automação de Envio de Currículos**: Orquestração com Google Apps Script, Gmail e Google Drive.\n" +
      "• **Laboratórios de Machine Learning**: Recomendador de livros (KNN), classificador CNN Gatos/Cães (74% de precisão no teste), detector SMS Spam (PLN) e Regressão Linear."
  },
  {
    id: "experiencia",
    label: "Experiência Profissional",
    keywords: [
      "experiencia",
      "experiencias",
      "trabalho",
      "emprego",
      "acao",
      "contabilidade",
      "alsol",
      "veloz",
      "freelancer",
      "suporte",
      "redes",
      "chamados",
      "lima"
    ],
    answer: () =>
      "A trajetória profissional de Glauco reúne experiência prática real em suporte, redes e operações:\n" +
      "• **Ação Contabilidade & Consultoria** (*Out/2026 – Atual · Assistente de Redes*): Atendimento técnico de ~70 a 80 solicitações/dia, Windows, Windows Server, Active Directory, redes LAN/switches/roteadores, monitoramento com Grafana e Zabbix, automação de rotinas e sistemas internos.\n" +
      "• **Provedor Alsol + Veloz** (*Fev/2024 – Set/2025 · Suporte Técnico*): Diagnóstico de conectividade, roteadores, ONUs, Wi-Fi, Grafana, GeoGrid, AirGrid, UNM, Integrator, Elitesoft e acesso remoto (AnyDesk/TeamViewer).\n" +
      "• **Freelancer — Especialista em TI** (*Jan/2020 – Atual*): Manutenção preventiva e corretiva, hardware, upgrades (HDD/SSD/NVMe), BIOS/UEFI, Windows e redes locais.\n" +
      "• **Lima e Guedes Construções** (*Jan/2020 – Jan/2023 · Auxiliar de Escritório*): Atendimento a clientes, documentação administrativa, CRM e Microsoft Excel/Word."
  },
  {
    id: "tecnologias",
    label: "Stack Tecnológica",
    keywords: [
      "tecnologia",
      "tecnologias",
      "stack",
      "linguagem",
      "linguagens",
      "python",
      "java",
      "react",
      "aws",
      "docker",
      "linux",
      "sql",
      "habilidade",
      "habilidades",
      "competencia",
      "php",
      "grafana",
      "zabbix"
    ],
    answer: () =>
      "Glauco organiza suas competências de forma transparente conforme o contexto real de utilização:\n" +
      "• **Experiência Prática**: Python, JavaScript (ES6+), HTML5/CSS3, SQL, Windows Server, Active Directory, Redes LAN/Wi-Fi, Grafana, Zabbix, PowerShell e Bash.\n" +
      "• **Projetos Aplicados**: PHP, MySQL, REST APIs, Linux (SSH/UFW), TensorFlow, Keras, Scikit-learn, Pandas, NumPy e Google Apps Script.\n" +
      "• **Estudo & Certificação**: AWS (Cloud Practitioner), Java/Spring Boot, TypeScript, React, Next.js, Ruby, Docker, Kubernetes, Terraform (IaC), Jenkins/CI/CD, Cucumber e AI Agents."
  },
  {
    id: "formacao",
    label: "Formação & Certificações",
    keywords: [
      "formacao",
      "faculdade",
      "graduacao",
      "ads",
      "unifatecie",
      "certificacao",
      "certificacoes",
      "aws",
      "ifrs",
      "curso",
      "cursos",
      "ingles",
      "espanhol",
      "idioma"
    ],
    answer: () =>
      "• **Graduação**: Tecnólogo em Análise e Desenvolvimento de Sistemas (ADS) — Centro Universitário UniFatecie (Out/2026 – Jun/2028, em andamento).\n" +
      "• **Formação Técnica**: Ensino Técnico em Computer Science (IFRS — concluído) e Técnico em Marketing (ECIT Obdúlia Dantas — concluído).\n" +
      "• **Certificações em Destaque**: AWS Certified Cloud Practitioner (válida até out/2028), AWS Cloud Practitioner & Technical Essentials, freeCodeCamp Machine Learning with Python (Nov/2026), Fundação Bradesco/Microsoft Soluções de IA no GitHub (15h), IBM AI Agents, Google Introduction to AI, AWS SimuLearn AI Practitioner, 23 certificações Growx Tech IT LLC e 23 cursos concluídos no IFRS (Turma 2026B).\n" +
      "• **Idiomas**: Português (Nativo), Inglês (Intermediário) e Espanhol (Intermediário)."
  },
  {
    id: "disponibilidade",
    label: "Disponibilidade & Contato",
    keywords: [
      "disponibilidade",
      "vaga",
      "vagas",
      "cargo",
      "junior",
      "remoto",
      "cidade",
      "onde",
      "contato",
      "telefone",
      "whatsapp",
      "email",
      "contratar",
      "proposta",
      "curriculo",
      "pdf"
    ],
    answer: () =>
      `Glauco reside em **Catolé do Rocha – PB** e possui **disponibilidade total para atuação remota** (alinhada ao modelo nacional da Develcode) ou híbrida na região. Está aberto a oportunidades compatíveis com seu momento profissional — como **Desenvolvimento Júnior / Full Stack Júnior, Suporte Técnico & Sustentação, Infraestrutura & Cloud AWS ou Automação**.\n` +
      `Canais diretos: **${CANDIDATE_CONFIG.email}** | Tel/WhatsApp: **${CANDIDATE_CONFIG.phoneDisplay}** | Currículo PDF disponível para download na seção Contato.`
  }
];

export class DevelAIPresentationAssistant {
  constructor() {
    this.history = [];
  }

  getHistory() {
    return [...this.history];
  }

  clearHistory() {
    this.history = [];
  }

  async ask(questionText) {
    const clean = (questionText || "").trim();
    if (!clean) {
      return {
        text: "Digite uma pergunta sobre a trajetória, projetos, stack técnica, certificações ou proposta de Glauco para a Develcode.",
        source: "DEVEL AI · Base Local Verificada"
      };
    }

    const norm = normalizeText(clean);
    let bestIntent = null;
    let bestScore = 0;

    for (const intent of KNOWLEDGE_INTENTS) {
      let score = 0;
      for (const kw of intent.keywords) {
        if (norm.includes(kw)) {
          score += kw.length > 5 ? 2 : 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestIntent = intent;
      }
    }

    let responseObj;
    if (bestIntent && bestScore > 0) {
      responseObj = {
        text: bestIntent.answer(),
        source: `DEVEL AI · Módulo: ${bestIntent.label}`
      };
    } else {
      responseObj = {
        text:
          "Não encontrei um registro específico para essa pergunta fora dos dados verificados do currículo e projetos de Glauco Guedes.\n" +
          "Posso responder com precisão sobre:\n" +
          "• **Por que a Develcode?** (alinhamento com Own the Shift, Shift Build, Data & AI e Cloud)\n" +
          "• **Projetos** (KeyConnect Desk, Mini-ITSM, Ação Digital, Purple Arcade Lab, Automação e Machine Learning)\n" +
          "• **Experiência Profissional** (Ação Contabilidade, Provedor Alsol + Veloz, Freelancer TI, Lima e Guedes)\n" +
          "• **Stack & Certificações** (Python, JS, SQL, AWS Certified Cloud Practitioner, ADS UniFatecie, IFRS)\n" +
          "• **Disponibilidade & Contato** (Remoto, vagas júnior/operação/dev, e-mail, WhatsApp e currículo PDF).",
        source: "DEVEL AI · Escopo Verificado"
      };
    }

    this.history.push({ question: clean, answer: responseObj.text, source: responseObj.source });
    return responseObj;
  }
}
