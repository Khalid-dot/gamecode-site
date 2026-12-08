/**
 * ============================================================================
 * Element: Final Call-To-Action Banner
 * Controlled by: GAMECODE_CONFIG.cta
 * ============================================================================
 */
window.GameCodeElements.renderCta = function (mount, config) {
  const { escapeHtml, icons } = window.GameCodeUtils;
  const cta = config.cta;

  mount.innerHTML =
    '<section class="section" id="get-started" style="padding-top:24px;">' +
      '<div class="container">' +
        '<div class="cta-band reveal">' +
          '<h2 class="cta-band__title">' + escapeHtml(cta.title) + "</h2>" +
          '<p class="cta-band__sub">' + escapeHtml(cta.subtitle) + "</p>" +
          '<div class="cta-band__actions">' +
            '<a class="btn btn--accent" href="' + escapeHtml(cta.primaryHref) + '" target="_blank" rel="noopener noreferrer">' +
              icons.github +
              "<span>" + escapeHtml(cta.primaryLabel) + "</span>" +
              icons.external +
            "</a>" +
            '<button type="button" class="btn btn--ghost-light" id="gc-cta-spec-btn">' +
              icons.doc +
              "<span>" + escapeHtml(cta.secondaryLabel) + "</span>" +
            "</button>" +
          "</div>" +
        "</div>" +
      "</div>" +
    "</section>";

  const specBtn = mount.querySelector("#gc-cta-spec-btn");
  if (specBtn) {
    specBtn.addEventListener("click", function () {
      if (typeof window.GameCodeOpenSpecModal === "function") {
        window.GameCodeOpenSpecModal();
      }
    });
  }
};

