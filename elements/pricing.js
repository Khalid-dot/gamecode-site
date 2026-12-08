/**
 * ============================================================================
 * Element: Pricing Section with Monthly / Annual Toggle
 * Controlled by: GAMECODE_CONFIG.pricing
 * ============================================================================
 */
window.GameCodeElements.renderPricing = function (mount, config) {
  const { escapeHtml, icons } = window.GameCodeUtils;
  const data = config.pricing;

  mount.innerHTML =
    '<section class="section" id="pricing">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        '<div class="billing-toggle-wrap">' +
          '<div class="billing-toggle" role="group" aria-label="Billing interval">' +
            '<button type="button" class="billing-toggle__btn is-active" data-billing="monthly">Monthly</button>' +
            '<button type="button" class="billing-toggle__btn" data-billing="annual">' +
              "<span>Annual</span>" +
              '<span class="badge badge--emerald">' + escapeHtml(data.annualDiscountLabel) + "</span>" +
            "</button>" +
          "</div>" +
        "</div>" +
        '<div class="pricing-grid" id="gc-pricing-grid"></div>' +
      "</div>" +
    "</section>";

  const gridEl = mount.querySelector("#gc-pricing-grid");
  const toggleBtns = Array.prototype.slice.call(mount.querySelectorAll(".billing-toggle__btn"));

  function drawPlans(interval) {
    gridEl.innerHTML = data.plans
      .map(function (plan) {
        const priceVal = interval === "annual" ? plan.annualPrice : plan.monthlyPrice;
        const formattedPrice = priceVal === 0 ? "Free" : "$" + priceVal;
        const btnClass = plan.featured ? "btn--accent" : "btn--secondary";
        const extAttrs = plan.external ? ' target="_blank" rel="noopener noreferrer"' : "";

        const featuresHtml = plan.features
          .map(function (f) {
            return "<li>" + icons.check + "<span>" + escapeHtml(f) + "</span></li>";
          })
          .join("");

        return (
          '<article class="pricing-card' + (plan.featured ? " pricing-card--featured" : "") + '">' +
            '<div class="pricing-card__head">' +
              '<h3 class="pricing-card__name">' + escapeHtml(plan.name) + "</h3>" +
              (plan.badge ? '<span class="badge badge--emerald">' + escapeHtml(plan.badge) + "</span>" : "") +
            "</div>" +
            '<p class="pricing-card__tagline">' + escapeHtml(plan.tagline) + "</p>" +
            '<div class="pricing-card__price">' +
              '<span class="pricing-card__amount">' + escapeHtml(formattedPrice) + "</span>" +
              '<span class="pricing-card__suffix">' + escapeHtml(plan.priceSuffix) + "</span>" +
            "</div>" +
            '<ul class="check-list">' + featuresHtml + "</ul>" +
            '<div class="pricing-card__cta">' +
              '<a class="btn ' + btnClass + ' btn--full" href="' + escapeHtml(plan.ctaHref) + '"' + extAttrs + ">" +
                "<span>" + escapeHtml(plan.ctaLabel) + "</span>" +
                (plan.external ? icons.external : icons.arrowRight) +
              "</a>" +
            "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  drawPlans("monthly");

  toggleBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const interval = btn.getAttribute("data-billing");
      toggleBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      drawPlans(interval);
    });
  });
};

