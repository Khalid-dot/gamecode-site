/**
 * ============================================================================
 * Element: Multi-Agent System Roster (Filterable Specialist Cards)
 * Controlled by: GAMECODE_CONFIG.agentsSection
 * ============================================================================
 */
window.GameCodeElements.renderAgents = function (mount, config) {
  const { escapeHtml } = window.GameCodeUtils;
  const data = config.agentsSection;

  const filtersHtml = data.filters
    .map(function (f, idx) {
      return (
        '<button type="button" class="filter-pill' +
        (idx === 0 ? " is-active" : "") +
        '" data-filter="' + escapeHtml(f.id) + '">' +
        escapeHtml(f.label) +
        "</button>"
      );
    })
    .join("");

  mount.innerHTML =
    '<section class="section" id="agents">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        '<div class="filter-bar" role="tablist" aria-label="Filter agents by discipline">' +
          filtersHtml +
        "</div>" +
        '<div class="agents-grid" id="gc-agents-grid"></div>' +
      "</div>" +
    "</section>";

  const gridEl = mount.querySelector("#gc-agents-grid");
  const filterBtns = Array.prototype.slice.call(mount.querySelectorAll(".filter-pill"));

  function drawCards(category) {
    const visible = data.agents.filter(function (agent) {
      return category === "all" || agent.category === category;
    });

    gridEl.innerHTML = visible
      .map(function (agent) {
        const permClass = agent.writable ? "badge--emerald" : "badge--readonly";
        const capsHtml = agent.capabilities
          .map(function (c) {
            return "<li><span>" + escapeHtml(c) + "</span></li>";
          })
          .join("");

        return (
          '<article class="agent-card">' +
            '<div class="agent-card__top">' +
              '<span class="agent-card__code">' + escapeHtml(agent.code) + "</span>" +
              '<span class="badge ' + permClass + '">' + escapeHtml(agent.permission) + "</span>" +
            "</div>" +
            '<h3 class="agent-card__name">' + escapeHtml(agent.name) + "</h3>" +
            '<div class="agent-card__role">' + escapeHtml(agent.role) + "</div>" +
            '<p class="agent-card__desc">' + escapeHtml(agent.description) + "</p>" +
            '<ul class="agent-card__caps">' + capsHtml + "</ul>" +
            '<div class="agent-card__footer">' +
              "<span>" + escapeHtml(agent.stack) + "</span>" +
              '<span class="agent-card__reviewer">' + escapeHtml(agent.reviewer) + "</span>" +
            "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  drawCards("all");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      drawCards(filter);
    });
  });
};

