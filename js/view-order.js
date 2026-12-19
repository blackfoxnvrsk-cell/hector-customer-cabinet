(function (HC) {
  "use strict";

  var fmt = HC.fmt;
  var ICONS = HC.ICONS;
  var ORDER = window.ORDER;

  function renderDemoSwitch() {
    var el = document.getElementById("demoSwitch");
    var scenarios = window.DEMO_SCENARIOS;
    el.innerHTML = Object.keys(scenarios)
      .map(function (id) {
        var sc = scenarios[id];
        var active = id === HC.STATE.scenarioId;
        return (
          '<button type="button" class="demo-switch__btn' +
          (active ? " is-active" : "") +
          '" data-scenario="' +
          id +
          '" aria-pressed="' +
          (active ? "true" : "false") +
          '">' +
          fmt.esc(sc.buttonLabel) +
          "</button>"
        );
      })
      .join("");
  }

  function renderHero(scenario, stats) {
    var meta = HC.PROCESSING[scenario.processing];
    var el = document.getElementById("heroContent");
    el.innerHTML =
      '<p class="hero__eyebrow"><span class="hero__eyebrow-line"></span>Кабинет покупателя<span class="hero__sep">/</span>Заявка на подбор товаров</p>' +
      '<div class="hero__row">' +
      '<h1 class="hero__title">Заявка <span class="hero__num">№ ' +
      fmt.esc(ORDER.number) +
      "</span></h1>" +
      '<span class="status-pill status-pill--' +
      meta.pillTone +
      '"><span class="status-pill__dot" aria-hidden="true"></span>' +
      fmt.esc(meta.pill) +
      "</span>" +
      "</div>" +
      '<p class="hero__lead">' +
      fmt.esc(meta.lead(stats)) +
      "</p>";

    var demoNote = document.getElementById("demoDataNote");
    if (scenario.isDemoData) {
      demoNote.hidden = false;
      demoNote.innerHTML = '<span class="demo-data-note__tag">Демо</span><span>' + fmt.esc(scenario.demoNote) + "</span>";
    } else {
      demoNote.hidden = true;
      demoNote.innerHTML = "";
    }
  }

  function renderAction(scenario, stats) {
    var action = HC.PROCESSING[scenario.processing].action;
    var el = document.getElementById("actionBanner");
    el.className = "action action--" + action.tone;
    el.innerHTML =
      '<span class="action__icon">' +
      ICONS[action.icon] +
      "</span>" +
      '<div class="action__body">' +
      '<p class="action__title">' +
      fmt.esc(action.title) +
      "</p>" +
      '<p class="action__text">' +
      fmt.esc(action.text(stats)) +
      "</p>" +
      "</div>";
  }

  function renderSteps(scenario, stats) {
    var meta = HC.PROCESSING[scenario.processing];
    var current = meta.stepIndex;
    var el = document.getElementById("stepsList");

    el.innerHTML = HC.STEPS.map(function (step, index) {
      var cls = "step";
      if (index < current) cls += " is-done";
      if (index === current) cls += " is-current";
      if (index > current) cls += " is-upcoming";

      var markerInner = index < current ? ICONS.check : String(index + 1);
      var ariaCurrent = index === current ? ' aria-current="step"' : "";

      return (
        '<li class="' +
        cls +
        '"' +
        ariaCurrent +
        ">" +
        '<span class="step__marker" aria-hidden="true">' +
        markerInner +
        "</span>" +
        '<div class="step__text">' +
        '<p class="step__title">' +
        fmt.esc(step.title) +
        "</p>" +
        '<p class="step__desc">' +
        fmt.esc(step.desc) +
        "</p>" +
        "</div>" +
        "</li>"
      );
    }).join("");

    document.getElementById("processingHint").textContent = meta.hint(stats);
  }

  HC.views = HC.views || {};
  HC.views.order = {
    demoSwitch: renderDemoSwitch,
    hero: renderHero,
    action: renderAction,
    steps: renderSteps
  };
})(window.HC = window.HC || {});
