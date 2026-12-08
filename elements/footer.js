/**
 * ============================================================================
 * Element: Site Footer
 * Controlled by: GAMECODE_CONFIG.footer & GAMECODE_CONFIG.brand
 * ============================================================================
 */
window.GameCodeElements.renderFooter = function (mount, config) {
  const { escapeHtml, icons } = window.GameCodeUtils;
  const brand = config.brand;
  const footer = config.footer;

  const colsHtml = footer.columns
    .map(function (col) {
      const linksHtml = col.links
        .map(function (link) {
          const ext = link.external ? ' target="_blank" rel="noopener noreferrer"' : "";
          return (
            '<li><a href="' + escapeHtml(link.href) + '"' + ext + ">" +
            escapeHtml(link.label) +
            "</a></li>"
          );
        })
        .join("");

      return (
        "<div>" +
          '<h4 class="footer-col__title">' + escapeHtml(col.title) + "</h4>" +
          '<ul class="footer-col__list">' + linksHtml + "</ul>" +
        "</div>"
      );
    })
    .join("");

  mount.innerHTML =
    '<footer class="site-footer">' +
      '<div class="container">' +
        '<div class="footer-grid">' +
          "<div>" +
            '<a class="brand-mark" href="#hero">' +
              '<span class="brand-mark__icon">' + icons.brandMark + "</span>" +
              "<span>" + escapeHtml(brand.name) + "</span>" +
            "</a>" +
            '<p class="footer-quote">' + escapeHtml(footer.statement) + "</p>" +
            '<a class="badge badge--emerald" href="' + escapeHtml(brand.githubUrl) + '" target="_blank" rel="noopener noreferrer">' +
              icons.github +
              "<span>Khalid-dot/Prompt_Engineer_Assessment</span>" +
            "</a>" +
          "</div>" +
          colsHtml +
        "</div>" +
        '<div class="footer-bottom">' +
          "<span>" + escapeHtml(brand.copyright) + "</span>" +
          "<span>" + escapeHtml(footer.credits) + "</span>" +
        "</div>" +
      "</div>" +
    "</footer>";
};

