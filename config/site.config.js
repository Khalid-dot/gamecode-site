/**
 * ============================================================================
 * GameCode — MASTER ELEMENT CONTROL FILE (Single Source of Truth)
 * ============================================================================
 * Edit this single file to update ANY content, link, agent, pricing plan,
 * comparison score, FAQ, project detail, or core theme color across the
 * entire GameCode single-page website.
 *
 * Each UI section in `/elements/` reads directly from `window.GAMECODE_CONFIG`.
 * ============================================================================
 */

window.GAMECODE_CONFIG = {
  /* --------------------------------------------------------------------------
   * 1. BRAND & GLOBAL SETTINGS
   * ------------------------------------------------------------------------ */
  brand: {
    name: "GameCode",
    shortMark: "GC",
    parentName: "Infotainment Academy",
    parentUrl: "https://infotainment-academy-site.vercel.app",
    tagline: "Game Development Team as a Platform",
    description:
      "A locked-down multi-agent C++ and C# engineering platform for Unity and Unreal Engine studios—combining specialized planning, architecture, engine, QA, and documentation agents with human diff approval.",
    githubUrl: "https://github.com/Khalid-dot/Prompt_Engineer_Assessment",
    githubCloneUrl: "https://github.com/Khalid-dot/Prompt_Engineer_Assessment.git",
    specFilePath: "docs/GameCode-Project-Specification.md",
    specFileLabel: "GameCode-Project-Specification.md",
    contactEmail: "support@infotainmentacademy.live",
    copyright: "© 2026 GameCode — A product by Infotainment Academy.",
  },

  /* --------------------------------------------------------------------------
   * 2. THEME OVERRIDES (Dark-Slate Game-Engine Developer Workbench Palette)
   * Deliberately distinct from Infotainment Academy's warm sunlit studio UI.
   * ------------------------------------------------------------------------ */
  theme: {
    accent: "#10b981",         // Precision terminal emerald
    accentBright: "#34d399",   // Highlight mint-emerald
    accentDark: "#059669",     // Solid hover emerald
    ink: "#eaf1f8",            // High-contrast cool white text
    muted: "#94a3b8",          // Crisp slate secondary copy
    surface: "#121923",        // Elevated workbench panel
    canvas: "#0b0f14",         // Deep carbon-slate background
    line: "#212d3d",           // Crisp steel 1px borders
    terminalBg: "#080b0f",     // Deeper recessed TUI console
  },

  /* --------------------------------------------------------------------------
   * 3. STICKY NAVIGATION BAR (TASKBAR)
   * ------------------------------------------------------------------------ */
  navigation: {
    links: [
      { label: "Playground", href: "#blueprints" },
      { label: "Ways to Build", href: "#ways-to-build" },
      { label: "Agents", href: "#agents" },
      { label: "Pipeline", href: "#pipeline" },
      { label: "Compare", href: "#compare" },
      { label: "Security", href: "#security" },
      { label: "Pricing", href: "#pricing" },
      { label: "Project & Docs", href: "#project" },
    ],
    secondaryAction: {
      label: "GitHub",
      href: "https://github.com/Khalid-dot/Prompt_Engineer_Assessment",
      external: true,
    },
    primaryAction: {
      label: "Get GameCode",
      href: "#pricing",
    },
  },

  /* --------------------------------------------------------------------------
   * 4. HERO SECTION & INTERACTIVE TUI SIMULATOR
   * ------------------------------------------------------------------------ */
  hero: {
    releaseBadge: {
      tag: "NEW",
      text: "GameCode v1.0 Desktop & CLI — Native Windows .exe & macOS .pkg",
      href: "#project",
    },
    eyebrow: "Game Development as a Service · Multi-Agent C++ & C# Platform",
    headlineTop: "Stop stitching tools.",
    typedPhrases: [
      "Ship with a multi-agent studio.",
      "Own your Unity & Unreal codebase.",
      "Plan, build, review, and ship.",
    ],
    subheadline:
      "GameCode turns a single workspace into a disciplined game engineering team—7 primary specialists and 5 dedicated peer reviewers working strictly in C++ and C# with encrypted on-demand prompts, seamless .md hand-offs, and human approval on every write.",
    primaryCta: {
      label: "View Pricing & Plans",
      href: "#pricing",
    },
    secondaryCta: {
      label: "Inspect GitHub & Spec",
      href: "#project",
    },
    highlights: [
      { label: "Engines", value: "Unity (C#) · Unreal (C++)" },
      { label: "Switching", value: "Tab-Only Agent Lock" },
      { label: "Prompt Vault", value: "AES-256-GCM On-Demand" },
      { label: "Installers", value: "Windows .exe & macOS .pkg" },
    ],
    tui: {
      windowTitle: "GameCode v1.0 — ~/Projects/VanguardRPG",
      hint: "Click an agent or press Tab inside the console to cycle specialists",
      footerCommand: "Tab: Switch Agent  ·  Enter: Submit Task  ·  Ctrl+C: Exit",
      sessions: [
        {
          agentId: "plan",
          label: "Plan",
          mode: "READ-ONLY",
          reviewer: "None (Built-in)",
          prompt: "Break down an inventory and crafting subsystem for our Unity RPG.",
          responseLines: [
            "Milestone breakdown queued (read-only analysis):",
            "1. Core ScriptableObject item registry & stackable slot contract",
            "2. Deterministic crafting recipe validator (zero-alloc lookups)",
            "3. Save/load serialization boundary & unit test checklist",
          ],
          handoffFile: ".gamecode/handoff.enc (AES-GCM · v12)",
          closingQuestion: "Would you like me to hand this plan off to Agent1 · Architecture?",
        },
        {
          agentId: "agent1",
          label: "Agent1 · Architecture",
          mode: "READ-ONLY",
          reviewer: "Architecture Reviewer ✓",
          prompt: "Continue from hand-off and define module boundaries & data flow.",
          responseLines: [
            "Loaded encrypted hand-off from Plan (v12).",
            "• Layer 1: Pure C# Domain Model (InventoryContainer, RecipeGraph)",
            "• Layer 2: Unity Adapter (ScriptableObject catalog + event channels)",
            "• Reviewer check passed: zero circular assembly references.",
          ],
          handoffFile: ".gamecode/handoff.enc (AES-GCM · v13)",
          closingQuestion: "Ready to switch to Agent2 · Unity to implement the C# core?",
        },
        {
          agentId: "agent2",
          label: "Agent2 · Unity",
          mode: "WRITABLE · DIFF APPROVED",
          reviewer: "Unity Reviewer ✓",
          prompt: "Implement InventoryContainer.cs using .NET C# best practices.",
          responseLines: [
            "Loaded .NET Foundation csharp-expert guidance + hand-off v13.",
            "+ Assets/Scripts/Inventory/InventoryContainer.cs (118 lines)",
            "+ Assets/Scripts/Inventory/RecipeValidator.cs (74 lines)",
            "Unity Reviewer verified: no per-frame GC allocations in Update().",
          ],
          handoffFile: ".gamecode/handoff.enc (AES-GCM · v14)",
          closingQuestion: "Approve file diff, or press Tab to run Agent4 · Quality tests?",
        },
        {
          agentId: "agent3",
          label: "Agent3 · Unreal",
          mode: "WRITABLE · DIFF APPROVED",
          reviewer: "Unreal Reviewer ✓",
          prompt: "Port the combat stamina component to Unreal C++ UActorComponent.",
          responseLines: [
            "Scoped strictly to C++ headers & source inside Source/Vanguard/.",
            "+ Source/Vanguard/Combat/StaminaComponent.h (UCLASS, Replicated)",
            "+ Source/Vanguard/Combat/StaminaComponent.cpp (Tick disabled by default)",
            "Unreal Reviewer verified: UPROPERTY guards & replication callbacks valid.",
          ],
          handoffFile: ".gamecode/handoff.enc (AES-GCM · v15)",
          closingQuestion: "Should I hand off to Agent4 · Quality for replication edge-case checks?",
        },
        {
          agentId: "agent4",
          label: "Agent4 · Quality",
          mode: "WRITABLE · DIFF APPROVED",
          reviewer: "Quality Reviewer ✓",
          prompt: "Audit stack overflow edge cases and generate NUnit test coverage.",
          responseLines: [
            "Read-only Project MCP scanned 14 C# files in Assets/Scripts/Inventory.",
            "+ Assets/Tests/EditMode/InventoryContainerTests.cs (11 test cases)",
            "Flagged & fixed boundary bug: split-stack with qty == 0 now throws guard.",
            "Quality Reviewer verified: deterministic assertions, zero flaky timing.",
          ],
          handoffFile: ".gamecode/handoff.enc (AES-GCM · v16)",
          closingQuestion: "Switch to Agent5 · Documentation to update Architecture.md?",
        },
        {
          agentId: "agent5",
          label: "Agent5 · Documentation",
          mode: "WRITABLE · DIFF APPROVED",
          reviewer: "Documentation Reviewer ✓",
          prompt: "Write a clean technical design hand-off document for the team.",
          responseLines: [
            "Synthesized hand-off history v12 → v16 into human-readable Markdown.",
            "+ Docs/Inventory-System-Spec.md (approved diff, atomic write)",
            "Documentation Reviewer verified: class contracts match current source.",
          ],
          handoffFile: ".gamecode/handoff.enc (AES-GCM · v17)",
          closingQuestion: "Documentation saved. What system would you like to tackle next?",
        },
        {
          agentId: "build",
          label: "Build",
          mode: "WRITABLE · CORE",
          reviewer: "Built-in Guardrails ✓",
          prompt: "Write demo.md summarizing the Unity project workspace layout.",
          responseLines: [
            "Project MCP inventory complete (no arbitrary shell invoked).",
            "+ demo.md queued for human review & atomic write approval.",
            "Language & scope guardrail check: PASS (Unity/C# workspace).",
          ],
          handoffFile: ".gamecode/handoff.enc (AES-GCM · v18)",
          closingQuestion: "Approve writing demo.md, or press Tab to switch specialists?",
        },
      ],
    },
  },

  /* --------------------------------------------------------------------------
   * 4B. INTERACTIVE PROMPT-TO-SYSTEM PLAYGROUND (JABALI-INSPIRED FOR C++/C#)
   * ------------------------------------------------------------------------ */
  blueprints: {
    eyebrow: "Prompt-to-System Playground",
    title: "Describe a game mechanic. Preview the multi-agent build plan.",
    subtitle:
      "Pick Unity (C#) or Unreal Engine (C++), choose a genre blueprint or type your own gameplay brief—and inspect how GameCode routes it through specialists, peer reviewers, and guardrails.",
    placeholder: "e.g., Build a melee combo & stamina system with parry windows in Unreal C++...",
    runButtonLabel: "Generate Build Plan",
    engines: [
      { id: "unity", label: "Unity · C#", agent: "Agent2 · Unity", reviewer: "Unity Reviewer" },
      { id: "unreal", label: "Unreal Engine · C++", agent: "Agent3 · Unreal", reviewer: "Unreal Reviewer" },
    ],
    presets: [
      {
        id: "action-rpg",
        genre: "Action RPG",
        title: "Melee Combo & Stamina",
        prompt: "Build a responsive melee combo state machine with stamina drain, regen delay, and parry windows.",
        unityFiles: [
          "Assets/Scripts/Combat/ComboStateMachine.cs",
          "Assets/Scripts/Combat/StaminaController.cs",
          "Assets/Tests/EditMode/ComboWindowTests.cs",
        ],
        unrealFiles: [
          "Source/Game/Combat/ComboStateComponent.h",
          "Source/Game/Combat/ComboStateComponent.cpp",
          "Source/Game/Combat/StaminaAttributeSet.h",
        ],
        reviewNote: "Zero per-frame allocations; input buffering decoupled from animation notify events.",
      },
      {
        id: "tactical-fps",
        genre: "Tactical FPS",
        title: "Weapon Ballistics & Recoil",
        prompt: "Implement modular projectile ballistics, recoil curve sampling, and reload state cancellation.",
        unityFiles: [
          "Assets/Scripts/Weapons/WeaponController.cs",
          "Assets/Scripts/Weapons/RecoilProfileSO.cs",
          "Assets/Tests/EditMode/BallisticsTests.cs",
        ],
        unrealFiles: [
          "Source/Game/Weapons/TacticalWeaponActor.h",
          "Source/Game/Weapons/TacticalWeaponActor.cpp",
          "Source/Game/Weapons/RecoilCurveComponent.h",
        ],
        reviewNote: "Server-authoritative fire validation & deterministic spread seeds verified.",
      },
      {
        id: "inventory",
        genre: "RPG Systems",
        title: "Inventory & Crafting Grid",
        prompt: "Create a stackable inventory container with zero-alloc recipe matching and atomic save slots.",
        unityFiles: [
          "Assets/Scripts/Inventory/InventoryContainer.cs",
          "Assets/Scripts/Inventory/RecipeMatcher.cs",
          "Assets/Tests/EditMode/InventoryStackTests.cs",
        ],
        unrealFiles: [
          "Source/Game/Inventory/InventorySubsystem.h",
          "Source/Game/Inventory/InventorySubsystem.cpp",
          "Source/Game/Inventory/CraftingRecipeAsset.h",
        ],
        reviewNote: "Split-stack edge cases (qty <= 0, full slots) guarded with unit assertions.",
      },
      {
        id: "dungeon-ai",
        genre: "Dungeon Crawler",
        title: "Squad Patrol & Aggro AI",
        prompt: "Design a tactical enemy squad patrol, line-of-sight perception, and flanking state controller.",
        unityFiles: [
          "Assets/Scripts/AI/SquadPerception.cs",
          "Assets/Scripts/AI/FlankBehaviorController.cs",
          "Assets/Tests/EditMode/PerceptionRangeTests.cs",
        ],
        unrealFiles: [
          "Source/Game/AI/SquadAIController.h",
          "Source/Game/AI/SquadAIController.cpp",
          "Source/Game/AI/BTTask_FlankTarget.cpp",
        ],
        reviewNote: "Throttled perception ticks to protect 60+ FPS CPU budgets under 20+ agents.",
      },
      {
        id: "save-system",
        genre: "Core Architecture",
        title: "Versioned Save / Load",
        prompt: "Architect a versioned save-game serializer with checksum validation and schema migration hooks.",
        unityFiles: [
          "Assets/Scripts/Persistence/SaveSlotManager.cs",
          "Assets/Scripts/Persistence/SaveSchemaMigrator.cs",
          "Assets/Tests/EditMode/SaveMigrationTests.cs",
        ],
        unrealFiles: [
          "Source/Game/Save/VersionedSaveGame.h",
          "Source/Game/Save/SaveSlotSubsystem.cpp",
          "Source/Game/Save/SaveMigrationRegistry.h",
        ],
        reviewNote: "Atomic temp-file swap prevents corrupted saves on mid-write crash.",
      },
      {
        id: "hud-events",
        genre: "UI / Telemetry",
        title: "Event-Driven Combat HUD",
        prompt: "Build a decoupled HUD data-binding bridge for health, stamina, cooldowns, and damage indicators.",
        unityFiles: [
          "Assets/Scripts/UI/CombatHudPresenter.cs",
          "Assets/Scripts/Events/CombatStatChannelSO.cs",
          "Assets/Tests/EditMode/HudBindingTests.cs",
        ],
        unrealFiles: [
          "Source/Game/UI/CombatHudViewModel.h",
          "Source/Game/UI/CombatHudViewModel.cpp",
          "Source/Game/UI/CombatWidgetBase.h",
        ],
        reviewNote: "Strict push-on-change events eliminate per-frame UI polling overhead.",
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 5. WAYS TO BUILD (TWO-TRACK WORKBENCH + VISUAL BANNER)
   * ------------------------------------------------------------------------ */
  approaches: {
    eyebrow: "Agents + Engineers",
    title: "Multi-agent speed. Human engineering certainty.",
    subtitle:
      "Designed for real game production—where frame budgets, clean C++/C# architecture, and strict code ownership matter more than flashy one-shot prompts.",
    visual: {
      image: "assets/engine-workbench.jpg",
      alt: "Game programmer dual-monitor workbench running 3D level viewport alongside C++ and C# code",
      tag: "Local Engine Workbench",
      caption: "Runs side-by-side with Unity Editor and Unreal Engine—review every C# and C++ diff before a single file writes to disk.",
    },
    tracks: [
      {
        badge: "Solo & Indie Developers",
        name: "GameCode Desktop & CLI Studio",
        description:
          "Install natively on Windows (.exe) or macOS (.pkg) and point GameCode straight at your Unity or Unreal repository. Cycle specialists with Tab, review every file diff before it lands on disk, and preserve full architectural context across sessions.",
        bullets: [
          "Native Windows NSIS installer & clean uninstaller",
          "7 primary agents + 5 read-only peer reviewers",
          "Offline deterministic --demo mode for evaluation",
          "Zero cloud lock-in—your game source stays local",
        ],
        ctaLabel: "Start 48-Hour Trial",
        ctaHref: "#pricing",
        variant: "primary",
      },
      {
        badge: "Production Studios & Teams",
        name: "GameCode Studio Pipeline",
        description:
          "Deploy a standardized, locked-down multi-agent workflow across your entire gameplay, engine, and QA team. Enforce workspace API keys, seal custom studio coding guidelines into AES-256-GCM vaults, and plug in custom Project MCP adapters.",
        bullets: [
          "Workspace-scoped Console API key gating",
          "Custom sealed prompt vaults via seal_prompts.py",
          "Enforced C++ / C# boundaries & read-only planners",
          "Dedicated onboarding, custom skills & studio SLA",
        ],
        ctaLabel: "View Studio Licensing",
        ctaHref: "#pricing",
        variant: "secondary",
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 6. MULTI-AGENT SYSTEM ROSTER
   * ------------------------------------------------------------------------ */
  agentsSection: {
    eyebrow: "Game Development Team as a Platform",
    title: "Seven specialized agents. Five peer reviewers. One keybind.",
    subtitle:
      "Every discipline in a game engineering pipeline gets its own sealed role prompt, permission boundary, and internal reviewer—eliminating generic prompt drift.",
    filters: [
      { id: "all", label: "All Specialists (7)" },
      { id: "planning", label: "Planning & Architecture" },
      { id: "engineering", label: "Unity & Unreal Code" },
      { id: "verification", label: "QA & Documentation" },
    ],
    agents: [
      {
        id: "plan",
        code: "CORE · 01",
        name: "Plan",
        role: "Milestone Planning & Task Decomposition",
        category: "planning",
        permission: "Read-Only",
        writable: false,
        stack: "Design · Milestones",
        reviewer: "Built-in Plan Policy",
        description:
          "Turns high-level gameplay specs into sequenced engineering tasks, risk checklists, and sprint milestones—strictly prevented from editing files or invoking builds.",
        capabilities: [
          "Scoping gameplay mechanics & edge cases",
          "Sequencing dependencies across C#/C++ modules",
          "Hands off structured plans via .md envelopes",
        ],
      },
      {
        id: "agent1",
        code: "AGENT 1",
        name: "Agent1 · Architecture",
        role: "Systems Architecture & Engine Research",
        category: "planning",
        permission: "Read-Only",
        writable: false,
        stack: "Systems · Patterns",
        reviewer: "Architecture Reviewer",
        description:
          "Designs clean decoupled subsystems, memory-safe data layouts, replication topology, and module boundaries before a single line of engine code is written.",
        capabilities: [
          "ECS, ScriptableObject & UObject hierarchy design",
          "Peer-reviewed by dedicated Architecture Reviewer",
          "Zero write access guarantees clean design phase",
        ],
      },
      {
        id: "agent2",
        code: "AGENT 2",
        name: "Agent2 · Unity",
        role: "Unity Engine & C# Gameplay Engineering",
        category: "engineering",
        permission: "Writable · Diff Approved",
        writable: true,
        stack: "Unity · C#",
        reviewer: "Unity Reviewer",
        description:
          "Builds production Unity C# gameplay scripts, editor tooling, and allocation-conscious runtime systems guided by the bundled .NET Foundation csharp-expert skill.",
        capabilities: [
          "Modern C# patterns with .NET Foundation skill",
          "GC-safe Update loops & serialization hygiene",
          "Reviewed by Unity Reviewer before diff approval",
        ],
      },
      {
        id: "agent3",
        code: "AGENT 3",
        name: "Agent3 · Unreal",
        role: "Unreal Engine & C++ Systems Engineering",
        category: "engineering",
        permission: "Writable · Diff Approved",
        writable: true,
        stack: "Unreal · C++",
        reviewer: "Unreal Reviewer",
        description:
          "Authors clean Unreal C++ Actors, Components, Subsystems, and headers with proper UCLASS/UPROPERTY reflection macros and replication awareness.",
        capabilities: [
          "Header/source discipline & Unreal reflection macros",
          "Performance-first C++ gameplay & subsystem code",
          "Audited by Unreal Reviewer prior to commit",
        ],
      },
      {
        id: "agent4",
        code: "AGENT 4",
        name: "Agent4 · Quality",
        role: "QA Automation, Auditing & Bug Hardening",
        category: "verification",
        permission: "Writable · Diff Approved",
        writable: true,
        stack: "Tests · QA",
        reviewer: "Quality Reviewer",
        description:
          "Inspects workspace files through the read-only Project MCP, uncovers gameplay edge cases, and writes deterministic test suites to lock down regressions.",
        capabilities: [
          "Boundary, state-machine & null-safety audits",
          "EditMode/PlayMode & C++ test harness authoring",
          "Double-checked by dedicated Quality Reviewer",
        ],
      },
      {
        id: "agent5",
        code: "AGENT 5",
        name: "Agent5 · Documentation",
        role: "Technical Design Docs & Team Hand-Offs",
        category: "verification",
        permission: "Writable · Diff Approved",
        writable: true,
        stack: "Markdown · Specs",
        reviewer: "Documentation Reviewer",
        description:
          "Synthesizes architectural decisions, code contracts, and multi-agent hand-off trails into clear Markdown documentation your entire studio can maintain.",
        capabilities: [
          "Generates approved .md architecture & API guides",
          "Optional external free-router reviewer support",
          "Keeps docs synced with real workspace files",
        ],
      },
      {
        id: "build",
        code: "CORE · 02",
        name: "Build",
        role: "Core Workspace Implementation",
        category: "engineering",
        permission: "Writable · Diff Approved",
        writable: true,
        stack: "C++ · C# · MD",
        reviewer: "Built-in File Policy",
        description:
          "Always available out of the box alongside Plan—handles direct C++/C# implementation and approved Markdown outputs under GameCode's full file and scope policy.",
        capabilities: [
          "Available immediately prior to workspace activation",
          "Atomic file writes with human diff approval",
          "Strict C++/C# language & workspace path fencing",
        ],
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 7. EXECUTION PIPELINE & HAND-OFF FLOW
   * ------------------------------------------------------------------------ */
  pipeline: {
    eyebrow: "Deterministic Execution Lifecycle",
    title: "Built like an engine pipeline, not a chat thread.",
    subtitle:
      "Every single task follows a verifiable host boundary—from license and scope validation through peer review to encrypted context hand-off.",
    visual: {
      image: "assets/architecture-blueprint.jpg",
      alt: "Technical wireframe game terrain mesh and green architectural vector grid",
      label: "Client → License & Scope Gate → Active Role → Inference → MCP / Reviewer → Diff Approval → AES-GCM Hand-Off",
    },
    steps: [
      {
        number: "01",
        title: "License & Scope Gate",
        summary:
          "Before any inference runs, the host validates your active license window, checks workspace credentials, and blocks prompt injection, slash commands, or off-topic queries.",
        tag: "Host Policy",
      },
      {
        number: "02",
        title: "Tab-Switch Active Role",
        summary:
          "Press Tab to rotate to the exact specialist needed. Only that single role's sealed prompt is decrypted from AES-256-GCM into memory for the current turn.",
        tag: "On-Demand Vault",
      },
      {
        number: "03",
        title: "Project MCP Inspection",
        summary:
          "Agents inspect workspace inventories, bounded source reads, and Git tracked files through a read-only JSON-RPC Project MCP—never arbitrary shell execution.",
        tag: "Safe Context",
      },
      {
        number: "04",
        title: "Dedicated Peer Review",
        summary:
          "Custom specialists consult their paired read-only reviewer to critique architecture, memory usage, C++/C# hygiene, and spec alignment before finalizing.",
        tag: "Dual-Agent QA",
      },
      {
        number: "05",
        title: "Human Diff & Hand-Off",
        summary:
          "Every file change requires human approval and writes atomically. Recent context is sealed into a versioned AES-GCM .md hand-off envelope ready for the next specialist.",
        tag: "Zero-Loss State",
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 8. HONEST CAPABILITY COMPARISON MATRIX (GAMECODE VS CLAUDE ONLY)
   * Realistic, transparent scoring giving Claude full credit where it excels.
   * ------------------------------------------------------------------------ */
  comparison: {
    eyebrow: "Honest Comparison · GameCode vs Claude",
    title: "GameCode vs Claude — built for different jobs.",
    subtitle:
      "Claude is an exceptional general-purpose coding and reasoning model. GameCode intentionally trades broad generality for locked-down C++/C# game-studio guardrails, prompt encryption, and multi-agent role separation.",
    columns: [
      { key: "gamecode", label: "GameCode", highlight: true },
      { key: "claude", label: "Claude", highlight: false },
    ],
    rows: [
      {
        capability: "Best Suited For",
        note: "Core design philosophy",
        isText: true,
        gamecode: "Locked-Down C++ / C# Game Studios",
        claude: "General Coding, Research & Prototyping",
      },
      {
        capability: "Multi-Language & General Coding Breadth",
        note: "GameCode intentionally blocks non-C++/C# code; Claude handles virtually every stack",
        gamecode: 2,
        claude: 5,
      },
      {
        capability: "Frontier Reasoning & Open-Ended Exploration",
        note: "Claude shines at broad ideation, debugging unfamiliar stacks & open chat",
        gamecode: 4,
        claude: 5,
      },
      {
        capability: "Unity C# & Unreal C++ Code Quality",
        note: "Both produce strong engine code; GameCode adds bundled .NET C# skill & peer review",
        gamecode: 5,
        claude: 4,
      },
      {
        capability: "Conversational Flexibility & Ad-Hoc Tasks",
        note: "GameCode refuses off-topic tasks by design; Claude adapts freely to any prompt",
        gamecode: 2,
        claude: 5,
      },
      {
        capability: "Structured Multi-Agent Team (7 + 5 Reviewers)",
        note: "Built-in role isolation across Plan, Architecture, Unity, Unreal, QA & Docs",
        gamecode: 5,
        claude: 3,
      },
      {
        capability: "Read-Only Planning & Strict Write Fences",
        note: "Host-enforced Plan/Architecture read-only rules & atomic human diff approval",
        gamecode: 5,
        claude: 3,
      },
      {
        capability: "Encrypted On-Demand Prompt Vault",
        note: "AES-256-GCM sealed role assets decrypted in memory only for the active turn",
        gamecode: 5,
        claude: 1,
      },
      {
        capability: "Cross-Agent .md Context Hand-Off",
        note: "Versioned AES-GCM Markdown hand-offs across switches & restarts out of the box",
        gamecode: 5,
        claude: 3,
      },
      {
        capability: "Model Anonymization & Tab-Only Lock",
        note: "No /models clutter or @-mentions; consistent studio UX across seats",
        gamecode: 5,
        claude: 1,
      },
      {
        capability: "Read-Only Project MCP (Zero Shell Risk)",
        note: "Bounded project reads & Git inspection without exposing arbitrary shell execution",
        gamecode: 5,
        claude: 3,
      },
    ],
    verdict: {
      claudeTitle: "When Claude is the better choice",
      claudeText:
        "Choose Claude when you need a versatile frontier coding partner across Python, TypeScript, backend APIs, architecture brainstorming, or flexible open-ended engineering outside C++ and C#.",
      gamecodeTitle: "When GameCode is the better choice",
      gamecodeText:
        "Choose GameCode when you run a Unity or Unreal team that requires strict C++/C# scope fences, role-isolated specialists with peer reviewers, encrypted prompt IP protection, and packaged .exe/.pkg deployment.",
    },
    footnote: "Honest engineering comparison scored 1 to 5 based on default out-of-the-box product capabilities.",
  },

  /* --------------------------------------------------------------------------
   * 9. ARCHITECTURAL IMPACT & SECURITY GUARDRAILS
   * ------------------------------------------------------------------------ */
  security: {
    eyebrow: "Security, Guardrails & Ownership",
    title: "Protected by design from prompt vault to file write.",
    subtitle:
      "Every requirement from the GameCode engineering architecture is enforced outside the model in deterministic host code.",
    metrics: [
      { value: "12", label: "Sealed Role Prompts", detail: "7 primary agents + 5 read-only reviewers" },
      { value: "AES-256", label: "GCM Prompt Vault", detail: "96-bit random nonces + agent-bound AAD" },
      { value: "C++ / C#", label: "Strict Code Fence", detail: "Rejects off-topic & unsupported languages" },
      { value: "48 hrs", label: "Evaluation License", detail: "Full local walkthrough & clean uninstaller" },
    ],
    pillars: [
      {
        title: "Encrypted On-Demand Prompt Vault",
        description:
          "System prompts never sit in plain-text .md files or opencode.json. Each role is sealed in its own .enc asset, decrypted into memory solely for active inference, and cleared on agent switch.",
        badge: "AES-256-GCM",
      },
      {
        title: "Prompt Injection & Scope Hardening",
        description:
          "Local host filters reject prompt injection attempts, off-topic queries, and code outside C++ and C#. Models return bounded JSON objects validated before touching the workspace.",
        badge: "Host Guardrail",
      },
      {
        title: "Read-Only Project MCP",
        description:
          "Agents browse project inventories, bounded file slices, and Git tracked files through a local JSON-RPC MCP server—eliminating arbitrary shell execution risk.",
        badge: "Zero Shell Risk",
      },
      {
        title: "Model Anonymity & Tab-Only Switching",
        description:
          "Upstream model names, provider strings, /models pickers, and @-mentions are completely locked out. Teams focus on specialist roles using the single Tab keybind.",
        badge: "Locked TUI",
      },
      {
        title: "Workspace API Key Gating",
        description:
          "Setup prompts for an OpenCode Console workspace credential without terminal echo. Without verified credentials, only built-in Build and Plan remain visible.",
        badge: "Credential Gate",
      },
      {
        title: "Time-Based Licensing & Clean Uninstall",
        description:
          "A local encrypted license tracks evaluation validity across launches, halting commands on expiry. Native uninstallers wipe binaries and local state for clean reinstalls.",
        badge: "Lifecycle Control",
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 10. PRICING SECTION
   * ------------------------------------------------------------------------ */
  pricing: {
    eyebrow: "Transparent Licensing",
    title: "Simple pricing built for indie devs and game studios.",
    subtitle:
      "Start with a full 48-hour local evaluation—no subscription traps. Upgrade when your team is ready to standardize Unity & Unreal production.",
    annualDiscountLabel: "Save 20%",
    plans: [
      {
        id: "evaluation",
        name: "Evaluation",
        tagline: "Test the full multi-agent pipeline locally.",
        monthlyPrice: 0,
        annualPrice: 0,
        priceSuffix: "48-hour license",
        ctaLabel: "Download from GitHub",
        ctaHref: "https://github.com/Khalid-dot/Prompt_Engineer_Assessment",
        external: true,
        featured: false,
        features: [
          "Windows .exe installer & macOS .pkg bundle",
          "Built-in Build & Plan agents out of the box",
          "Unlock Agent1–Agent5 with workspace key",
          "Offline deterministic --demo walkthrough",
          "AES-256-GCM prompt vault & .md hand-offs",
          "Clean native uninstaller included",
        ],
      },
      {
        id: "indie",
        name: "Indie Studio",
        tagline: "Everything solo devs & small teams need to ship.",
        monthlyPrice: 49,
        annualPrice: 39,
        priceSuffix: "/ month",
        badge: "Most Popular",
        ctaLabel: "Choose Indie Studio",
        ctaHref: "#get-started",
        external: false,
        featured: true,
        features: [
          "Unlimited Unity (C#) & Unreal (C++) projects",
          "All 7 primary specialists + 5 peer reviewers",
          "Bundled .NET Foundation csharp-expert skill",
          "Read-only Project MCP & Git file inspection",
          "Persistent encrypted .md hand-off history",
          "Priority engine & catalog updates",
        ],
      },
      {
        id: "studio",
        name: "Production Studio",
        tagline: "Locked-down multi-agent workflows across seats.",
        monthlyPrice: 149,
        annualPrice: 119,
        priceSuffix: "/ seat / mo",
        ctaLabel: "Contact Studio Engineering",
        ctaHref: "#get-started",
        external: false,
        featured: false,
        features: [
          "Everything in Indie Studio across unlimited repos",
          "Dedicated workspace API key & license governance",
          "Custom sealed studio prompts (seal_prompts.py)",
          "Custom engine & Perforce/Git MCP integrations",
          "Dedicated reviewer routing & audit support",
          "Direct engineering onboarding & SLA",
        ],
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 11. PROJECT REPOSITORY & SPECIFICATION SHOWCASE
   * ------------------------------------------------------------------------ */
  projectSection: {
    eyebrow: "Source Code & Engineering Spec",
    title: "Built in the open. Documented down to the trust boundary.",
    subtitle:
      "Inspect the complete GameCode source repository, cross-built installers, test suite, and the original 13-point engineering specification directly below.",
    repoCard: {
      repoName: "Khalid-dot / Prompt_Engineer_Assessment",
      branch: "main",
      description:
        "Complete GameCode implementation: patched OpenCode v1.1.65 engine, terminal & desktop clients, AES-256-GCM sealed prompt vault, Project MCP server, unit tests, and Windows/macOS installers.",
      cloneCommand: "git clone https://github.com/Khalid-dot/Prompt_Engineer_Assessment.git",
      keyFiles: [
        { path: "gamecode/catalog.py", note: "7 primary agents + 5 dedicated reviewers" },
        { path: "gamecode/policy.py", note: "C++/C# fence, injection & write guardrails" },
        { path: "gamecode/mcp.py", note: "Read-only Project MCP JSON-RPC server" },
        { path: "packaging/seal_prompts.py", note: "AES-256-GCM prompt vault encryption" },
        { path: "packaging/installer.nsi", note: "Windows .exe NSIS installer & uninstaller" },
        { path: "GameCode-Submission/", note: "Setup.exe, macOS.pkg & GameCode-Demo.gif" },
      ],
      quickRun: [
        "python3 -m venv .venv && . .venv/bin/activate",
        "python -m pip install .",
        "python -m gamecode --demo --activate",
        "python -m gamecode --demo --workspace ./my-game",
      ],
    },
    specCard: {
      title: "GameCode — AI/Prompt Engineer Test Task",
      subtitle: "Original Project Specification Document (13 Requirements)",
      filePath: "docs/GameCode-Project-Specification.md",
      summary:
        "Defines the full engineering requirements for forking OpenCode into GameCode: branding, 5 custom agents + subagents, model anonymization, encrypted on-demand prompts, .md hand-offs, C++/C# guardrails, Tab lock, API key gating, license expiry, and native installer deliverables.",
      requirements: [
        { id: "01", title: "GameCode Branding", detail: "Full TUI wordmark, engine entry point & product naming." },
        { id: "02", title: "7 Primary + 5 Reviewers", detail: "Build, Plan, Architecture, Unity, Unreal, Quality, Documentation." },
        { id: "03", title: "Model Anonymization", detail: "Zero model/provider leakage + external OpenRouter free reviewer." },
        { id: "04", title: "Role System Prompts", detail: "12 distinct role-specific prompts for primaries & reviewers." },
        { id: "05", title: "AES-256-GCM Prompt Vault", detail: "Encrypted .enc assets loaded on demand and cleared on switch." },
        { id: "06", title: "Context & .md Hand-Offs", detail: "AES-GCM Markdown hand-offs preserving state across switches." },
        { id: "07", title: "Hardened Guardrails", detail: "Anti-injection, off-topic refusal, C++/C# only, read-only plans." },
        { id: "08", title: "Project MCP & Skills", detail: "Read-only MCP tools + MIT .NET Foundation csharp-expert skill." },
        { id: "09", title: "Model Selection Lock", detail: "No /models or @-mentions; Tab is the sole agent switch keybind." },
        { id: "10", title: "API Key Gating", detail: "Console workspace key required to unlock Agent1–Agent5." },
        { id: "11", title: "48-Hour License Expiry", detail: "Time-based evaluation lock halting commands after expiry." },
        { id: "12", title: "Native .exe & Uninstaller", detail: "Bundled Windows NSIS setup + macOS .pkg with clean removal." },
        { id: "13", title: "Full Documentation", detail: "Architecture guide, trust boundaries, source archive & demo." },
      ],
    },
  },

  /* --------------------------------------------------------------------------
   * 12. FREQUENTLY ASKED QUESTIONS
   * ------------------------------------------------------------------------ */
  faq: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions",
    subtitle: "Straightforward answers on how GameCode works inside real Unity and Unreal projects.",
    items: [
      {
        question: "How is GameCode different from general AI coding editors?",
        answer:
          "General editors mix planning, coding, and shell execution into one unconstrained chat box. GameCode models an actual game studio: separate specialists for planning, architecture, Unity C#, Unreal C++, QA, and docs—each paired with a read-only peer reviewer, strict file-write approval, and zero arbitrary shell access.",
      },
      {
        question: "Why does GameCode restrict code generation to C++ and C#?",
        answer:
          "GameCode is purpose-built for production game engines—primarily Unity (C#) and Unreal Engine (C++). Enforcing a strict language boundary prevents off-scope scripting drift and keeps every agent focused on engine-ready, memory-conscious game code.",
      },
      {
        question: "How are system prompts protected at runtime?",
        answer:
          "All 12 role prompts are sealed into individual AES-256-GCM encrypted assets using random 96-bit nonces and agent-bound associated data. No prompts live in opencode.json or plain-text .md files. Only the currently active agent's prompt is decrypted into memory during inference.",
      },
      {
        question: "Do I lose context when pressing Tab to switch between agents?",
        answer:
          "No. Every project maintains a versioned AES-GCM Markdown hand-off envelope in local application state. When you switch from Plan to Architecture to Unity or Unreal—or even restart the client—the active specialist receives the latest verified hand-off seamlessly.",
      },
      {
        question: "What happens if I install GameCode without a workspace API key?",
        answer:
          "During setup, pressing Enter skips activation. You can still inspect the interface with the default Build and Plan agents, while custom specialists (Agent1–Agent5) remain locked until a valid workspace credential is verified—or you can run the offline --demo mode with `gamecode-demo`.",
      },
      {
        question: "What happens when the 48-hour evaluation license expires?",
        answer:
          "Once the 48-hour window elapses, the license boundary blocks agent switching, inference, project tools, and file writes until renewed. Running the bundled native uninstaller cleanly removes application files and local state so a fresh install works smoothly.",
      },
    ],
  },

  /* --------------------------------------------------------------------------
   * 13. FINAL CALL TO ACTION
   * ------------------------------------------------------------------------ */
  cta: {
    title: "Choose how you want to build your next game.",
    subtitle:
      "Download the native installer from the repository or explore the multi-agent source code and architecture documentation.",
    primaryLabel: "Open GitHub Repository",
    primaryHref: "https://github.com/Khalid-dot/Prompt_Engineer_Assessment",
    secondaryLabel: "Read Project Specification",
    secondaryAction: "openSpecModal",
  },

  /* --------------------------------------------------------------------------
   * 14. FOOTER
   * ------------------------------------------------------------------------ */
  footer: {
    statement:
      "“Great games are built by disciplined teams—structured planning, clean C++/C# engineering, rigorous review, and clear ownership.”",
    columns: [
      {
        title: "Platform",
        links: [
          { label: "Ways to Build", href: "#ways-to-build" },
          { label: "Multi-Agent Roster", href: "#agents" },
          { label: "Execution Pipeline", href: "#pipeline" },
          { label: "Capability Compare", href: "#compare" },
        ],
      },
      {
        title: "Parent Company",
        links: [
          { label: "Infotainment Academy", href: "https://infotainment-academy-site.vercel.app" },
          { label: "Unreal Co-Development", href: "https://infotainment-academy-site.vercel.app#services" },
          { label: "Paid Pilot (4–6 Weeks)", href: "https://infotainment-academy-site.vercel.app#ways-to-build" },
          { label: "Contact Studio", href: "https://infotainment-academy-site.vercel.app#contact" },
        ],
      },
      {
        title: "Repository",
        links: [
          { label: "GitHub Source", href: "https://github.com/Khalid-dot/Prompt_Engineer_Assessment", external: true },
          { label: "Agent Catalog", href: "https://github.com/Khalid-dot/Prompt_Engineer_Assessment/blob/main/gamecode/catalog.py", external: true },
          { label: "README & Setup", href: "https://github.com/Khalid-dot/Prompt_Engineer_Assessment/blob/main/README.md", external: true },
          { label: "Installers & Demo", href: "https://github.com/Khalid-dot/Prompt_Engineer_Assessment/tree/main/GameCode-Submission", external: true },
        ],
      },
    ],
    credits:
      "Built on OpenCode v1.1.65 (MIT) and .NET Foundation csharp-expert skill (MIT). Inspired by studio-first software engineering.",
  },
};

