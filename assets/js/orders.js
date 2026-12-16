/* ============================================================================
   FLAME HOUSE — ORDERS PAGE LOGIC
   Data comes from OrderStore (assets/js/orders-store.js). This file only
   renders and searches; swapping the store for a backend needs no change here.
   ========================================================================== */
(function () {
  'use strict';

  var D = window.FH || {};
  var LS_LANG = 'fh_lang';
  var lang = (function () {
    try { return localStorage.getItem(LS_LANG) === 'en' ? 'en' : 'ar'; } catch (e) { return 'ar'; }
  })();

  var T = {
    ar: {
      docTitle: 'أوردراتك — FLAME HOUSE',
      title: 'أوردراتك',
      subtitle: 'كل أوردر عملته من الجهاز ده، برقمه وتفاصيله. تقدر تدور بالكود أو باسمك أو رقم الموبايل.',
      demoBadge: 'أوردراتك',
      demoNote: 'أوردراتك محفوظة على الجهاز ده بس — لو فتحت الموقع من موبايل أو متصفح تاني، مش هتلاقيها هنا.',
      searchPh: 'ابحث برقم الأوردر، الاسم، الموبايل أو صنف...',
      countOne: 'أوردر واحد',
      countMany: 'أوردر',
      empty: 'لسه معملتش أوردر من الجهاز ده. اختار من المنيو، وأول ما تأكد الأوردر هتلاقيه هنا برقمه وتفاصيله.',
      browseMenu: 'شوف المنيو',
      noMatch: 'مفيش أوردر مطابق للبحث ده.',
      items: 'الأصناف',
      subtotal: 'المجموع الفرعي',
      discount: 'الخصم',
      delivery: 'التوصيل',
      total: 'الإجمالي',
      customer: 'بيانات العميل',
      name: 'الاسم',
      phone: 'الموبايل',
      address: 'العنوان',
      notes: 'ملاحظات',
      payment: 'الدفع',
      cod: 'عند الاستلام',
      localChip: 'محفوظ على الجهاز ده',
      again: 'اطلب تاني',
      rateLabel: 'قيّم تجربتك:',
      rateMsg: 'تقييم أوردر',
      againDone: 'اتضاف للسلة ✓',
      againNothing: 'الأصناف دي مش متاحة دلوقتي',
      againPartial: 'بعض الأصناف مش متاحة',
      call: 'اتصال',
      wa: 'واتساب',
      footNote: 'أوردراتك محفوظة على الجهاز ده — سجل الأوردر بيفضل موجود طول ما انت على نفس المتصفح.',
      back: 'رجوع للموقع',
      dash: '—'
    },
    en: {
      docTitle: 'Your Orders — FLAME HOUSE',
      title: 'Your Orders',
      subtitle: 'Every order you placed from this device, with its code and details. Search by code, your name or your phone.',
      demoBadge: 'Your Orders',
      demoNote: 'Your orders are saved on this device only. Open the site on another phone or browser and they will not be here.',
      searchPh: 'Search by order code, your name or your phone...',
      countOne: '1 order',
      countMany: 'orders',
      empty: 'You have not ordered from this device yet. Pick something from the menu, and the moment you confirm the order it will show up here with its code and details.',
      browseMenu: 'Browse the menu',
      noMatch: 'No order matches this search.',
      items: 'Items',
      subtotal: 'Subtotal',
      discount: 'Discount',
      delivery: 'Delivery',
      total: 'Total',
      customer: 'Customer',
      name: 'Name',
      phone: 'Phone',
      address: 'Address',
      notes: 'Notes',
      payment: 'Payment',
      cod: 'Cash on delivery',
      localChip: 'saved on this device',
      again: 'Order again',
      rateLabel: 'Rate your experience:',
      rateMsg: 'Order rating',
      againDone: 'Added to cart ✓',
      againNothing: 'Those items are not available right now',
      againPartial: 'Some items are unavailable',
      call: 'Call',
      wa: 'WhatsApp',
      footNote: 'Your orders are saved on this device, and they stay here as long as you use the same browser.',
      back: 'Back to the site',
      dash: '—'
    }
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var t = function (k) { return (T[lang] && T[lang][k] != null) ? T[lang][k] : k; };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function currency() {
    var o = (D.order || {});
    return lang === 'ar' ? (o.currency_ar || 'ج.م') : (o.currency_en || 'EGP');
  }

  function money(n) {
    var v = Math.round((Number(n) || 0) * 100) / 100;
    return v.toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' ' + currency();
  }

  function pad(n) { return n < 10 ? '0' + n : String(n); }

  function fmtDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return t('dash');
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
      ' · ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function orderName(it) {
    return lang === 'ar' ? (it.name || it.en || '') : (it.en || it.name || '');
  }

  /* ------------------------------------------------------------- rendering */
  function totalsHtml(o) {
    var tt = o.totals || {};
    var promo = o.promo && o.promo.code
      ? '<span class="op-promo">' + esc(o.promo.code) +
        (o.promo.type === 'percent' ? ' −' + esc(o.promo.value) + '%' : '') + '</span>'
      : '';
    var rows = '<div><dt>' + t('subtotal') + '</dt><dd>' + money(tt.subtotal) + '</dd></div>';
    if (tt.discount > 0) {
      rows += '<div class="disc"><dt>' + t('discount') + ' ' + promo + '</dt><dd>−' + money(tt.discount) + '</dd></div>';
    }
    rows += '<div><dt>' + t('delivery') + '</dt><dd>' + (tt.delivery === 0 ? '0 ' + currency() : money(tt.delivery)) + '</dd></div>';
    rows += '<div class="total"><dt>' + t('total') + '</dt><dd>' + money(tt.total) + '</dd></div>';
    return '<dl class="op-totals">' + rows + '</dl>';
  }

  function itemsHtml(o) {
    var items = Array.isArray(o.items) ? o.items : [];
    if (!items.length) return '';
    return '<ul class="op-items">' + items.map(function (it) {
      var qty = Number(it.qty) || 0;
      var unit = Number(it.unit) || 0;
      var extras = it.extras ? '<em>+ ' + esc(it.extras) + '</em>' : '';
      var note = it.note ? '<small>' + esc(it.note) + '</small>' : '';
      return '<li>' +
        '<span class="q">' + qty + '×</span>' +
        '<span class="n">' + esc(orderName(it)) + extras + note + '</span>' +
        '<span class="p">' + money(unit * qty) + '</span>' +
        '</li>';
    }).join('') + '</ul>';
  }

  function customerHtml(o) {
    var c = o.customer || {};
    var phone = String(c.phone || '').replace(/[^\d+]/g, '');
    var wa = String(c.phone || '').replace(/[^\d]/g, '');
    if (wa.indexOf('0') === 0) wa = '20' + wa.slice(1);
    var rows = '';
    if (c.name) rows += '<p><b>' + t('name') + '</b><span>' + esc(c.name) + '</span></p>';
    if (c.phone) {
      rows += '<p><b>' + t('phone') + '</b><span dir="ltr">' +
        '<a href="tel:' + esc(phone) + '">' + esc(c.phone) + '</a>' +
        ' · <a href="https://wa.me/' + esc(wa) + '" target="_blank" rel="noopener">' + t('wa') + '</a>' +
        '</span></p>';
    }
    if (c.address) {
      var addr = c.address + (c.location ? ' — ' + c.location : '');
      rows += '<p><b>' + t('address') + '</b><span>' + esc(addr) + '</span></p>';
    }
    if (c.notes) rows += '<p><b>' + t('notes') + '</b><span>' + esc(c.notes) + '</span></p>';
    rows += '<p><b>' + t('payment') + '</b><span>' + t('cod') + '</span></p>';
    return rows;
  }

  /* ------------------------------------------------------------- order again
     Rebuilds the cart from a saved order. Items carry their id and extras now;
     older rows fall back to matching the saved name against data.js. */
  function rebuildCart(o) {
    var cart = [];
    try { cart = JSON.parse(localStorage.getItem('fh_cart_v1') || '[]'); } catch (e) { cart = []; }
    if (!Array.isArray(cart)) cart = [];
    var prods = (D.products || []), deals = (D.deals || []), extras = (D.extras || []);
    var added = 0, missing = 0;
    (Array.isArray(o.items) ? o.items : []).forEach(function (it) {
      var kind = it.kind === 'deal' ? 'deal' : 'product';
      var found = null;
      if (it.id) {
        found = (kind === 'deal' ? deals : prods).filter(function (x) { return x.id === it.id; })[0] || null;
      }
      if (!found) {
        found = prods.filter(function (x) { return x.en === it.en || x.ar === it.name; })[0] ||
                deals.filter(function (x) { return x.en === it.en || x.ar === it.name; })[0] || null;
        if (found) kind = deals.indexOf(found) > -1 ? 'deal' : 'product';
      }
      if (!found) { missing++; return; }
      var ex = Array.isArray(it.extrasIds)
        ? it.extrasIds.filter(function (eid) { return extras.some(function (x) { return x.id === eid; }); })
        : [];
      var qty = Number(it.qty) || 1;
      var key = found.id + '|' + kind + '|' + ex.slice().sort().join('+') + '|' + (it.note || '');
      var row = cart.filter(function (c) { return c.key === key; })[0];
      if (row) row.qty += qty;
      else cart.push({ key: key, id: found.id, kind: kind, qty: qty, extras: ex, note: it.note || '' });
      added++;
    });
    if (added) { try { localStorage.setItem('fh_cart_v1', JSON.stringify(cart)); } catch (e) {} }
    return { added: added, missing: missing };
  }

  function updateCartBadge() {
    try {
      var cart = JSON.parse(localStorage.getItem('fh_cart_v1') || '[]');
      var n = (Array.isArray(cart) ? cart : []).reduce(function (a, i) { return a + (Number(i.qty) || 0); }, 0);
      var cc = $('#cartCount');
      if (cc) { cc.textContent = n > 99 ? '99+' : String(n); cc.hidden = n === 0; }
    } catch (e) {}
  }

  function cardHtml(o) {
    return '<article class="op-card">' +
      '<div class="op-card__head">' +
        '<span class="op-id">' + esc(o.id || t('dash')) + '</span>' +
        '<span class="op-date">' + esc(fmtDate(o.at)) + '</span>' +
        '<span class="op-chip">' + t('localChip') + '</span>' +
      '</div>' +
      '<div class="op-card__grid">' +
        '<div class="op-block">' +
          '<h3>' + t('items') + '</h3>' +
          itemsHtml(o) +
          totalsHtml(o) +
        '</div>' +
        '<div class="op-block">' +
          '<h3>' + t('customer') + '</h3>' +
          '<div class="op-cust">' + customerHtml(o) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="op-rate">' +
        '<span class="op-rate__label">' + t('rateLabel') + '</span>' +
        '<div class="op-rate__stars">' +
          [1, 2, 3, 4, 5].map(function (n) {
            return '<button type="button" class="op-rate__star" data-rate="' + n + '" data-order="' + esc(o.id) + '" aria-label="' + n + ' / 5">★</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="op-actions">' +
        '<button class="op-again" type="button" data-again="' + esc(o.id) + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7"/><path d="M20 4v4.7h-4.7"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.3"/><path d="M4 20v-4.7h4.7"/></svg>' +
          '<span>' + t('again') + '</span>' +
        '</button>' +
      '</div>' +
    '</article>';
  }

  /* -------------------------------------------------------------- searching */
  function haystack(o) {
    var c = o.customer || {};
    var parts = [o.id, c.name, c.phone, c.address, c.location, c.notes, o.promo && o.promo.code];
    (Array.isArray(o.items) ? o.items : []).forEach(function (it) {
      parts.push(it.name, it.en, it.extras, it.note);
    });
    return parts.filter(Boolean).join(' ').toLowerCase();
  }

  function filter(list, q) {
    var needle = q.trim().toLowerCase();
    if (!needle) return list;
    var bare = needle.replace(/^fh-/, '');
    return list.filter(function (o) {
      if (haystack(o).indexOf(needle) > -1) return true;
      var id = String(o.id || '').toLowerCase().replace(/^fh-/, '');
      return bare && id.indexOf(bare) > -1;
    });
  }

  /* ----------------------------------------------------------------- state */
  var all = [];
  var query = '';

  function render() {
    var list = $('#opList');
    var count = $('#opCount');
    var tools = $('#opTools');
    if (!list) return;
    if (tools) tools.hidden = false;

    if (!all.length) {
      list.innerHTML = '<div class="op-empty"><p>' + t('empty') + '</p>' +
        '<a class="op-empty__btn" href="index.html#menu">' + t('browseMenu') + '</a></div>';
      if (count) count.textContent = '';
      return;
    }

    var shown = filter(all, query);
    if (count) {
      count.textContent = lang === 'ar'
        ? shown.length + ' ' + (shown.length === 1 ? t('countOne') : t('countMany'))
        : shown.length + ' ' + (shown.length === 1 ? t('countOne') : t('countMany'));
    }
    list.innerHTML = shown.length
      ? shown.map(cardHtml).join('')
      : '<div class="op-empty">' + t('noMatch') + '</div>';
  }

  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('docTitle');
    Array.prototype.forEach.call(document.querySelectorAll('[data-t]'), function (el) {
      var k = el.getAttribute('data-t');
      if (T[lang][k] != null) el.textContent = T[lang][k];
    });
    var input = $('#opSearch');
    if (input) input.placeholder = t('searchPh');
    Array.prototype.forEach.call(document.querySelectorAll('.lang-switch__opt'), function (o) {
      o.classList.toggle('is-active', o.getAttribute('data-lang') === lang);
    });
    var badge = $('#opBadge');
    if (badge) badge.textContent = t('demoBadge');
    render();
  }

  function rateOrder(id, stars) {
    var num = String((D.contact && D.contact.whatsapp) || '').replace(/[^0-9]/g, '');
    var txt = t('rateMsg') + ' ' + id + '\n' + new Array(stars + 1).join('★') + ' (' + stars + '/5)';
    var url = 'https://wa.me/' + num + '?text=' + encodeURIComponent(txt);
    var win = null;
    try { win = window.open(url, '_blank'); } catch (e) { win = null; }
    if (!win) window.location.href = url;
  }

  function boot() {
    document.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('[data-again]') : null;
      if (!btn) return;
      var id = btn.getAttribute('data-again');
      var order = all.filter(function (o) { return String(o.id) === String(id); })[0];
      if (!order) return;
      var r = rebuildCart(order);
      var label = btn.querySelector('span') || btn;
      if (r.added) {
        label.textContent = r.missing ? t('againPartial') : t('againDone');
        updateCartBadge();
        setTimeout(function () { window.location.href = 'index.html#menu'; }, 650);
      } else {
        label.textContent = t('againNothing');
        setTimeout(function () { label.textContent = t('again'); }, 2400);
      }
    });

    var input = $('#opSearch');
    if (input) {
      input.addEventListener('input', function () {
        query = input.value || '';
        render();
      });
    }
    Array.prototype.forEach.call(document.querySelectorAll('.lang-switch__opt'), function (o) {
      o.addEventListener('click', function () {
        var next = o.getAttribute('data-lang');
        if (!next || next === lang) return;
        lang = next;
        try { localStorage.setItem(LS_LANG, lang); } catch (e) {}
        applyLang();
      });
    });

    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-rate]') : null;
      if (!b) return;
      var row = b.parentNode;
      Array.prototype.forEach.call(row.children, function (c, i) {
        c.classList.toggle('is-on', i < Number(b.getAttribute('data-rate')));
      });
      rateOrder(b.getAttribute('data-order'), Number(b.getAttribute('data-rate')));
    });
    var burger = $('#burger'), navLinks = $('#navLinks');
    if (burger && navLinks) {
      burger.addEventListener('click', function () {
        var open = navLinks.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      Array.prototype.forEach.call(navLinks.querySelectorAll('a'), function (a) {
        a.addEventListener('click', function () {
          navLinks.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // cart count + owner name, same sources the site uses
    try {
      var cart = JSON.parse(localStorage.getItem('fh_cart_v1') || '[]');
      var n = (Array.isArray(cart) ? cart : []).reduce(function (a, i) { return a + (Number(i.qty) || 0); }, 0);
      var cc = $('#cartCount');
      if (cc) { cc.textContent = n > 99 ? '99+' : String(n); cc.hidden = n === 0; }
      var orders = JSON.parse(localStorage.getItem('fh_orders_v1') || '[]');
      var nb = $('#navOrdersCount');
      if (nb) { var c2 = (Array.isArray(orders) ? orders : []).length; nb.textContent = c2 > 99 ? '99+' : String(c2); nb.hidden = c2 === 0; }
    } catch (e) {}
    var owner = $('#navOwner');
    if (owner && window.FH && FH.signature && FH.signature.shortName) owner.textContent = FH.signature.shortName;
    applyLang();
    load();
  }

  function load() {
    var store = window.OrderStore;
    if (!store) return;
    store.list().then(function (list) {
      all = Array.isArray(list) ? list.slice() : [];
      render();
    }).catch(function () {
      all = [];
      render();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
