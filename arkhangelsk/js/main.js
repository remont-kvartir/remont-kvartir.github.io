(function () {
  'use strict';

  var cfg = window.SITE_CONFIG || {};

  function reachGoal(name) {
    if (cfg.metrikaId && typeof window.ym === 'function') {
      try { window.ym(cfg.metrikaId, 'reachGoal', name); } catch (e) {}
    }
  }
  window.reachGoal = reachGoal;

  if (cfg.metrikaId) {
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      k = e.createElement(t); a = e.getElementsByTagName(t)[0];
      k.async = 1; k.src = r; a.parentNode.insertBefore(k, a);
    })(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');
    window.ym(cfg.metrikaId, 'init', {
      clickmap: true,
      trackLinks: true,
      accurateTrackBounce: true,
      webvisor: true
    });
  }

  document.querySelectorAll('.dev-link').forEach(function (link) {
    link.addEventListener('click', function () { reachGoal('dev_link_click'); });
  });

  document.querySelectorAll('input[type="tel"]').forEach(function (input) {
    input.addEventListener('input', function () {
      var d = input.value.replace(/\D/g, '');
      if (!d) { input.value = ''; return; }
      if (d[0] === '8') d = '7' + d.slice(1);
      if (d[0] !== '7') d = '7' + d;
      d = d.slice(0, 11);
      var out = '+7';
      if (d.length > 1) out += ' (' + d.slice(1, 4);
      if (d.length >= 4) out += ') ' + d.slice(4, 7);
      if (d.length >= 7) out += '-' + d.slice(7, 9);
      if (d.length >= 9) out += '-' + d.slice(9, 11);
      input.value = out;
    });
  });

  var couponKey = 'wheel_coupon_' + (cfg.niche || 'site') + '_' + (cfg.variant || 'v');

  function readActiveCoupon() {
    try {
      var raw = localStorage.getItem(couponKey);
      if (!raw) return null;
      var c = JSON.parse(raw);
      if (!c || !c.code) return null;
      if (c.expiresAt && c.expiresAt < Date.now()) {
        localStorage.removeItem(couponKey);
        return null;
      }
      return c;
    } catch (e) { return null; }
  }

  var storedCoupon = readActiveCoupon();
  if (storedCoupon && storedCoupon.code) {
    var couponInput = document.querySelector('#leadForm input[name="coupon"]');
    if (couponInput) couponInput.value = storedCoupon.code + ' (-' + storedCoupon.value + '%)';
    var couponNote = document.getElementById('couponNote');
    if (couponNote) {
      couponNote.textContent = 'Ваша скидка ' + storedCoupon.value + '% учтена в заявке (купон ' + storedCoupon.code + ')';
      couponNote.hidden = false;
    }
  }

  var form = document.getElementById('leadForm');
  if (!form) return;
  var statusEl = document.getElementById('formStatus');

  function setStatus(type, text) {
    if (!statusEl) return;
    statusEl.className = 'form-status form-status--' + type;
    statusEl.textContent = text;
    statusEl.hidden = false;
  }

  function submitLead(payload) {
    var f = cfg.forms || {};
    if (f.provider === 'web3forms' && f.accessKey) {
      var data = Object.assign({
        access_key: f.accessKey,
        subject: payload.subject,
        from_name: [cfg.brand, cfg.city, cfg.variant].filter(Boolean).join(' · ') || 'Сайт',
        botcheck: ''
      }, payload);
      var fd = new FormData();
      Object.keys(data).forEach(function (k) {
        var v = data[k];
        fd.append(k, v === undefined || v === null ? '' : String(v));
      });
      return fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fd
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j || !j.success) throw new Error((j && j.message) || 'Ошибка отправки');
        return j;
      });
    }
    if (f.provider === 'formsubmit' && f.email) {
      return fetch('https://formsubmit.co/ajax/' + encodeURIComponent(f.email), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.assign({ _subject: payload.subject, _captcha: 'false' }, payload))
      }).then(function (r) { return r.json(); }).then(function (j) {
        if (j && j.success === false) throw new Error(j.message || 'Ошибка отправки');
        return j;
      });
    }
    console.info('[demo] форма не подключена, заявка не отправлена:', payload);
    return new Promise(function (resolve) { setTimeout(function () { resolve({ demo: true }); }, 500); });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.querySelector('input[name="botcheck"]') && form.querySelector('input[name="botcheck"]').checked) return;

    var name = (form.querySelector('input[name="name"]') || {}).value || '';
    var phone = (form.querySelector('input[name="phone"]') || {}).value || '';
    var comment = (form.querySelector('textarea[name="comment"]') || {}).value || '';
    var channel = (form.querySelector('select[name="channel"]') || {}).value || 'Позвонить';
    var coupon = (form.querySelector('input[name="coupon"]') || {}).value || '';
    var digits = phone.replace(/\D/g, '');

    if (name.trim().length < 2) { setStatus('error', 'Укажите имя — как к вам обращаться.'); return; }
    if (digits.length < 11) { setStatus('error', 'Укажите телефон полностью — 11 цифр.'); return; }

    if (coupon && !readActiveCoupon()) {
      coupon = '';
      var expiredInput = form.querySelector('input[name="coupon"]');
      if (expiredInput) expiredInput.value = '';
      setStatus('info', 'Срок действия скидки истёк — заявка уйдёт без скидки.');
    }

    var nicheTitle = cfg.niche === 'remont' ? 'Ремонт квартир'
      : (cfg.niche === 'epilyaciya' ? 'Лазерная эпиляция' : (cfg.niche || ''));
    var siteLabel = [nicheTitle, cfg.brand, cfg.city, cfg.variant].filter(Boolean).join(' · ');

    var payload = {
      subject: siteLabel + ' — заявка с сайта',
      name: name.trim(),
      phone: phone,
      comment: comment.trim(),
      channel: channel,
      coupon: coupon,
      city: cfg.city || '',
      brand: cfg.brand || '',
      niche: cfg.niche || '',
      nicheTitle: nicheTitle,
      variant: cfg.variant || '',
      site: cfg.siteUrl || '',
      page: location.href,
      sentAt: new Date().toLocaleString('ru-RU')
    };

    var btn = form.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    setStatus('info', 'Отправляем заявку…');

    submitLead(payload).then(function (res) {
      reachGoal('send_form');
      var q = res && res.demo ? '?demo=1' : '';
      window.location.href = 'spasibo.html' + q;
    }).catch(function (err) {
      setStatus('error', 'Не удалось отправить заявку: ' + err.message + '. Попробуйте ещё раз чуть позже.');
    }).then(function () {
      if (btn) btn.disabled = false;
    });
  });
})();
