/**
 * ============================================================================
 * Element: Ways to Build (Two-Track Studio Section)
 * Controlled by: GAMECODE_CONFIG.approaches
 * ============================================================================
 */
window.GameCodeElements.renderApproaches = function (mount, config) {
  const { escapeHtml, icons } = window.GameCodeUtils;
  const data = config.approaches;

  const cardsHtml = data.tracks
    .map(function (track, idx) {
      const bulletsHtml = track.bullets
        .map(function (b) {
          return "<li>" + icons.check + "<span>" + escapeHtml(b) + "</span></li>";
        })
        .join("");

      const btnClass = track.variant === "primary" ? "btn--accent" : "btn--primary";

      return (
        '<article class="track-card reveal' + (idx === 0 ? " track-card--accent" : "") + '">' +
          '<div><span class="badge ' + (idx === 0 ? "badge--emerald" : "") + '">' +
            escapeHtml(track.badge) +
          "</span></div>" +
          '<h3 class="track-card__title">' + escapeHtml(track.name) + "</h3>" +
          '<p class="track-card__desc">' + escapeHtml(track.description) + "</p>" +
          '<ul class="check-list">' + bulletsHtml + "</ul>" +
          '<div class="track-card__footer">' +
            '<a class="btn ' + btnClass + '" href="' + escapeHtml(track.ctaHref) + '">' +
              "<span>" + escapeHtml(track.ctaLabel) + "</span>" +
              icons.arrowRight +
            "</a>" +
          "</div>" +
        "</article>"
      );
    })
    .join("");

  const visualHtml = data.visual
    ? '<figure class="workbench-banner reveal" style="margin-top:0;">' +
        '<img src="' + escapeHtml(data.visual.image) + '" alt="' + escapeHtml(data.visual.alt) + '" loading="lazy" />' +
        '<figcaption class="workbench-banner__overlay">' +
          '<span class="badge badge--emerald" style="align-self:flex-start;">' + escapeHtml(data.visual.tag) + "</span>" +
          '<p class="workbench-banner__caption">' + escapeHtml(data.visual.caption) + "</p>" +
        "</figcaption>" +
      "</figure>"
    : "";

  mount.innerHTML =
    '<section class="section section--alt" id="ways-to-build">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        visualHtml +
        '<div class="tracks-grid">' + cardsHtml + "</div>" +
      "</div>" +
    "</section>";
};

