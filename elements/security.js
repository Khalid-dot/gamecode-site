/**
 * ============================================================================
 * Element: Engineering Metrics & Security Guardrails
 * Controlled by: GAMECODE_CONFIG.security
 * ============================================================================
 */
window.GameCodeElements.renderSecurity = function (mount, config) {
  const { escapeHtml } = window.GameCodeUtils;
  const data = config.security;

  const metricsHtml = data.metrics
    .map(function (m) {
      return (
        '<div class="metric-card reveal">' +
          '<div class="metric-card__value">' + escapeHtml(m.value) + "</div>" +
          '<div class="metric-card__label">' + escapeHtml(m.label) + "</div>" +
          '<div class="metric-card__detail">' + escapeHtml(m.detail) + "</div>" +
        "</div>"
      );
    })
    .join("");

  const pillarsHtml = data.pillars
    .map(function (p) {
      return (
        '<article class="pillar-card reveal">' +
          '<span class="badge badge--emerald">' + escapeHtml(p.badge) + "</span>" +
          '<h3 class="pillar-card__title">' + escapeHtml(p.title) + "</h3>" +
          '<p class="pillar-card__desc">' + escapeHtml(p.description) + "</p>" +
        "</article>"
      );
    })
    .join("");

  mount.innerHTML =
    '<section class="section section--alt" id="security">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        '<div class="metrics-strip">' + metricsHtml + "</div>" +
        '<div class="pillars-grid">' + pillarsHtml + "</div>" +
      "</div>" +
    "</section>";
};

