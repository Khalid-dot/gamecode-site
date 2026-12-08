/**
 * ============================================================================
 * GameCode — Application Orchestrator
 * Boots the single-page scrollable website from GAMECODE_CONFIG and mounts
 * every elemental section in order.
 * ============================================================================
 */
(function () {
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    els.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initScrollSpy() {
    const navLinks = Array.prototype.slice.call(
      document.querySelectorAll(".navbar__link[href^='#']")
    );
    const sectionPairs = navLinks
      .map(function (link) {
        const id = link.getAttribute("href").slice(1);
        const section = document.getElementById(id);
        return section ? { link: link, section: section } : null;
      })
      .filter(Boolean);

    if (!sectionPairs.length) return;

    function onScroll() {
      const scrollPos = window.scrollY + 130;
      let activePair = null;

      sectionPairs.forEach(function (pair) {
        if (pair.section.offsetTop <= scrollPos) {
          activePair = pair;
        }
      });

      sectionPairs.forEach(function (pair) {
        pair.link.classList.toggle("is-active", pair === activePair);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function boot() {
    const config = window.GAMECODE_CONFIG;
    const elements = window.GameCodeElements;
    const utils = window.GameCodeUtils;

    if (!config || !elements || !utils) {
      return;
    }

    // Apply single-file theme overrides & document title
    utils.applyTheme(config.theme);
    document.title = config.brand.name + " — " + config.brand.tagline;

    // Mount every elemental section cleanly
    const mounts = [
      ["el-navbar", elements.renderNavbar],
      ["el-hero", elements.renderHero],
      ["el-blueprints", elements.renderBlueprints],
      ["el-approaches", elements.renderApproaches],
      ["el-agents", elements.renderAgents],
      ["el-pipeline", elements.renderPipeline],
      ["el-comparison", elements.renderComparison],
      ["el-security", elements.renderSecurity],
      ["el-pricing", elements.renderPricing],
      ["el-project", elements.renderProject],
      ["el-faq", elements.renderFaq],
      ["el-cta", elements.renderCta],
      ["el-footer", elements.renderFooter],
    ];

    mounts.forEach(function (entry) {
      const container = document.getElementById(entry[0]);
      const renderer = entry[1];
      if (container && typeof renderer === "function") {
        renderer(container, config);
      }
    });

    initScrollReveal();
    initScrollSpy();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

