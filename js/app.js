(function (HC) {
  "use strict";

  var STATE = HC.STATE;
  var SCENARIOS = window.DEMO_SCENARIOS;

  function render() {
    var scenario = HC.currentScenario();
    var stats = HC.fmt.stats(scenario);

    HC.views.order.demoSwitch();
    HC.views.order.hero(scenario, stats);
    HC.views.order.action(scenario, stats);
    HC.views.order.steps(scenario, stats);
    HC.views.items.list(scenario, stats);
    HC.views.summary.summary(scenario, stats);

    document.getElementById("liveRegion").textContent =
      "Показано состояние: " + scenario.buttonLabel + ". Итог: " + HC.fmt.money(stats.totalKopecks) + ".";
  }

  function setScenario(id) {
    if (!SCENARIOS[id] || STATE.scenarioId === id) return;
    STATE.scenarioId = id;
    STATE.filter = "all";
    try {
      var url = new URL(window.location.href);
      if (id === "matching") url.searchParams.delete("state");
      else url.searchParams.set("state", id);
      window.history.replaceState(null, "", url.toString());
    } catch (e) {
      /* file:// в некоторых браузерах запрещает менять query */
    }
    render();
  }

  function setFilter(id) {
    if (STATE.filter === id) return;
    STATE.filter = id;
    var scenario = HC.currentScenario();
    HC.views.items.list(scenario, HC.fmt.stats(scenario));
  }

  function init() {
    var params = new URLSearchParams(window.location.search);
    var initial = params.get("state");
    if (initial && SCENARIOS[initial]) STATE.scenarioId = initial;

    HC.views.summary.payer();
    render();

    document.addEventListener("click", function (event) {
      var scenarioBtn = event.target.closest("[data-scenario]");
      if (scenarioBtn) {
        setScenario(scenarioBtn.getAttribute("data-scenario"));
        return;
      }
      var filterBtn = event.target.closest("[data-filter]");
      if (filterBtn) setFilter(filterBtn.getAttribute("data-filter"));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window.HC = window.HC || {});
