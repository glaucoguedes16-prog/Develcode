// ============================================================================
// DEVELCODE × GLAUCO GUEDES — LABORATÓRIO INTERATIVO DE TECNOLOGIAS (TECH EXPLORER)
// Explora competências por área, conexões reais com projetos e experiências,
// sem inventar porcentagens ou níveis fictícios de domínio.
// ============================================================================

import { TECH_STACK } from "../data/profile-data.js";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function badgeClass(level) {
  if (level === "Experiência Prática") return "badge-pratica";
  if (level === "Projetos Aplicados") return "badge-aplicado";
  return "badge-estudo";
}

export function initTechExplorer() {
  const filtersEl = document.getElementById("stack-filters");
  const gridEl = document.getElementById("stack-grid");
  const nodesEl = document.getElementById("explorer-nodes");
  const detailEl = document.getElementById("explorer-detail");

  let activeCategory = "Todas";
  let selectedTechName = "Python";

  function renderDetail(tech) {
    if (!detailEl || !tech) return;
    const projectsHtml =
      tech.connectedProjects && tech.connectedProjects.length > 0
        ? tech.connectedProjects.map((p) => `<span class="tech-chip-dark">${escapeHtml(p)}</span>`).join("")
        : `<span style="font-size:0.8rem;color:var(--text-on-dark-subtle);">Aplicada em estudos estruturados, certificações e laboratórios técnicos</span>`;

    const expHtml =
      tech.connectedExperiences && tech.connectedExperiences.length > 0
        ? tech.connectedExperiences.map((e) => `<span class="tech-chip-dark">${escapeHtml(e)}</span>`).join("")
        : `<span style="font-size:0.8rem;color:var(--text-on-dark-subtle);">Base em formação contínua e prática autoral</span>`;

    detailEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px;">
        <strong style="font-family:var(--font-display);font-size:1.15rem;color:#fff;">
          ${escapeHtml(tech.name)}
        </strong>
        <span class="stack-badge ${badgeClass(tech.level)}">${escapeHtml(tech.level)}</span>
      </div>
      <p style="font-size:0.87rem;color:var(--text-on-dark-muted);margin-bottom:12px;">
        ${escapeHtml(tech.context)}
      </p>
      <div style="margin-bottom:10px;">
        <span style="display:block;font-family:var(--font-mono);font-size:0.68rem;color:#93c5fd;margin-bottom:5px;">
          ÁREAS RELACIONADAS
        </span>
        <div class="tag-row">
          ${tech.categories.map((c) => `<span class="tech-chip-dark">${escapeHtml(c)}</span>`).join("")}
        </div>
      </div>
      <div style="margin-bottom:10px;">
        <span style="display:block;font-family:var(--font-mono);font-size:0.68rem;color:#93c5fd;margin-bottom:5px;">
          CONEXÃO COM PROJETOS
        </span>
        <div class="tag-row">${projectsHtml}</div>
      </div>
      <div>
        <span style="display:block;font-family:var(--font-mono);font-size:0.68rem;color:#93c5fd;margin-bottom:5px;">
          VIVÊNCIA PROFISSIONAL
        </span>
        <div class="tag-row">${expHtml}</div>
      </div>
    `;
  }

  function renderAll() {
    const list =
      activeCategory === "Todas"
        ? TECH_STACK
        : TECH_STACK.filter((item) => item.categories.includes(activeCategory));

    if (!list.some((t) => t.name === selectedTechName) && list.length > 0) {
      selectedTechName = list[0].name;
    }

    const activeTech = list.find((t) => t.name === selectedTechName) || list[0];

    if (nodesEl) {
      nodesEl.innerHTML = list
        .map(
          (tech) => `
          <button
            type="button"
            class="explorer-node-pill ${tech.name === activeTech?.name ? "selected" : ""}"
            data-tech-name="${escapeHtml(tech.name)}"
          >
            ${escapeHtml(tech.name)}
          </button>`
        )
        .join("");

      nodesEl.querySelectorAll(".explorer-node-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedTechName = btn.dataset.techName;
          renderAll();
        });
      });
    }

    if (gridEl) {
      gridEl.innerHTML = list
        .map(
          (tech) => `
          <article
            class="stack-card ${tech.name === activeTech?.name ? "selected" : ""}"
            data-tech-name="${escapeHtml(tech.name)}"
            tabindex="0"
            role="button"
            aria-label="Inspecionar conexões de ${escapeHtml(tech.name)}"
          >
            <div class="stack-card-top">
              <span class="stack-name">${escapeHtml(tech.name)}</span>
              <span class="stack-badge ${badgeClass(tech.level)}">${escapeHtml(tech.level)}</span>
            </div>
            <p class="stack-context">${escapeHtml(tech.context)}</p>
          </article>`
        )
        .join("");

      gridEl.querySelectorAll(".stack-card").forEach((card) => {
        const selectCard = () => {
          selectedTechName = card.dataset.techName;
          renderAll();
        };
        card.addEventListener("click", selectCard);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            selectCard();
          }
        });
      });
    }

    renderDetail(activeTech);
  }

  if (filtersEl) {
    filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        filtersEl.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.category || "Todas";
        renderAll();
      });
    });
  }

  renderAll();
}
