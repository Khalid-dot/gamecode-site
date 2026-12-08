# GameCode Website

A single-page scrollable website for **GameCode — Game Development as a Service**, inspired by the clean, studio-grade structure of CodeBuddy and built with an **elemental architecture** where a single master file controls every element on the page.

## Project Links

- **GameCode GitHub Repository:** https://github.com/Khalid-dot/Prompt_Engineer_Assessment.git
- **Project Specification:** `docs/GameCode-Project-Specification.md`

---

## Elemental Folder Structure

```text
Game Code/
├── index.html                           # Semantic entry shell mounting all sections
├── config/
│   └── site.config.js                   # ⭐ SINGLE MASTER CONTROL FILE (edit everything here)
├── docs/
│   └── GameCode-Project-Specification.md # Structured 13-requirement GameCode spec
├── styles/
│   ├── tokens.css                       # Color, typography, spacing & shadow design tokens
│   ├── base.css                         # Reset, buttons, badges, modal & container primitives
│   ├── sections.css                     # Section layouts & responsive breakpoints
│   └── animations.css                   # Restrained motion (typewriter cursor, scroll reveal, TUI)
└── elements/                            # 1 dedicated file per UI element
    ├── utils.js                         # HTML escaping, SVG icons & theme token applier
    ├── navbar.js                        # Sticky taskbar + scrollspy + mobile drawer
    ├── hero.js                          # Hero + interactive Tab-switchable GameCode TUI
    ├── approaches.js                    # Two-track Ways to Build cards
    ├── agents.js                        # Filterable 7-agent + 5-reviewer roster
    ├── pipeline.js                      # 5-stage deterministic execution lifecycle
    ├── comparison.js                    # CodeBuddy-inspired capability comparison table
    ├── security.js                      # Architectural metrics & 6 guardrail pillars
    ├── pricing.js                       # Transparent plans with Monthly/Annual toggle
    ├── project.js                       # GitHub repo showcase + Spec Modal viewer
    ├── faq.js                           # Accessible FAQ accordion
    ├── cta.js                           # Final conversion banner
    ├── footer.js                        # Multi-column footer & open-source credits
    └── app.js                           # Orchestrator & IntersectionObserver boot
```

## How to Make Changes

- **Update content, pricing, agents, links, FAQs, or colors:** Edit **`config/site.config.js`** only. Every section automatically renders from `window.GAMECODE_CONFIG`.
- **Customize the markup or behavior of a specific section:** Open its single file under `elements/` (for example, `elements/pricing.js` or `elements/agents.js`).
- **Adjust styling or breakpoints:** Edit `styles/tokens.css` or `styles/sections.css`.

## Running Locally

Because the site uses zero build dependencies and avoids `file://` CORS issues, you can:

1. Double-click `index.html` directly in Finder, **or**
2. Serve locally with Python or Node:
   ```sh
   python3 -m http.server 8080
   ```
   Then open `http://localhost:8080`.

