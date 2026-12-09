# DEVELCODE × GLAUCO GUEDES
### Plataforma Profissional Interativa de Apresentação e Candidatura Personalizada

Aplicação web completa, responsiva e preparada como **Progressive Web App (PWA)**, projetada sob medida para apresentar a candidatura de **Glauco Guedes de Lima Sobrinho** à **Develcode** (`develcode.com.br`).

---

## Arquitetura & Estrutura de Pastas

```text
DEVEL-CODE-GLAUCO-PORTFOLIO/
├── index.html                        # Estrutura semântica das 10 seções + DEVEL AI + Modal
├── offline.html                      # Experiência offline resiliente (PWA)
├── manifest.webmanifest              # Manifesto PWA (ícones, cores e start_url relativo)
├── sw.js                             # Service Worker com estratégia Cache-First / Network-First
├── .nojekyll                         # Garante compatibilidade total no GitHub Pages
├── package.json                      # Scripts opcionais de preview local
├── .github/workflows/pages.yml       # Pipeline opcional de deploy automático no GitHub Pages
├── assets/
│   ├── docs/
│   │   └── Glauco-Guedes-Curriculo.pdf
│   ├── icons/
│   │   ├── develcode-mark.svg
│   │   ├── favicon.svg
│   │   ├── icon-192.png
│   │   └── icon-512.png
│   └── images/
│       └── og-cover.png
└── src/
    ├── css/
    │   ├── tokens.css                # Paleta institucional Develcode (#0052FF / #050811) e tipografia
    │   ├── layout.css                # Navbar flutuante glassmorphism, responsividade e seções
    │   └── components.css            # Hero 3D, Bento grids, timeline, cards, modal e DEVEL AI
    ├── data/
    │   └── profile-data.js           # Dados estruturados e verificáveis do candidato
    └── js/
        ├── three-scene.js            # Cena 3D WebGL (Three.js) com fallback Canvas 2D
        ├── motion-engine.js          # Scrollytelling, IntersectionObserver e progresso de leitura
        ├── devel-ai.js               # Assistente local DEVEL AI (sem chaves expostas)
        └── app.js                    # Orquestração da interface, filtros e registro do PWA
```

---

## Como Publicar no GitHub Pages (Passo a Passo Mínimo)

1. Crie um repositório no GitHub (ex.: `DEVEL-CODE-GLAUCO-PORTFOLIO`).
2. Envie **todos os arquivos de dentro da pasta `DEVEL-CODE-GLAUCO-PORTFOLIO`** para a branch `main`.
3. No GitHub, acesse **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch** → Branch `main` → Pasta `/ (root)` e clique em **Save** (ou utilize o workflow `.github/workflows/pages.yml` já incluso).
5. Em instantes, o site estará no ar com todos os caminhos relativos (`./`) e o PWA funcionando automaticamente.

> **Dica de personalização rápida:** Caso queira ajustar seus links exatos de GitHub ou LinkedIn, edite apenas as linhas `githubUrl` e `linkedinUrl` em `src/data/profile-data.js` e no rodapé de `index.html`.
