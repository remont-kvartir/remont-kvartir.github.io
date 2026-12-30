(function () {
  'use strict';
  var area = document.getElementById('calcArea');
  var areaOut = document.getElementById('calcAreaOut');
  var type = document.getElementById('calcType');
  var total = document.getElementById('calcTotal');
  var per = document.getElementById('calcPer');
  if (!area || !type || !total) return;

  function fmt(n) {
    return Math.round(n).toLocaleString('ru-RU') + ' ₽';
  }

  function update() {
    var m2 = Number(area.value);
    var rate = Number(type.value);
    areaOut.textContent = m2;
    total.textContent = fmt(m2 * rate);
    per.textContent = fmt(rate) + ' за м²';
    area.style.setProperty('--fill', ((m2 - area.min) / (area.max - area.min) * 100) + '%');
  }

  area.addEventListener('input', update);
  type.addEventListener('change', update);
  update();
})();
