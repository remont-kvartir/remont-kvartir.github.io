(function () {
  'use strict';
  var kind = document.getElementById('calcKind');
  var total = document.getElementById('calcTotal');
  var term = document.getElementById('calcTerm');
  if (!kind || !total) return;

  function update() {
    var opt = kind.options[kind.selectedIndex];
    total.textContent = 'от ' + Number(opt.value).toLocaleString('ru-RU') + ' ₽';
    term.textContent = opt.dataset.term || '';
  }

  kind.addEventListener('change', update);
  update();
})();
