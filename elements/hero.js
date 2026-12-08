/**
 * ============================================================================
 * Element: Hero Section + Interactive GameCode TUI Simulator
 * Controlled by: GAMECODE_CONFIG.hero
 * ============================================================================
 */
window.GameCodeElements.renderHero = function (mount, config) {
  const { escapeHtml, icons } = window.GameCodeUtils;
  const hero = config.hero;
  const sessions = hero.tui.sessions;

  const specsHtml = hero.highlights
    .map(function (item) {
      return (
        '<div class="hero__spec">' +
          '<span class="hero__spec-label">' + escapeHtml(item.label) + "</span>" +
          '<span class="hero__spec-value">' + escapeHtml(item.value) + "</span>" +
        "</div>"
      );
    })
    .join("");

  const tabsHtml = sessions
    .map(function (session, idx) {
      return (
        '<button type="button" class="tui__tab' +
        (idx === 0 ? " is-active" : "") +
        '" data-agent-index="' + idx + '" role="tab" aria-selected="' +
        (idx === 0 ? "true" : "false") + '">' +
        escapeHtml(session.label) +
        "</button>"
      );
    })
    .join("");

  const releaseBadgeHtml = hero.releaseBadge
    ? '<a class="release-pill" href="' + escapeHtml(hero.releaseBadge.href) + '">' +
        '<span class="release-pill__tag">' + escapeHtml(hero.releaseBadge.tag) + "</span>" +
        "<span>" + escapeHtml(hero.releaseBadge.text) + "</span>" +
        icons.arrowRight +
      "</a>"
    : "";

  mount.innerHTML =
    '<section class="hero" id="hero">' +
      '<div class="container hero__grid">' +
        '<div class="hero__content">' +
          releaseBadgeHtml +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(hero.eyebrow) + "</div>" +
          '<h1 class="hero__title">' +
            escapeHtml(hero.headlineTop) +
            '<span class="hero__title-accent"><span id="gc-typed-phrase">' +
              escapeHtml(hero.typedPhrases[0]) +
            '</span><span class="typed-cursor" aria-hidden="true"></span></span>' +
          "</h1>" +
          '<p class="hero__subtitle">' + escapeHtml(hero.subheadline) + "</p>" +
          '<div class="hero__actions">' +
            '<a class="btn btn--accent" href="' + escapeHtml(hero.primaryCta.href) + '">' +
              "<span>" + escapeHtml(hero.primaryCta.label) + "</span>" +
              icons.arrowRight +
            "</a>" +
            '<a class="btn btn--secondary" href="' + escapeHtml(hero.secondaryCta.href) + '">' +
              icons.github +
              "<span>" + escapeHtml(hero.secondaryCta.label) + "</span>" +
            "</a>" +
          "</div>" +
          '<div class="hero__specs">' + specsHtml + "</div>" +
        "</div>" +

        '<div class="tui" id="gc-tui-console" tabindex="0" aria-label="Interactive GameCode Terminal Preview">' +
          '<div class="tui__chrome">' +
            '<div class="tui__dots" aria-hidden="true">' +
              '<span class="tui__dot tui__dot--green"></span>' +
              '<span class="tui__dot"></span>' +
              '<span class="tui__dot"></span>' +
            "</div>" +
            '<div class="tui__title">' + escapeHtml(hero.tui.windowTitle) + "</div>" +
            '<button type="button" class="tui__tab-btn" id="gc-tui-next" title="Cycle to next agent (Tab)">' +
              '<kbd class="kbd">Tab</kbd><span>Switch Agent</span>' +
            "</button>" +
          "</div>" +
          '<div class="tui__tabs" role="tablist" aria-label="GameCode Agents">' +
            tabsHtml +
          "</div>" +
          '<div class="tui__body" id="gc-tui-body" aria-live="polite"></div>' +
          '<div class="tui__footer">' +
            "<span>" + escapeHtml(hero.tui.footerCommand) + "</span>" +
            '<span style="color:#6df0bc;">Model: Anonymized</span>' +
          "</div>" +
        "</div>" +
      "</div>" +
    "</section>";

  // Interactive TUI switching (Click or Tab key inside console)
  let currentIndex = 0;
  const bodyEl = mount.querySelector("#gc-tui-body");
  const tabBtns = Array.prototype.slice.call(mount.querySelectorAll(".tui__tab"));
  const nextBtn = mount.querySelector("#gc-tui-next");
  const consoleEl = mount.querySelector("#gc-tui-console");

  function renderSession(index, animate) {
    currentIndex = (index + sessions.length) % sessions.length;
    const s = sessions[currentIndex];
    const isReadOnly = s.mode.indexOf("READ-ONLY") !== -1;

    tabBtns.forEach(function (btn, idx) {
      const active = idx === currentIndex;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      if (active && animate && btn.scrollIntoView) {
        btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      }
    });

    const linesHtml = s.responseLines
      .map(function (line) {
        const isDiff = line.trim().indexOf("+") === 0;
        return '<li class="' + (isDiff ? "is-diff" : "") + '">' + escapeHtml(line) + "</li>";
      })
      .join("");

    bodyEl.classList.remove("is-switching");
    if (animate) {
      void bodyEl.offsetWidth;
      bodyEl.classList.add("is-switching");
    }

    bodyEl.innerHTML =
      '<div class="tui__meta">' +
        '<span class="tui__pill ' + (isReadOnly ? "tui__pill--ro" : "tui__pill--rw") + '">' +
          escapeHtml(s.mode) +
        "</span>" +
        '<span class="tui__reviewer">Peer Reviewer: ' + escapeHtml(s.reviewer) + "</span>" +
      "</div>" +
      '<div class="tui__prompt"><span class="tui__prompt-prefix">&gt;</span>' +
        escapeHtml(s.prompt) +
      "</div>" +
      '<ul class="tui__output">' + linesHtml + "</ul>" +
      '<div class="tui__handoff">' +
        '<span class="tui__handoff-tag">Hand-Off Saved → ' + escapeHtml(s.handoffFile) + "</span>" +
        '<span class="tui__question">' + escapeHtml(s.closingQuestion) + "</span>" +
      "</div>";
  }

  renderSession(0, false);

  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderSession(Number(btn.getAttribute("data-agent-index")), true);
    });
  });

  nextBtn.addEventListener("click", function () {
    renderSession(currentIndex + 1, true);
  });

  consoleEl.addEventListener("keydown", function (event) {
    if (event.key === "Tab" && !event.shiftKey) {
      event.preventDefault();
      renderSession(currentIndex + 1, true);
    }
  });

  // Subtle CodeBuddy-style typewriter headline cycle (respects reduced motion)
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const typedEl = mount.querySelector("#gc-typed-phrase");
  const phrases = hero.typedPhrases;

  if (!prefersReduced && phrases.length > 1 && typedEl) {
    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = false;

    function tick() {
      const currentPhrase = phrases[phraseIdx];
      if (!deleting) {
        if (charIdx < currentPhrase.length) {
          charIdx += 1;
          typedEl.textContent = currentPhrase.slice(0, charIdx);
          setTimeout(tick, 44);
        } else {
          deleting = true;
          setTimeout(tick, 2400);
        }
      } else {
        if (charIdx > 0) {
          charIdx -= 1;
          typedEl.textContent = currentPhrase.slice(0, charIdx);
          setTimeout(tick, 24);
        } else {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(tick, 320);
        }
      }
    }

    setTimeout(tick, 2600);
  }
};

