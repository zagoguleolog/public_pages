(function () {
  "use strict";

  var stage = document.getElementById("stage");
  var clockEl = document.getElementById("clock");

  function fit() {
    var scale = Math.min(
      document.documentElement.clientWidth / 1080,
      document.documentElement.clientHeight / 1920
    );
    if (!isFinite(scale) || scale <= 0) scale = 1;
    document.documentElement.style.setProperty("--stage-scale", String(scale));
    if (stage) stage.style.transform = "scale(" + scale + ")";
  }

  function two(value) {
    return value < 10 ? "0" + value : String(value);
  }

  function updateClock() {
    var now = new Date(Date.now() + 3 * 60 * 60 * 1000);
    if (clockEl) {
      clockEl.textContent = two(now.getUTCHours()) + ":" + two(now.getUTCMinutes());
    }
  }

  fit();
  updateClock();
  window.onresize = fit;
  setInterval(updateClock, 30000);
}());
