// ============================================================================
// DEVELCODE × GLAUCO GUEDES — MOTOR DE SCROLLYTELLING, GSAP, LENIS & PROGRESSO
// ============================================================================

const SECTION_LABELS = {
  inicio: "01 · Início",
  develcode: "02 · Develcode",
  "quem-sou-eu": "03 · Perfil",
  entregas: "04 · Entregas",
  experiencia: "05 · Experiência",
  projetos: "06 · Projetos",
  codelab: "07 · Code Lab",
  stack: "08 · Tech Explorer",
  diferenciais: "09 · Diferenciais",
  proposta: "10 · Proposta",
  contato: "11 · Contato"
};

export async function initMotionEngine() {
  const progressBar = document.getElementById("scroll-progress-fill");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const mobileLinks = Array.from(document.querySelectorAll(".mobile-drawer a"));
  const activeSectionPill = document.getElementById("nav-active-section");
  const backToTopBtn = document.getElementById("btn-back-to-top");
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const revealItems = Array.from(document.querySelectorAll(".reveal-item"));

  // 1. IntersectionObserver para revelação suave
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );

  revealItems.forEach((el) => revealObserver.observe(el));

  // 2. Observer de seção ativa + indicador na barra flutuante
  const setActiveSection = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
    mobileLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
    if (activeSectionPill && SECTION_LABELS[id]) {
      activeSectionPill.textContent = SECTION_LABELS[id];
    }
  };

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          if (id) setActiveSection(id);
        }
      });
    },
    { rootMargin: "-32% 0px -52% 0px" }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));

  // 3. Barra de progresso de leitura + botão Voltar ao Topo
  const updateScrollUI = () => {
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
    if (progressBar) {
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", window.scrollY > 420);
    }
  };

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 4. Integração progressiva com Lenis + GSAP ScrollTrigger (quando online)
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  try {
    const [lenisMod, gsapMod, stMod] = await Promise.all([
      import("https://esm.sh/lenis@1.1.18"),
      import("https://esm.sh/gsap@3.12.5"),
      import("https://esm.sh/gsap@3.12.5/ScrollTrigger")
    ]);

    const Lenis = lenisMod.default || lenisMod.Lenis;
    const gsap = gsapMod.gsap || gsapMod.default;
    const ScrollTrigger = stMod.ScrollTrigger || stMod.default;

    if (gsap && ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.from(".hero-badge, .hero-name, .hero-role, .hero-tagline, .hero-manifesto, .hero-cta-row", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "all"
      });
    }

    if (Lenis && !document.documentElement.classList.contains("reduced-motion")) {
      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        wheelMultiplier: 0.95
      });

      function raf(time) {
        if (!document.documentElement.classList.contains("reduced-motion")) {
          lenis.raf(time);
        }
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      // Navegação suave via Lenis para âncoras internas
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
          const targetId = anchor.getAttribute("href");
          if (!targetId || targetId === "#") return;
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            lenis.scrollTo(targetEl, { offset: -74 });
            history.pushState(null, "", targetId);
          }
        });
      });
    }
  } catch (_err) {
    // Fallback automático para scroll nativo suave já configurado no CSS
  }
}
