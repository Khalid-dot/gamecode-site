/**
 * ============================================================================
 * Element: Sticky Navigation Bar (Taskbar) + Mobile Drawer
 * Controlled by: GAMECODE_CONFIG.brand & GAMECODE_CONFIG.navigation
 * ============================================================================
 */
window.GameCodeElements.renderNavbar = function (mount, config) {
  const { escapeHtml, icons } = window.GameCodeUtils;
  const nav = config.navigation;
  const brand = config.brand;

  const desktopLinks = nav.links
    .map(function (item) {
      return (
        '<li><a class="navbar__link" href="' +
        escapeHtml(item.href) +
        '">' +
        escapeHtml(item.label) +
        "</a></li>"
      );
    })
    .join("");

  const mobileLinks = nav.links
    .map(function (item) {
      return (
        '<li><a href="' +
        escapeHtml(item.href) +
        '" class="mobile-nav-link">' +
        escapeHtml(item.label) +
        "</a></li>"
      );
    })
    .join("");

  mount.innerHTML =
    '<header class="navbar" id="top-navbar">' +
      '<div class="container navbar__inner">' +
        '<div style="display:flex;align-items:center;gap:12px;flex-shrink:0;">' +
          '<a class="brand-mark" href="#hero" aria-label="' + escapeHtml(brand.name) + ' home">' +
            '<span class="brand-mark__icon">' + icons.brandMark + "</span>" +
            "<span>" + escapeHtml(brand.name) + "</span>" +
          "</a>" +
          (brand.parentName
            ? '<a class="brand-parent-pill" href="' + escapeHtml(brand.parentUrl) + '" title="Parent company: ' + escapeHtml(brand.parentName) + '">by ' + escapeHtml(brand.parentName) + "</a>"
            : "") +
        "</div>" +
        '<nav aria-label="Primary navigation">' +
          '<ul class="navbar__links">' + desktopLinks + "</ul>" +
        "</nav>" +
        '<div class="navbar__actions">' +
          '<a class="btn btn--secondary btn--sm" href="' + escapeHtml(nav.secondaryAction.href) + '"' +
            (nav.secondaryAction.external ? ' target="_blank" rel="noopener noreferrer"' : "") +
          ">" +
            icons.github +
            "<span>" + escapeHtml(nav.secondaryAction.label) + "</span>" +
          "</a>" +
          '<a class="btn btn--primary btn--sm" href="' + escapeHtml(nav.primaryAction.href) + '">' +
            "<span>" + escapeHtml(nav.primaryAction.label) + "</span>" +
            icons.arrowRight +
          "</a>" +
          '<button class="navbar__toggle" type="button" id="mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Toggle navigation menu">' +
            icons.menu +
          "</button>" +
        "</div>" +
      "</div>" +
    "</header>" +
    '<div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">' +
      '<ul class="mobile-drawer__list">' + mobileLinks + "</ul>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
        '<a class="btn btn--secondary btn--sm" href="' + escapeHtml(nav.secondaryAction.href) + '" target="_blank" rel="noopener noreferrer">' +
          icons.github + "<span>" + escapeHtml(nav.secondaryAction.label) + "</span>" +
        "</a>" +
        '<a class="btn btn--primary btn--sm mobile-nav-link" href="' + escapeHtml(nav.primaryAction.href) + '">' +
          escapeHtml(nav.primaryAction.label) +
        "</a>" +
      "</div>" +
    "</div>";

  const toggleBtn = mount.querySelector("#mobile-menu-toggle");
  const drawer = mount.querySelector("#mobile-drawer");
  const headerEl = mount.querySelector("#top-navbar");

  function setDrawer(open) {
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    toggleBtn.setAttribute("aria-expanded", String(open));
  }

  toggleBtn.addEventListener("click", function () {
    setDrawer(!drawer.classList.contains("is-open"));
  });

  drawer.querySelectorAll(".mobile-nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      setDrawer(false);
    });
  });

  window.addEventListener(
    "scroll",
    function () {
      headerEl.classList.toggle("is-scrolled", window.scrollY > 12);
    },
    { passive: true }
  );
};

