// ============================================================================
// DEVELCODE × GLAUCO GUEDES — CODE LAB & TERMINAL INTERATIVO FUNCIONAL
// ============================================================================

import {
  CANDIDATE_CONFIG,
  DEVELCODE_ALIGNMENT,
  EXPERIENCES,
  PROJECTS,
  TECH_STACK,
  EDUCATION_AND_CERTS
} from "../data/profile-data.js";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const COMMAND_LIST = [
  "help",
  "about",
  "skills",
  "experience",
  "projects",
  "education",
  "certs",
  "contact",
  "develcode",
  "status",
  "clear"
];

function executeCommand(rawCmd) {
  const clean = rawCmd.trim().toLowerCase();
  if (!clean) return "";

  switch (clean) {
    case "help":
    case "?":
      return (
        "<strong>Comandos disponíveis no terminal de Glauco Guedes:</strong>\n" +
        "  • <strong>about</strong>       — Resumo profissional, localização e objetivo\n" +
        "  • <strong>skills</strong>      — Ecossistema técnico (Dev, Infra, Cloud AWS, IA & Automação)\n" +
        "  • <strong>experience</strong>  — Histórico profissional verificável\n" +
        "  • <strong>projects</strong>    — Projetos autorais e soluções construídas\n" +
        "  • <strong>education</strong>   — Formação acadêmica (ADS UniFatecie, Técnico IFRS, Marketing)\n" +
        "  • <strong>certs</strong>       — Certificações oficiais (AWS, freeCodeCamp, Microsoft, IFRS)\n" +
        "  • <strong>develcode</strong>   — Por que a Develcode? Alinhamento Own the Shift\n" +
        "  • <strong>contact</strong>     — E-mail, WhatsApp, GitHub, LinkedIn e currículo PDF\n" +
        "  • <strong>status</strong>      — Disponibilidade atual e modalidades de atuação\n" +
        "  • <strong>clear</strong>       — Limpar histórico do terminal"
      );

    case "about":
    case "whoami":
      return (
        `<strong>${escapeHtml(CANDIDATE_CONFIG.fullName)}</strong>\n` +
        `Perfil: ${escapeHtml(CANDIDATE_CONFIG.headline)}\n` +
        `Base: ${escapeHtml(CANDIDATE_CONFIG.location)} (${escapeHtml(CANDIDATE_CONFIG.workMode)})\n` +
        `Idiomas: Português (Nativo), Inglês (Intermediário), Espanhol (Intermediário)\n\n` +
        `Manifesto: "${escapeHtml(CANDIDATE_CONFIG.centralManifesto)}"`
      );

    case "skills":
      return (
        "<strong>Competências Técnicas Organizadas por Contexto Real:</strong>\n" +
        "  [Experiência Prática] Python, JavaScript (ES6+), HTML5/CSS3, SQL, Windows Server, Active Directory, Redes LAN/Wi-Fi, Grafana, Zabbix, PowerShell, Bash.\n" +
        "  [Projetos Aplicados]   PHP, MySQL, REST APIs, Linux (SSH/UFW), TensorFlow, Keras, Scikit-learn, Pandas, NumPy, Google Apps Script.\n" +
        "  [Estudo & Certif.]     AWS (Cloud Practitioner), Java/Spring Boot, TypeScript, React, Next.js, Ruby, Docker, Kubernetes, Terraform, Jenkins CI/CD, AI Agents."
      );

    case "experience":
      return EXPERIENCES.map(
        (e) =>
          `• <strong>${escapeHtml(e.company)}</strong> — ${escapeHtml(e.role)} (${escapeHtml(e.period)})\n  ${escapeHtml(e.summary)}`
      ).join("\n\n");

    case "projects":
    case "ls":
      return PROJECTS.map(
        (p) =>
          `• <strong>${escapeHtml(p.name)}</strong> [${escapeHtml(p.statusLabel)}]\n  ${escapeHtml(p.tagline)}\n  Stack: ${escapeHtml(p.technologies.join(", "))}`
      ).join("\n\n");

    case "education":
      return EDUCATION_AND_CERTS.education
        .map(
          (ed) =>
            `• <strong>${escapeHtml(ed.title)}</strong>\n  ${escapeHtml(ed.institution)} · ${escapeHtml(ed.period)} (${escapeHtml(ed.status)})`
        )
        .join("\n\n");

    case "certs":
      return EDUCATION_AND_CERTS.highlights
        .map(
          (c) =>
            `• <strong>${escapeHtml(c.title)}</strong> — ${escapeHtml(c.issuer)}\n  ${escapeHtml(c.detail)}`
        )
        .join("\n\n");

    case "develcode":
      return (
        `<strong>DEVELCODE × GLAUCO GUEDES — ${escapeHtml(DEVELCODE_ALIGNMENT.heroFormula)}</strong>\n` +
        `${escapeHtml(DEVELCODE_ALIGNMENT.summary)}\n\n` +
        "Pilares de sinergia:\n" +
        DEVELCODE_ALIGNMENT.pillars
          .map((p) => `  • <strong>${escapeHtml(p.badge)}</strong>: ${escapeHtml(p.title)}`)
          .join("\n")
      );

    case "contact":
      return (
        `<strong>Canais Diretos de Contato:</strong>\n` +
        `  • E-mail:   ${escapeHtml(CANDIDATE_CONFIG.email)}\n` +
        `  • Telefone: ${escapeHtml(CANDIDATE_CONFIG.phoneDisplay)}\n` +
        `  • LinkedIn: ${escapeHtml(CANDIDATE_CONFIG.linkedinUrl)}\n` +
        `  • GitHub:   ${escapeHtml(CANDIDATE_CONFIG.githubUrl)}\n` +
        `  • Currículo PDF: ./assets/docs/Glauco-Guedes-Curriculo.pdf`
      );

    case "status":
      return (
        "<strong>Status de Candidatura:</strong>\n" +
        "  • Localização: Catolé do Rocha – PB\n" +
        "  • Modelo: 100% disponível para trabalho remoto ou híbrido\n" +
        "  • Oportunidades: Desenvolvimento Júnior / Full Stack Júnior, Suporte Técnico & Sustentação, Infraestrutura/Cloud AWS e Automação."
      );

    default:
      return `Comando não reconhecido: <strong>${escapeHtml(rawCmd)}</strong>. Digite <strong>help</strong> para listar os comandos disponíveis.`;
  }
}

