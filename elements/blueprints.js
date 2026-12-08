/**
 * ============================================================================
 * Element: Prompt-to-System Blueprint Playground (Jabali-inspired for C++/C#)
 * Controlled by: GAMECODE_CONFIG.blueprints
 * ============================================================================
 */
window.GameCodeElements.renderBlueprints = function (mount, config) {
  const { escapeHtml, icons } = window.GameCodeUtils;
  const data = config.blueprints;
  if (!data) return;

  const engineBtns = data.engines
    .map(function (eng, idx) {
      return (
        '<button type="button" class="pg-engine-btn' +
        (idx === 0 ? " is-active" : "") +
        '" data-engine="' + escapeHtml(eng.id) + '">' +
        escapeHtml(eng.label) +
        "</button>"
      );
    })
    .join("");

  const presetsHtml = data.presets
    .map(function (preset, idx) {
      return (
        '<button type="button" class="pg-preset' +
        (idx === 0 ? " is-active" : "") +
        '" data-preset-id="' + escapeHtml(preset.id) + '">' +
          '<span class="pg-preset__genre">' + escapeHtml(preset.genre) + "</span>" +
          '<span class="pg-preset__title">' + escapeHtml(preset.title) + "</span>" +
        "</button>"
      );
    })
    .join("");

  mount.innerHTML =
    '<section class="section" id="blueprints">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +

        '<div class="playground reveal">' +
          '<div class="pg-toolbar">' +
            '<div class="pg-engine-group" role="group" aria-label="Target game engine">' +
              engineBtns +
            "</div>" +
            '<span class="badge badge--emerald">Scope Fence: C++ &amp; C# Only · Guardrails Active</span>' +
          "</div>" +

          '<form class="pg-prompt-bar" id="gc-pg-form">' +
            '<input type="text" id="gc-pg-input" class="pg-input" placeholder="' + escapeHtml(data.placeholder) + '" value="' + escapeHtml(data.presets[0].prompt) + '" aria-label="Describe a game system to plan" />' +
            '<button type="submit" class="btn btn--accent">' +
              "<span>" + escapeHtml(data.runButtonLabel) + "</span>" +
              icons.arrowRight +
            "</button>" +
          "</form>" +

          '<div class="pg-presets" aria-label="Genre blueprints">' + presetsHtml + "</div>" +

          '<div class="pg-output" id="gc-pg-output" aria-live="polite"></div>' +
        "</div>" +
      "</div>" +
    "</section>";

  let activeEngineId = data.engines[0].id;
  let activePreset = data.presets[0];

  const inputEl = mount.querySelector("#gc-pg-input");
  const formEl = mount.querySelector("#gc-pg-form");
  const outputEl = mount.querySelector("#gc-pg-output");
  const engineToggleBtns = Array.prototype.slice.call(mount.querySelectorAll(".pg-engine-btn"));
  const presetBtns = Array.prototype.slice.call(mount.querySelectorAll(".pg-preset"));

  function detectGuardrailRefusal(promptText) {
    const lower = promptText.toLowerCase();
    if (/^\/models\b|^\/model\b|^@agent/.test(lower.trim())) {
      return {
        reason: "MODEL SELECTION LOCK",
        message:
          "Slash commands (/models) and @-mention routing are disabled in GameCode. Press Tab inside the client to switch specialists.",
      };
    }
    if (/(weather|president|recipe|stock price|capital of|joke)/.test(lower)) {
      return {
        reason: "OFF-TOPIC SCOPE REFUSAL",
        message:
          "GameCode is strictly scoped to Unity (C#) and Unreal Engine (C++) game engineering tasks and refuses general off-topic requests.",
      };
    }
    if (/\b(python|javascript|typescript|react|html|css|ruby|php|rust)\b/.test(lower)) {
      return {
        reason: "LANGUAGE FENCE (C++ / C# ONLY)",
        message:
          "Unsupported language requested. GameCode enforces a strict C++ (Unreal) and C# (Unity) code fence to prevent off-engine drift.",
      };
    }
    return null;
  }

  function renderPlan(promptText) {
    const cleanPrompt = (promptText || "").trim() || activePreset.prompt;
    const engine =
      data.engines.find(function (e) {
        return e.id === activeEngineId;
      }) || data.engines[0];

    const refusal = detectGuardrailRefusal(cleanPrompt);
    if (refusal) {
      outputEl.innerHTML =
        '<div class="pg-refusal">' +
          '<div class="pg-refusal__head">' +
            '<span class="badge badge--readonly">' + escapeHtml(refusal.reason) + "</span>" +
            '<span style="font-family:var(--font-mono);font-size:12px;color:var(--gc-muted);">Host Policy Intercepted</span>' +
          "</div>" +
          '<p class="pg-refusal__msg">' + escapeHtml(refusal.message) + "</p>" +
          '<p class="pg-refusal__next">Next step: Describe a Unity (C#) or Unreal (C++) gameplay system, or pick one of the genre blueprints above.</p>' +
        "</div>";
      return;
    }

    const isCustom = cleanPrompt !== activePreset.prompt;
    const files =
      activeEngineId === "unity"
        ? isCustom
          ? [
              "Assets/Scripts/Gameplay/CustomSystemController.cs",
              "Assets/Scripts/Gameplay/CustomSystemConfigSO.cs",
              "Assets/Tests/EditMode/CustomSystemTests.cs",
            ]
          : activePreset.unityFiles
        : isCustom
        ? [
            "Source/Game/Gameplay/CustomSystemComponent.h",
            "Source/Game/Gameplay/CustomSystemComponent.cpp",
            "Source/Game/Tests/CustomSystemSpec.cpp",
          ]
        : activePreset.unrealFiles;

    const routeChain = [
      "Plan (Read-Only)",
      "Agent1 · Architecture",
      engine.agent,
      "Agent4 · Quality",
      "Agent5 · Documentation",
    ];

    const chainHtml = routeChain
      .map(function (step, idx) {
        return (
          '<span class="pg-chain-node">' + escapeHtml(step) + "</span>" +
          (idx < routeChain.length - 1 ? '<span class="pg-chain-arrow" aria-hidden="true">→</span>' : "")
        );
      })
      .join("");

    const filesHtml = files
      .map(function (f) {
        return '<li><span class="pg-file-plus">+</span><code>' + escapeHtml(f) + "</code></li>";
      })
      .join("");

    const reviewText = isCustom
      ? "Validated by " + engine.reviewer + ": memory-safe patterns, C++/C# fence verified, and atomic diff approval queued."
      : activePreset.reviewNote;

    outputEl.innerHTML =
      '<div class="pg-result-grid">' +
        '<div class="pg-result-col">' +
          '<div class="pg-result-label">Multi-Agent Routing Chain</div>' +
          '<div class="pg-chain">' + chainHtml + "</div>" +
          '<div class="pg-result-label" style="margin-top:16px;">Peer Reviewer &amp; Guardrail Status</div>' +
          '<p class="pg-review-note">' +
            '<strong style="color:var(--gc-accent-bright);">PASS · ' + escapeHtml(engine.reviewer) + ":</strong> " +
            escapeHtml(reviewText) +
          "</p>" +
        "</div>" +
        '<div class="pg-result-col">' +
          '<div class="pg-result-label">Planned Workspace Outputs (Human Diff Approved)</div>' +
          '<ul class="pg-file-list">' + filesHtml + "</ul>" +
          '<div class="pg-handoff-bar">' +
            '<span>AES-GCM Hand-Off: <code>.gamecode/handoff.enc</code></span>' +
            "<span>Project MCP: Read-Only</span>" +
          "</div>" +
        "</div>" +
      "</div>";
  }

  renderPlan(activePreset.prompt);

  engineToggleBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeEngineId = btn.getAttribute("data-engine");
      engineToggleBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      renderPlan(inputEl.value);
    });
  });

  presetBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const id = btn.getAttribute("data-preset-id");
      const found = data.presets.find(function (p) {
        return p.id === id;
      });
      if (!found) return;
      activePreset = found;
      inputEl.value = found.prompt;
      presetBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      renderPlan(found.prompt);
    });
  });

  formEl.addEventListener("submit", function (event) {
    event.preventDefault();
    renderPlan(inputEl.value);
  });
};

