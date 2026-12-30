(function () {
  'use strict';

  var form = document.getElementById('calcForm');
  if (!form) return;

  var steps = Array.prototype.slice.call(form.querySelectorAll('.quiz-step'));
  var btnNext = document.getElementById('calcNext');
  var btnBack = document.getElementById('calcBack');
  var btnReset = document.getElementById('calcReset');
  var bar = document.getElementById('calcBar');
  var label = document.getElementById('calcStepLabel');
  var area = document.getElementById('calcArea');
  var areaOut = document.getElementById('calcAreaOut');
  var outType = document.getElementById('calcTypeOut');
  var outTotal = document.getElementById('calcTotal');
  var outNote = document.getElementById('calcNote');

  var current = 0;

  function fmt(n) {
    return Math.round(n).toLocaleString('ru-RU') + ' ₽';
  }

  function selType() {
    return form.querySelector('input[name="type"]:checked');
  }

  function updateArea() {
    var m2 = Number(area.value);
    if (areaOut) areaOut.textContent = m2;
    var pct = (m2 - area.min) / (area.max - area.min) * 100;
    area.style.setProperty('--fill', pct + '%');
  }

  function compute() {
    var t = selType();
    if (!t) return;
    var m2 = Number(area.value);
    var rate = Number(t.value);
    if (outType) outType.textContent = t.dataset.title + ' ремонт';
    if (outTotal) outTotal.textContent = fmt(m2 * rate);
    if (outNote) outNote.textContent = m2 + ' м² · ' + fmt(rate) + ' за м² · срок ' + t.dataset.term;
  }

  function show(index) {
    current = index;
    steps.forEach(function (s, i) { s.hidden = i !== index; });
    if (bar) bar.style.width = Math.round((index + 1) / steps.length * 100) + '%';
    if (label) label.textContent = 'Шаг ' + (index + 1) + ' из ' + steps.length;
    btnBack.hidden = index === 0;
    btnNext.hidden = index === steps.length - 1;
    if (index === steps.length - 1) {
      compute();
      if (window.reachGoal) window.reachGoal('calc_result');
    }
  }

  area.addEventListener('input', updateArea);

  form.addEventListener('change', function () {
    if (current === steps.length - 1) compute();
  });

  btnNext.addEventListener('click', function () {
    if (current < steps.length - 1) show(current + 1);
  });

  btnBack.addEventListener('click', function () {
    if (current > 0) show(current - 1);
  });

  if (btnReset) {
    btnReset.addEventListener('click', function () {
      show(0);
    });
  }

  updateArea();
  show(0);
})();