const LAB_DEMOS = {
  keyconnect: {
    title: "KeyConnect Desk · Criptografia & Rede Local (Python)",
    description:
      "Arquitetura cliente-servidor sobre sockets TCP com pareamento por código efêmero, troca de chaves X25519, derivação HKDF e cifragem autenticada ChaCha20.",
    code: `# Fluxo criptográfico de sessão — KeyConnect Desk (Python)
private_key = X25519PrivateKey.generate()
peer_public = X25519PublicKey.from_public_bytes(handshake_payload)
shared_secret = private_key.exchange(peer_public)

session_key = HKDF(
    algorithm=hashes.SHA256(),
    length=32,
    salt=pairing_code.encode("utf-8"),
    info=b"keyconnect-lan-v1"
).derive(shared_secret)

cipher = ChaCha20Poly1305(session_key)
encrypted_frame = cipher.encrypt(nonce, control_packet, associated_data)`
  },
  miniitsm: {
    title: "Mini-ITSM · Calculadora IPv4/CIDR & Diagnóstico Óptico PON/FTTH",
    description:
      "Módulo NetOps implementado em JavaScript (ES6+) para triagem técnica N1 → N2, cálculo de sub-redes IPv4 e validação de atenuação óptica (dBm).",
    code: `// Diagnóstico automatizado de sub-rede e sinal óptico FTTH (Mini-ITSM)
function analyzeSubnetAndSignal(cidr, rxDbm) {
  const [ip, prefixStr] = cidr.split("/");
  const prefix = Number(prefixStr);
  const hostBits = 32 - prefix;
  const usableHosts = prefix >= 31 ? 0 : Math.pow(2, hostBits) - 2;
  const opticalStatus =
    rxDbm >= -25 && rxDbm <= -8 ? "NORMAL (Operacional)" :
    rxDbm < -25 && rxDbm >= -28 ? "ALERTA (Atenuação elevada)" : "CRÍTICO (Fora de faixa)";
  return { usableHosts, opticalStatus };
}`
  },
  mllabs: {
    title: "Laboratórios de Machine Learning · TensorFlow, Keras & Scikit-learn",
    description:
      "4 modelos treinados e avaliados: Recomendador KNN (distância cosseno), Classificador CNN Gatos/Cães (74% precisão), Detector SMS Spam (PLN) e Regressão Linear (MAE/RMSE/R²).",
    code: `# Arquitetura CNN & Avaliação — Cat/Dog Classifier & Health Cost Regression
model = tf.keras.Sequential([
    layers.Rescaling(1./255, input_shape=(150, 150, 3)),
    layers.Conv2D(32, 3, activation="relu"),
    layers.MaxPooling2D(),
    layers.Conv2D(64, 3, activation="relu"),
    layers.MaxPooling2D(),
    layers.Flatten(),
    layers.Dense(128, activation="relu"),
    layers.Dense(1, activation="sigmoid")
])
# Resultado verificado no conjunto de teste: 74% de precisão`
  }
};

