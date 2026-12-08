/**
 * ============================================================================
 * Element: Frequently Asked Questions Accordion
 * Controlled by: GAMECODE_CONFIG.faq
 * ============================================================================
 */
window.GameCodeElements.renderFaq = function (mount, config) {
  const { escapeHtml } = window.GameCodeUtils;
  const data = config.faq;

  const itemsHtml = data.items
    .map(function (item, idx) {
      const isOpen = idx === 0;
      return (
        '<article class="faq-item' + (isOpen ? " is-open" : "") + '">' +
          '<button type="button" class="faq-item__trigger" aria-expanded="' +
            (isOpen ? "true" : "false") +
            '" aria-controls="faq-panel-' + idx + '">' +
            "<span>" + escapeHtml(item.question) + "</span>" +
            '<span class="faq-item__icon" aria-hidden="true">+</span>' +
          "</button>" +
          '<div class="faq-item__panel" id="faq-panel-' + idx + '">' +
            '<div class="faq-item__content">' +
              '<p class="faq-item__answer">' + escapeHtml(item.answer) + "</p>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    })
    .join("");

  mount.innerHTML =
    '<section class="section" id="faq">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        '<div class="faq-list">' + itemsHtml + "</div>" +
      "</div>" +
    "</section>";

  mount.querySelectorAll(".faq-item__trigger").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = btn.closest(".faq-item");
      const willOpen = !item.classList.contains("is-open");

      mount.querySelectorAll(".faq-item").forEach(function (other) {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".faq-item__trigger");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
};

