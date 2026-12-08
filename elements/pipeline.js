/**
 * ============================================================================
 * Element: Deterministic Execution Pipeline
 * Controlled by: GAMECODE_CONFIG.pipeline
 * ============================================================================
 */
window.GameCodeElements.renderPipeline = function (mount, config) {
  const { escapeHtml } = window.GameCodeUtils;
  const data = config.pipeline;

  const stepsHtml = data.steps
    .map(function (step) {
      return (
        '<article class="pipeline-step reveal">' +
          '<div class="pipeline-step__head">' +
            '<span class="pipeline-step__num">' + escapeHtml(step.number) + "</span>" +
            '<span class="badge">' + escapeHtml(step.tag) + "</span>" +
          "</div>" +
          '<h3 class="pipeline-step__title">' + escapeHtml(step.title) + "</h3>" +
          '<p class="pipeline-step__summary">' + escapeHtml(step.summary) + "</p>" +
        "</article>"
      );
    })
    .join("");

  const blueprintHtml = data.visual
    ? '<div class="blueprint-strip reveal">' +
        '<img src="' + escapeHtml(data.visual.image) + '" alt="' + escapeHtml(data.visual.alt) + '" loading="lazy" />' +
        '<div class="blueprint-strip__label">' + escapeHtml(data.visual.label) + "</div>" +
      "</div>"
    : "";

  mount.innerHTML =
    '<section class="section section--alt" id="pipeline">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        blueprintHtml +
        '<div class="pipeline-track">' + stepsHtml + "</div>" +
      "</div>" +
    "</section>";
};

