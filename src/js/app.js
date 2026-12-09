// ============================================================================
// DEVELCODE × GLAUCO GUEDES — APLICAÇÃO PRINCIPAL (ORQUESTRAÇÃO & INTERATIVIDADE)
// ============================================================================

import {
  DEVELCODE_ALIGNMENT,
  DELIVERABLES,
  EXPERIENCES,
  PROJECTS,
  EDUCATION_AND_CERTS,
  DIFFERENTIATORS,
  PROPOSAL_ROADMAP
} from "../data/profile-data.js";

import { DevelHeroScene } from "./three-scene.js";
import { initMotionEngine } from "./motion-engine.js";
import { initCodeLab } from "./code-lab.js";
import { initTechExplorer } from "./tech-explorer.js";
import { DevelAIPresentationAssistant } from "./devel-ai.js";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatBotRichText(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\n/g, "<br>");
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const item = document.createElement("div");
  item.className = "toast-item";
  item.textContent = message;
  container.appendChild(item);
  setTimeout(() => {
    item.style.opacity = "0";
    item.style.transition = "opacity 0.25s ease";
    setTimeout(() => item.remove(), 260);
  }, 2800);
}

document.addEventListener("DOMContentLoaded", () => {
  // 0. Remover loader rapidamente sem bloquear renderização
  const bootLoader = document.getElementById("boot-loader");
  if (bootLoader) {
    requestAnimationFrame(() => {
      setTimeout(() => bootLoader.classList.add("hidden"), 180);
    });
  }

  // 1. Inicializar Cena 3D / Shader / Fallback
  const engineValEl = document.getElementById("telemetry-engine-value");
  const heroScene = new DevelHeroScene("hero-canvas-container", (engineLabel) => {
    if (engineValEl) engineValEl.textContent = engineLabel;
  });

  // 2. Controle de Acessibilidade: Reduzir Movimento
  const motionToggleBtn = document.getElementById("btn-motion-toggle");
  let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) document.documentElement.classList.add("reduced-motion");

  const updateMotionLabel = () => {
    if (!motionToggleBtn) return;
    motionToggleBtn.setAttribute("aria-pressed", String(reducedMotion));
    motionToggleBtn.innerHTML = reducedMotion
      ? `3D/Motion: <span>Reduzido</span>`
      : `3D/Motion: <span>Ativo</span>`;
  };
  updateMotionLabel();

  if (motionToggleBtn) {
    motionToggleBtn.addEventListener("click", () => {
      reducedMotion = !reducedMotion;
      document.documentElement.classList.toggle("reduced-motion", reducedMotion);
      heroScene.setReducedMotion(reducedMotion);
      updateMotionLabel();
      showToast(reducedMotion ? "Animações reduzidas ativadas" : "Animações 3D e motion ativados");
    });
  }

  // 3. Menu Mobile + Fechamento por Escape / clique externo
  const mobileBtn = document.getElementById("btn-mobile-menu");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const closeMobileDrawer = () => {
    if (!mobileDrawer || !mobileBtn) return;
    mobileDrawer.classList.remove("open");
    mobileBtn.setAttribute("aria-expanded", "false");
  };

  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileDrawer);
    });
  }

  // 4. Botão interativo SHIFT Keycap no Hero (alterna foco técnico + preset 3D)
  const shiftKeyBtn = document.getElementById("shift-keycap-btn");
  const telemetryModeEl = document.getElementById("telemetry-mode-value");
  const telemetryFocusEl = document.getElementById("telemetry-focus-value");
  const shiftModes = [
    {
      mode: "Full Stack + Infraestrutura",
      focus: "Python · JS/ES6+ · SQL · Linux · AWS"
    },
    {
      mode: "Operações & Observabilidade",
      focus: "Windows Server · AD · Grafana · Zabbix · ITIL v4"
    },
    {
      mode: "Automação & IA Aplicada",
      focus: "Apps Script · PowerShell · TensorFlow · AI Agents"
    }
  ];
  let shiftIndex = 0;
  if (shiftKeyBtn && telemetryModeEl && telemetryFocusEl) {
    shiftKeyBtn.addEventListener("click", () => {
      shiftIndex = (shiftIndex + 1) % shiftModes.length;
      telemetryModeEl.textContent = shiftModes[shiftIndex].mode;
      telemetryFocusEl.textContent = shiftModes[shiftIndex].focus;
      heroScene.setFocusPreset(shiftIndex);
      showToast(`Lente técnica alternada: ${shiftModes[shiftIndex].mode}`);
    });
  }

  // 5. Renderizar Seção 02: Pilares Develcode Interativos
  const pillarTabsEl = document.getElementById("pillar-tabs");
  const pillarPanelEl = document.getElementById("pillar-panel");

  function renderPillar(pillarId) {
    const pillar =
      DEVELCODE_ALIGNMENT.pillars.find((p) => p.id === pillarId) || DEVELCODE_ALIGNMENT.pillars[0];
    if (!pillarTabsEl || !pillarPanelEl) return;

    pillarTabsEl.innerHTML = DEVELCODE_ALIGNMENT.pillars
      .map(
        (p) => `
        <button type="button" role="tab" aria-selected="${p.id === pillar.id}" class="pillar-tab ${p.id === pillar.id ? "active" : ""}" data-pillar="${p.id}">
          ${escapeHtml(p.badge)}
        </button>`
      )
      .join("");

    pillarPanelEl.innerHTML = `
      <div class="pillar-col">
        <span class="pillar-col-label">Foco Institucional · Develcode</span>
        <h3 style="font-family:var(--font-display);font-size:1.25rem;margin-bottom:10px;color:var(--text-on-light);">
          ${escapeHtml(pillar.title)}
        </h3>
        <p style="color:var(--text-on-light-muted);font-size:0.95rem;">
          ${escapeHtml(pillar.develcodeFocus)}
        </p>
      </div>
      <div class="pillar-col highlight">
        <span class="pillar-col-label">Como Glauco Guedes se Conecta</span>
        <h3 style="font-family:var(--font-display);font-size:1.15rem;margin-bottom:10px;color:var(--dc-blue);">
          Sinergia Técnica &amp; Prática
        </h3>
        <p style="color:var(--text-on-light);font-size:0.95rem;">
          ${escapeHtml(pillar.glaucoSynergy)}
        </p>
      </div>
    `;

    pillarTabsEl.querySelectorAll(".pillar-tab").forEach((btn) => {
      btn.addEventListener("click", () => renderPillar(btn.dataset.pillar));
    });
  }
  renderPillar("shift-build");

  // 5B. Narrativa Interativa na Seção 03: Quem Sou Eu
  const journeyStagesEl = document.getElementById("journey-stages");
  const journeyDetailEl = document.getElementById("journey-stage-detail");
  const journeyMilestones = [
    {
      id: "infra",
      tag: "ETAPA 01 · BASE OPERACIONAL",
      title: "Infraestrutura, Redes & Suporte Real",
      detail:
        "Desde 2020 atuando diretamente com hardware, sistemas Windows/Linux, redes LAN/Wi-Fi, provedor de internet (Alsol + Veloz) e administração corporativa (Ação Contabilidade & Consultoria), sustentando ambientes reais com diagnóstico rápido e atendimento de 70 a 80 chamados/dia."
    },
    {
      id: "dev",
      tag: "ETAPA 02 · ENGENHARIA DE SOFTWARE",
      title: "Construção de Sistemas & Ferramentas",
      detail:
        "Evolução natural da operação para o desenvolvimento: criação de aplicações web e sistemas próprios como KeyConnect Desk (Python + criptografia X25519/ChaCha20), Mini-ITSM (ITIL v4 + NetOps) e protótipos como Ação Digital e Purple Arcade Lab."
    },
    {
      id: "cloud-ia",
      tag: "ETAPA 03 · CLOUD AWS, AUTOMAÇÃO & IA",
      title: "Escala, Nuvem & Inteligência Aplicada",
      detail:
        "Certificação AWS Certified Cloud Practitioner (válida até out/2028), graduação em Análise e Desenvolvimento de Sistemas (UniFatecie), automação diária com scripts/Apps Script e modelos práticos de Machine Learning com TensorFlow, Keras e Scikit-learn."
    },
    {
      id: "objetivo",
      tag: "ETAPA 04 · PRÓXIMO CAPÍTULO",
      title: "Contribuição na Develcode",
      detail:
        "Integrar um time de engenharia moderno onde eu possa unir minha visão prática de produção, infraestrutura e desenvolvimento para entregar software confiável, automatizar processos e evoluir continuamente junto aos especialistas da Develcode."
    }
  ];

  function renderJourneyStage(stageId) {
    if (!journeyStagesEl || !journeyDetailEl) return;
    const current = journeyMilestones.find((m) => m.id === stageId) || journeyMilestones[0];
    journeyStagesEl.innerHTML = journeyMilestones
      .map(
        (m) => `
        <button type="button" class="journey-stage-btn ${m.id === current.id ? "active" : ""}" data-stage="${m.id}">
          <span>${escapeHtml(m.tag)}</span>
          <strong>${escapeHtml(m.title)}</strong>
        </button>`
      )
      .join("");
    journeyDetailEl.textContent = current.detail;
    journeyStagesEl.querySelectorAll(".journey-stage-btn").forEach((btn) => {
      btn.addEventListener("click", () => renderJourneyStage(btn.dataset.stage));
    });
  }
  renderJourneyStage("infra");

  // 6. Renderizar Seção 04: O Que Posso Entregar
  const deliverablesGrid = document.getElementById("deliverables-grid");
  if (deliverablesGrid) {
    deliverablesGrid.innerHTML = DELIVERABLES.map(
      (item) => `
      <article class="deliverable-card reveal-item">
        <div>
          <div class="deliverable-top">
            <span class="deliverable-num">${escapeHtml(item.code)}</span>
            <span class="deliverable-area">${escapeHtml(item.area)}</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </div>
        <div class="tag-row">
          ${item.tags.map((t) => `<span class="tech-chip-light">${escapeHtml(t)}</span>`).join("")}
        </div>
      </article>`
    ).join("");
  }

  // 7. Renderizar Seção 05: Experiência Profissional
  const timelineEl = document.getElementById("experience-timeline");
  if (timelineEl) {
    timelineEl.innerHTML = EXPERIENCES.map(
      (exp) => `
      <article class="timeline-card reveal-item">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-meta">
          <span class="timeline-period">${escapeHtml(exp.period)}</span>
          <span class="timeline-location">${escapeHtml(exp.location)}</span>
        </div>
        <h3 class="timeline-role">${escapeHtml(exp.role)}</h3>
        <div class="timeline-company">${escapeHtml(exp.company)}</div>
        <p style="color:var(--text-on-dark-muted);font-size:0.95rem;">${escapeHtml(exp.summary)}</p>
        <ul class="timeline-list">
          ${exp.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
        <div class="tag-row">
          ${exp.tools.map((t) => `<span class="tech-chip-dark">${escapeHtml(t)}</span>`).join("")}
        </div>
      </article>`
    ).join("");
  }

  // 8. Renderizar Seção 06: Projetos e Construções + Modal Completo
  const projectsGrid = document.getElementById("projects-grid");
  const projectFilters = document.getElementById("project-filters");
  const projectModal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body");
  const closeModalBtn = document.getElementById("btn-close-modal");

  function openProjectModal(project) {
    if (!projectModal || !modalBody) return;
    modalBody.innerHTML = `
      <span class="project-badge" style="background:rgba(0,82,255,0.22);color:#93c5fd;">
        ${escapeHtml(project.badge)} · ${escapeHtml(project.statusLabel)}
      </span>
      <h3 style="font-family:var(--font-display);font-size:1.65rem;margin-bottom:8px;">
        ${escapeHtml(project.name)}
      </h3>
      <p style="color:#93c5fd;font-weight:600;margin-bottom:20px;">
        ${escapeHtml(project.tagline)}
      </p>
      <div style="display:flex;flex-direction:column;gap:14px;font-size:0.94rem;color:#cbd5e1;">
        <div>
          <strong style="color:#fff;display:block;margin-bottom:4px;">Descrição:</strong>
          ${escapeHtml(project.description)}
        </div>
        <div>
          <strong style="color:#fff;display:block;margin-bottom:4px;">Objetivo:</strong>
          ${escapeHtml(project.objective)}
        </div>
        <div>
          <strong style="color:#fff;display:block;margin-bottom:4px;">Problema abordado:</strong>
          ${escapeHtml(project.problem)}
        </div>
        <div>
          <strong style="color:#fff;display:block;margin-bottom:4px;">Solução desenvolvida:</strong>
          ${escapeHtml(project.solution)}
        </div>
        <div>
          <strong style="color:#fff;display:block;margin-bottom:4px;">Minha participação:</strong>
          ${escapeHtml(project.contribution)}
        </div>
        <div>
          <strong style="color:#fff;display:block;margin-bottom:8px;">Tecnologias aplicadas:</strong>
          <div class="tag-row">
            ${project.technologies.map((t) => `<span class="tech-chip-dark">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      </div>
      <div style="margin-top:26px;display:flex;flex-wrap:wrap;gap:12px;">
        <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-primary">
          Ver GitHub de Glauco ↗
        </a>
        <button type="button" id="modal-ask-ai-btn" class="btn-secondary-dark">
          Perguntar ao DEVEL AI sobre este projeto
        </button>
      </div>
    `;

    projectModal.classList.add("open");
    closeModalBtn?.focus();

    const askAiBtn = document.getElementById("modal-ask-ai-btn");
    if (askAiBtn) {
      askAiBtn.addEventListener("click", () => {
        projectModal.classList.remove("open");
        openAiAndAsk(`Fale mais sobre o projeto ${project.name}`);
      });
    }
  }

  if (closeModalBtn && projectModal) {
    closeModalBtn.addEventListener("click", () => projectModal.classList.remove("open"));
    projectModal.addEventListener("click", (e) => {
      if (e.target === projectModal) projectModal.classList.remove("open");
    });
  }

  function renderProjects(category = "todos") {
    if (!projectsGrid) return;
    const filtered = category === "todos" ? PROJECTS : PROJECTS.filter((p) => p.category === category);

    projectsGrid.innerHTML = filtered
      .map(
        (proj) => `
        <article class="project-card" data-project-id="${proj.id}" tabindex="0" role="button" aria-label="Abrir detalhes do projeto ${escapeHtml(proj.name)}">
          <div>
            <span class="project-badge">${escapeHtml(proj.badge)}</span>
            <h3>${escapeHtml(proj.name)}</h3>
            <p class="project-tagline">${escapeHtml(proj.tagline)}</p>
            <p class="project-detail-block"><strong>Objetivo:</strong> ${escapeHtml(proj.objective)}</p>
            <p class="project-detail-block"><strong>Problema:</strong> ${escapeHtml(proj.problem)}</p>
            <div class="tag-row" style="margin-top:14px;">
              ${proj.technologies.map((t) => `<span class="tech-chip-light">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
          <div class="project-actions">
            <button type="button" class="btn-inspect" data-project-id="${proj.id}">
              Inspecionar Projeto
            </button>
            <a class="project-link" href="${escapeHtml(proj.repoUrl)}" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
          </div>
        </article>`
      )
      .join("");

    projectsGrid.querySelectorAll(".project-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const found = PROJECTS.find((p) => p.id === card.dataset.projectId);
        if (found) openProjectModal(found);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const found = PROJECTS.find((p) => p.id === card.dataset.projectId);
          if (found) openProjectModal(found);
        }
      });
    });
  }

  if (projectFilters) {
    projectFilters.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        projectFilters.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderProjects(btn.dataset.filter);
      });
    });
  }
  renderProjects("todos");

  // 9. Inicializar Code Lab & Terminal Interativo
  initCodeLab(showToast);

  // 10. Inicializar Tech Explorer & Certificações
  initTechExplorer();

  const certsGrid = document.getElementById("certs-grid");
  if (certsGrid) {
    certsGrid.innerHTML = EDUCATION_AND_CERTS.highlights
      .map(
        (c) => `
        <div class="cert-item">
          <span class="cert-issuer">${escapeHtml(c.issuer)}</span>
          <strong>${escapeHtml(c.title)}</strong>
          <p>${escapeHtml(c.detail)}</p>
        </div>`
      )
      .join("");
  }

  // 11. Renderizar Seção 09: Diferenciais
  const diffGrid = document.getElementById("diff-grid");
  if (diffGrid) {
    diffGrid.innerHTML = DIFFERENTIATORS.map(
      (d) => `
      <article class="diff-card reveal-item">
        <span class="diff-num">DIFERENCIAL // ${escapeHtml(d.number)}</span>
        <h3>${escapeHtml(d.title)}</h3>
        <p>${escapeHtml(d.text)}</p>
      </article>`
    ).join("");
  }

  // 12. Renderizar Seção 10: Roadmap 30 / 60 / 90 Dias
  const roadmapGrid = document.getElementById("roadmap-grid");
  if (roadmapGrid) {
    roadmapGrid.innerHTML = PROPOSAL_ROADMAP.map(
      (r) => `
      <div class="roadmap-card">
        <span class="roadmap-phase">${escapeHtml(r.phase)}</span>
        <h4>${escapeHtml(r.title)}</h4>
        <ul>
          ${r.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
        </ul>
      </div>`
    ).join("");
  }

  // 13. Botões de Cópia Rápida & Download de Currículo no Contato
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      const label = btn.getAttribute("data-copy-label") || "Dado";
      try {
        await navigator.clipboard.writeText(value);
        const original = btn.textContent;
        btn.textContent = "Copiado ✓";
        showToast(`${label} copiado para a área de transferência: ${value}`);
        setTimeout(() => (btn.textContent = original), 2200);
      } catch (_err) {
        btn.textContent = value;
        showToast(`Copie manualmente: ${value}`);
      }
    });
  });

  const downloadCvBtn = document.getElementById("btn-download-cv");
  if (downloadCvBtn) {
    downloadCvBtn.addEventListener("click", () => {
      showToast("Iniciando download do currículo de Glauco Guedes (PDF)...");
    });
  }

  // 14. Assistente Integrado: DEVEL AI | CANDIDATURA DE GLAUCO
  const aiEngine = new DevelAIPresentationAssistant();
  const aiFab = document.getElementById("ai-fab");
  const navAiBtn = document.getElementById("btn-nav-ai");
  const heroAiBtn = document.getElementById("btn-hero-ai");
  const aiDrawer = document.getElementById("ai-drawer");
  const aiCloseBtn = document.getElementById("btn-ai-close");
  const aiClearBtn = document.getElementById("btn-ai-clear");
  const aiMessages = document.getElementById("ai-messages");
  const aiForm = document.getElementById("ai-form");
  const aiInput = document.getElementById("ai-input");

  const INITIAL_BOT_HTML = `
    Olá! Sou o <strong>DEVEL AI</strong>, assistente de apresentação da candidatura de <strong>Glauco Guedes</strong> para a <strong>Develcode</strong>.<br><br>
    Respondo exclusivamente com base nos dados verificados do currículo e projetos do candidato. Escolha uma sugestão ou digite sua pergunta.
    <span class="ai-msg-meta">Base de Conhecimento Local · Dados Verificados</span>
  `;

  function appendAiMessage(sender, htmlContent, meta = "") {
    if (!aiMessages) return;
    const div = document.createElement("div");
    div.className = `ai-msg ${sender}`;
    div.innerHTML =
      htmlContent + (meta ? `<span class="ai-msg-meta">${escapeHtml(meta)}</span>` : "");
    aiMessages.appendChild(div);
    aiMessages.scrollTop = aiMessages.scrollHeight;
  }

  async function handleUserQuestion(text) {
    if (!text.trim() || !aiMessages) return;
    appendAiMessage("user", escapeHtml(text));

    const typingEl = document.createElement("div");
    typingEl.className = "ai-typing";
    typingEl.textContent = "DEVEL AI consultando base verificada...";
    aiMessages.appendChild(typingEl);
    aiMessages.scrollTop = aiMessages.scrollHeight;

    await new Promise((r) => setTimeout(r, 220));
    const reply = await aiEngine.ask(text);
    typingEl.remove();

    appendAiMessage("bot", formatBotRichText(reply.text), reply.source);
  }

  function openAiDrawer() {
    if (!aiDrawer) return;
    aiDrawer.classList.add("open");
    if (aiInput) aiInput.focus();
  }

  function openAiAndAsk(question) {
    openAiDrawer();
    handleUserQuestion(question);
  }

  [aiFab, navAiBtn, heroAiBtn].forEach((trigger) => {
    if (trigger) trigger.addEventListener("click", openAiDrawer);
  });

  if (aiCloseBtn && aiDrawer) {
    aiCloseBtn.addEventListener("click", () => aiDrawer.classList.remove("open"));
  }

  if (aiClearBtn && aiMessages) {
    aiClearBtn.addEventListener("click", () => {
      aiEngine.clearHistory();
      aiMessages.innerHTML = `<div class="ai-msg bot">${INITIAL_BOT_HTML}</div>`;
      showToast("Histórico da conversa do DEVEL AI limpo");
    });
  }

  if (aiForm && aiInput) {
    aiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = aiInput.value;
      aiInput.value = "";
      handleUserQuestion(q);
    });
  }

  document.querySelectorAll(".ai-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      handleUserQuestion(chip.textContent);
    });
  });

  // Navegação global por teclado (Escape fecha modais/drawers)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (projectModal?.classList.contains("open")) {
        projectModal.classList.remove("open");
      }
      if (aiDrawer?.classList.contains("open")) {
        aiDrawer.classList.remove("open");
      }
      if (mobileDrawer?.classList.contains("open")) {
        closeMobileDrawer();
      }
    }
  });

  // Inicializar Scrollytelling Observer, GSAP, Lenis e Progresso
  initMotionEngine();

  // 15. Registro do Service Worker PWA (caminhos relativos para GitHub Pages)
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // Falha silenciosa em ambientes sem suporte SW
      });
    });
  }
});
