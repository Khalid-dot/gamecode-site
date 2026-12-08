/**
 * ============================================================================
 * Element: GitHub Repository & Project Specification Showcase (+ Spec Modal)
 * Controlled by: GAMECODE_CONFIG.projectSection & GAMECODE_CONFIG.brand
 * ============================================================================
 */
window.GameCodeElements.renderProject = function (mount, config) {
  const { escapeHtml, icons } = window.GameCodeUtils;
  const data = config.projectSection;
  const repo = data.repoCard;
  const spec = data.specCard;
  const brand = config.brand;

  const filesHtml = repo.keyFiles
    .map(function (file) {
      return (
        "<li>" +
          "<code>" + escapeHtml(file.path) + "</code>" +
          "<span>" + escapeHtml(file.note) + "</span>" +
        "</li>"
      );
    })
    .join("");

  const miniSpecsHtml = spec.requirements
    .slice(0, 8)
    .map(function (req) {
      return (
        '<div class="spec-mini-item">' +
          '<span class="spec-mini-item__id">' + escapeHtml(req.id) + "</span>" +
          "<span>" + escapeHtml(req.title) + "</span>" +
        "</div>"
      );
    })
    .join("");

  const fullSpecsHtml = spec.requirements
    .map(function (req) {
      return (
        "<li>" +
          '<span class="spec-modal-num">' + escapeHtml(req.id) + "</span>" +
          "<div><strong>" + escapeHtml(req.title) + "</strong><br/>" +
            '<span style="color:var(--gc-muted);font-size:14px;">' + escapeHtml(req.detail) + "</span>" +
          "</div>" +
        "</li>"
      );
    })
    .join("");

  mount.innerHTML =
    '<section class="section section--alt" id="project">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        '<div class="project-grid">' +
          '<article class="repo-panel reveal">' +
            '<div class="repo-panel__head">' +
              '<h3 class="repo-panel__title">' + escapeHtml(repo.repoName) + "</h3>" +
              '<span class="tui__pill tui__pill--rw">branch: ' + escapeHtml(repo.branch) + "</span>" +
            "</div>" +
            '<p class="repo-panel__desc">' + escapeHtml(repo.description) + "</p>" +
            '<div class="clone-box">' +
              '<code id="gc-clone-cmd">' + escapeHtml(repo.cloneCommand) + "</code>" +
              '<button type="button" class="clone-box__btn" id="gc-copy-clone">Copy</button>' +
            "</div>" +
            '<ul class="repo-files">' + filesHtml + "</ul>" +
            '<div class="repo-panel__actions">' +
              '<a class="btn btn--accent btn--sm" href="' + escapeHtml(brand.githubUrl) + '" target="_blank" rel="noopener noreferrer">' +
                icons.github +
                "<span>Open GitHub Repository</span>" +
                icons.external +
              "</a>" +
              '<a class="btn btn--ghost-light btn--sm" href="' + escapeHtml(brand.githubUrl) + '/blob/main/README.md" target="_blank" rel="noopener noreferrer">' +
                "<span>Read README.md</span>" +
              "</a>" +
            "</div>" +
          "</article>" +

          '<article class="spec-panel reveal">' +
            '<div><span class="badge badge--emerald">Project Description &amp; Spec</span></div>' +
            '<h3 class="spec-panel__title">' + escapeHtml(spec.title) + "</h3>" +
            '<div class="spec-panel__sub">' + escapeHtml(spec.subtitle) + "</div>" +
            '<p class="spec-panel__desc">' + escapeHtml(spec.summary) + "</p>" +
            '<div class="spec-mini-grid">' + miniSpecsHtml + "</div>" +
            '<div class="spec-panel__actions">' +
              '<button type="button" class="btn btn--primary btn--sm" id="gc-open-spec-modal">' +
                icons.doc +
                "<span>Read All 13 Requirements</span>" +
              "</button>" +
              '<a class="btn btn--secondary btn--sm" href="' + escapeHtml(spec.filePath) + '" target="_blank" rel="noopener noreferrer">' +
                "<span>Open " + escapeHtml(brand.specFileLabel) + "</span>" +
                icons.external +
              "</a>" +
            "</div>" +
          "</article>" +
        "</div>" +
      "</div>" +
    "</section>" +

    '<div class="modal-backdrop" id="gc-spec-modal" role="dialog" aria-modal="true" aria-labelledby="gc-spec-modal-title" aria-hidden="true">' +
      '<div class="modal">' +
        '<div class="modal__header">' +
          '<div>' +
            '<h3 class="modal__title" id="gc-spec-modal-title">' + escapeHtml(spec.title) + "</h3>" +
            '<div style="font-size:13px;color:var(--gc-muted);">' + escapeHtml(spec.subtitle) + "</div>" +
          "</div>" +
          '<button type="button" class="modal__close" id="gc-close-spec-modal" aria-label="Close specification modal">&times;</button>' +
        "</div>" +
        '<div class="modal__body">' +
          '<p style="margin:0 0 12px;color:var(--gc-muted);font-size:15px;">' + escapeHtml(spec.summary) + "</p>" +
          '<ul class="spec-modal-list">' + fullSpecsHtml + "</ul>" +
        "</div>" +
        '<div class="modal__footer">' +
          '<a class="btn btn--secondary btn--sm" href="' + escapeHtml(spec.filePath) + '" target="_blank" rel="noopener noreferrer">' +
            icons.doc + "<span>Open Markdown File</span>" +
          "</a>" +
          '<a class="btn btn--accent btn--sm" href="' + escapeHtml(brand.githubUrl) + '" target="_blank" rel="noopener noreferrer">' +
            icons.github + "<span>Inspect on GitHub</span>" + icons.external +
          "</a>" +
        "</div>" +
      "</div>" +
    "</div>";

  // Copy clone command interaction
  const copyBtn = mount.querySelector("#gc-copy-clone");
  copyBtn.addEventListener("click", function () {
    const cmd = repo.cloneCommand;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(cmd).then(function () {
        copyBtn.textContent = "Copied!";
        setTimeout(function () {
          copyBtn.textContent = "Copy";
        }, 1800);
      });
    } else {
      const ta = document.createElement("textarea");
      ta.value = cmd;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      copyBtn.textContent = "Copied!";
      setTimeout(function () {
        copyBtn.textContent = "Copy";
      }, 1800);
    }
  });

  // Accessible Modal controls
  const modalBackdrop = mount.querySelector("#gc-spec-modal");
  const openBtn = mount.querySelector("#gc-open-spec-modal");
  const closeBtn = mount.querySelector("#gc-close-spec-modal");

  function setModal(open) {
    modalBackdrop.classList.toggle("is-open", open);
    modalBackdrop.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      closeBtn.focus();
    }
  }

  window.GameCodeOpenSpecModal = function () {
    setModal(true);
  };

  openBtn.addEventListener("click", function () {
    setModal(true);
  });

  closeBtn.addEventListener("click", function () {
    setModal(false);
  });

  modalBackdrop.addEventListener("click", function (event) {
    if (event.target === modalBackdrop) {
      setModal(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modalBackdrop.classList.contains("is-open")) {
      setModal(false);
    }
  });
};