export function initCodeLab(onNotify = null) {
  const outputEl = document.getElementById("terminal-output");
  const formEl = document.getElementById("terminal-form");
  const inputEl = document.getElementById("terminal-input");
  const cmdChips = document.querySelectorAll(".term-cmd-chip");

  const history = [];
  let historyIndex = -1;

  function runTerminalCommand(cmd) {
    if (!outputEl) return;
    const trimmed = cmd.trim();
    if (!trimmed) return;

    history.push(trimmed);
    historyIndex = history.length;

    if (trimmed.toLowerCase() === "clear") {
      outputEl.innerHTML = "";
      return;
    }

    const cmdBlock = document.createElement("div");
    cmdBlock.innerHTML =
      `<div class="term-line-cmd">glauco@develcode:~$ ${escapeHtml(trimmed)}</div>` +
      `<div class="term-line-res">${executeCommand(trimmed)}</div>`;
    outputEl.appendChild(cmdBlock);
    outputEl.scrollTop = outputEl.scrollHeight;
  }

  // Mensagem inicial do terminal
  if (outputEl) {
    runTerminalCommand("help");
  }

  if (formEl && inputEl) {
    formEl.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = inputEl.value;
      inputEl.value = "";
      runTerminalCommand(val);
    });

    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (history.length > 0 && historyIndex > 0) {
          historyIndex -= 1;
          inputEl.value = history[historyIndex];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIndex < history.length - 1) {
          historyIndex += 1;
          inputEl.value = history[historyIndex];
        } else {
          historyIndex = history.length;
          inputEl.value = "";
        }
      } else if (e.key === "Tab") {
        const partial = inputEl.value.trim().toLowerCase();
        if (partial) {
          const match = COMMAND_LIST.find((c) => c.startsWith(partial));
          if (match) {
            e.preventDefault();
            inputEl.value = match;
          }
        }
      }
    });
  }

  cmdChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const cmd = chip.dataset.cmd || chip.textContent.trim();
      runTerminalCommand(cmd);
      if (inputEl) inputEl.focus();
    });
  });

  // Workbench Técnico Interativo
  const labTabs = document.querySelectorAll(".lab-tab");
  const labTitleEl = document.getElementById("lab-demo-title");
  const labDescEl = document.getElementById("lab-demo-desc");
  const labCodeEl = document.getElementById("lab-demo-code");
  const labSimArea = document.getElementById("lab-sim-area");

  function renderSimulator(demoKey) {
    if (!labSimArea) return;
    if (demoKey === "keyconnect") {
      labSimArea.innerHTML = `
        <strong style="font-size:0.84rem;color:#fff;">Simulador de Pareamento & Sessão X25519 + ChaCha20</strong>
        <div class="lab-sim-controls">
          <button type="button" id="btn-sim-handshake" class="btn-inspect" style="background:var(--dc-blue);">
            Gerar Código & Simular Handshake
          </button>
        </div>
        <div id="sim-handshake-out" class="lab-sim-output">Clique acima para gerar um código efêmero de pareamento LAN e derivar a chave HKDF.</div>
      `;
      const btn = document.getElementById("btn-sim-handshake");
      const out = document.getElementById("sim-handshake-out");
      if (btn && out) {
        btn.addEventListener("click", () => {
          const code = String(Math.floor(100000 + Math.random() * 900000));
          const hex = Array.from({ length: 16 }, () =>
            Math.floor(Math.random() * 256)
              .toString(16)
              .padStart(2, "0")
          ).join("");
          out.textContent =
            `[OK] Código LAN: ${code.slice(0, 3)}-${code.slice(3)} | ` +
            `Chave de Sessão HKDF-SHA256: 0x${hex}... | Cifra: ChaCha20-Poly1305 Ativa`;
          if (typeof onNotify === "function") {
            onNotify(`Handshake simulado com código ${code.slice(0, 3)}-${code.slice(3)}`);
          }
        });
      }
    } else if (demoKey === "miniitsm") {
      labSimArea.innerHTML = `
        <strong style="font-size:0.84rem;color:#fff;">Calculadora NetOps: Sub-rede IPv4/CIDR & Sinal Óptico PON (dBm)</strong>
        <div class="lab-sim-controls">
          <input type="text" id="sim-cidr-input" class="lab-sim-input" value="192.168.10.0/26" aria-label="Bloco CIDR IPv4" placeholder="Ex: 10.0.0.0/24">
          <input type="number" step="0.1" id="sim-dbm-input" class="lab-sim-input" value="-19.4" aria-label="Sinal Óptico RX dBm" placeholder="dBm">
          <button type="button" id="btn-sim-netops" class="btn-inspect" style="background:var(--dc-blue);">Calcular</button>
        </div>
        <div id="sim-netops-out" class="lab-sim-output"></div>
      `;
      const runNetOps = () => {
        const cidrRaw = (document.getElementById("sim-cidr-input")?.value || "192.168.10.0/26").trim();
        const dbmVal = parseFloat(document.getElementById("sim-dbm-input")?.value || "-19.4");
        const out = document.getElementById("sim-netops-out");
        if (!out) return;

        const match = cidrRaw.match(/^(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})\/(\d{1,2})$/);
        const prefix = match ? Math.min(32, Math.max(0, Number(match[2]))) : 24;
        const usable = prefix >= 31 ? 0 : Math.pow(2, 32 - prefix) - 2;
        const maskParts = [0, 0, 0, 0].map((_, idx) => {
          const bits = Math.min(8, Math.max(0, prefix - idx * 8));
          return bits === 0 ? 0 : 256 - Math.pow(2, 8 - bits);
        });

        let optLabel = "NORMAL (Faixa ideal ONU/GPON)";
        if (Number.isNaN(dbmVal)) optLabel = "Valor dBm inválido";
        else if (dbmVal > -8) optLabel = "ALERTA (Saturação óptica > -8 dBm)";
        else if (dbmVal < -28) optLabel = "CRÍTICO (Perda de sincronismo < -28 dBm)";
        else if (dbmVal < -25) optLabel = "ALERTA (Atenuação elevada entre -25 e -28 dBm)";

        out.textContent =
          `Máscara: ${maskParts.join(".")} (/${prefix}) · Hosts utilizáveis: ${usable} | ` +
          `Sinal RX (${Number.isNaN(dbmVal) ? "?" : dbmVal.toFixed(1)} dBm): ${optLabel}`;
      };
      runNetOps();
      document.getElementById("btn-sim-netops")?.addEventListener("click", runNetOps);
    } else {
      labSimArea.innerHTML = `
        <strong style="font-size:0.84rem;color:#fff;">Inspeção dos 4 Modelos de Machine Learning (freeCodeCamp · Nov/2026)</strong>
        <div class="lab-sim-controls">
          <select id="sim-ml-select" class="lab-sim-input" aria-label="Selecionar modelo de ML">
            <option value="cnn">Cat &amp; Dog Image Classifier (CNN TensorFlow)</option>
            <option value="knn">Book Recommendation Engine (KNN Scikit-learn)</option>
            <option value="sms">Neural Network SMS Spam Classifier (PLN)</option>
            <option value="reg">Health Cost Prediction (Regressão Linear)</option>
          </select>
        </div>
        <div id="sim-ml-out" class="lab-sim-output"></div>
      `;
      const mlDetails = {
        cnn: "CNN com camadas Conv2D + MaxPooling2D + Data Augmentation em TensorFlow/Keras — 74% de precisão verificada no conjunto de teste.",
        knn: "Filtragem colaborativa baseada em matriz de avaliações e distância cosseno (Scikit-learn + Pandas) para recomendação de livros.",
        sms: "Vetorização textual e rede neural em TensorFlow/Keras para classificação binária automatizada de mensagens SMS (spam vs ham).",
        reg: "Engenharia de atributos, codificação categórica e Regressão Linear (NumPy/Pandas) avaliada por MAE, RMSE e R²."
      };
      const sel = document.getElementById("sim-ml-select");
      const out = document.getElementById("sim-ml-out");
      const updateMl = () => {
        if (sel && out) out.textContent = mlDetails[sel.value] || mlDetails.cnn;
      };
      updateMl();
      sel?.addEventListener("change", updateMl);
    }
  }

  function selectLabDemo(key) {
    const demo = LAB_DEMOS[key] || LAB_DEMOS.keyconnect;
    labTabs.forEach((t) => t.classList.toggle("active", t.dataset.demo === key));
    if (labTitleEl) labTitleEl.textContent = demo.title;
    if (labDescEl) labDescEl.textContent = demo.description;
    if (labCodeEl) labCodeEl.textContent = demo.code;
    renderSimulator(key);
  }

  labTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectLabDemo(tab.dataset.demo));
  });
  selectLabDemo("keyconnect");
}
