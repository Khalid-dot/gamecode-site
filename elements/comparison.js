/**
 * ============================================================================
 * Element: Honest Capability Comparison Matrix (GameCode vs Claude)
 * Controlled by: GAMECODE_CONFIG.comparison
 * ============================================================================
 */
window.GameCodeElements.renderComparison = function (mount, config) {
  const { escapeHtml } = window.GameCodeUtils;
  const data = config.comparison;

  function renderScore(value, isHighlight, beatsOther) {
    const score = Math.max(0, Math.min(5, Number(value) || 0));
    const accentClass = isHighlight
      ? " is-highlight"
      : beatsOther
      ? " is-winner-other"
      : "";
    let dots = "";
    for (let i = 1; i <= 5; i += 1) {
      dots +=
        '<span class="score-dot' +
        (i <= score ? " is-filled" + accentClass : "") +
        '" aria-hidden="true"></span>';
    }
    return (
      '<span class="score-meter" aria-label="' + score + ' out of 5">' +
        '<span class="score-dots">' + dots + "</span>" +
        '<span class="score-num' + accentClass + '">' + score + "</span>" +
      "</span>"
    );
  }

  const headCols = data.columns
    .map(function (col) {
      return (
        '<th scope="col" class="' + (col.highlight ? "is-highlight" : "") + '">' +
        escapeHtml(col.label) +
        "</th>"
      );
    })
    .join("");

  const bodyRows = data.rows
    .map(function (row) {
      const cells = data.columns
        .map(function (col) {
          const val = row[col.key];
          const claudeWins = !row.isText && col.key === "claude" && Number(row.claude) > Number(row.gamecode);
          const content = row.isText
            ? escapeHtml(val)
            : renderScore(val, col.highlight, claudeWins);
          return '<td class="' + (col.highlight ? "is-highlight" : "") + '">' + content + "</td>";
        })
        .join("");

      const labelHtml =
        '<span class="cmp-cap-title">' + escapeHtml(row.capability) + "</span>" +
        (row.note ? '<span class="cmp-cap-note">' + escapeHtml(row.note) + "</span>" : "");

      return "<tr><td>" + labelHtml + "</td>" + cells + "</tr>";
    })
    .join("");

  const dataColWidth = Math.round(46 / data.columns.length);
  const colGroupHtml =
    '<col class="cmp-col-label" style="width:54%;" />' +
    data.columns
      .map(function () {
        return '<col class="cmp-col-data" style="width:' + dataColWidth + '%;" />';
      })
      .join("");

  const verdictHtml = data.verdict
    ? '<div class="cmp-verdict reveal">' +
        '<div class="verdict-card verdict-card--gc">' +
          "<h3>" + escapeHtml(data.verdict.gamecodeTitle) + "</h3>" +
          "<p>" + escapeHtml(data.verdict.gamecodeText) + "</p>" +
        "</div>" +
        '<div class="verdict-card">' +
          "<h3>" + escapeHtml(data.verdict.claudeTitle) + "</h3>" +
          "<p>" + escapeHtml(data.verdict.claudeText) + "</p>" +
        "</div>" +
      "</div>"
    : "";

  mount.innerHTML =
    '<section class="section" id="compare">' +
      '<div class="container">' +
        '<div class="section-header reveal">' +
          '<div class="eyebrow"><span class="eyebrow__dot"></span>' + escapeHtml(data.eyebrow) + "</div>" +
          '<h2 class="section-title">' + escapeHtml(data.title) + "</h2>" +
          '<p class="section-subtitle">' + escapeHtml(data.subtitle) + "</p>" +
        "</div>" +
        '<div class="cmp-wrap reveal">' +
          '<table class="cmp-table">' +
            "<colgroup>" + colGroupHtml + "</colgroup>" +
            "<thead><tr><th scope=\"col\">Capability</th>" + headCols + "</tr></thead>" +
            "<tbody>" + bodyRows + "</tbody>" +
          "</table>" +
          '<p class="cmp-footnote">' + escapeHtml(data.footnote) + "</p>" +
        "</div>" +
        verdictHtml +
      "</div>" +
    "</section>";
};
