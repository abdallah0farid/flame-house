/* ============================================================================
   FLAME HOUSE — GOOGLE FORM MIRROR  /  نسخة الأوردر على Google Form
   ----------------------------------------------------------------------------
   A static page cannot read a form's response and must not depend on CORS, so
   this posts the order into a hidden iframe. Nothing is submitted until the
   config in assets/js/data.js -> orderForm has a formUrl and entry IDs.

   الصفحة ستاتيك، فمش بتقرا رد الفورم ومش محتاجة CORS: بنبعت الأوردر جوه
   iframe مخفي. مفيش أي إرسال قبل ما تتحط formUrl و IDs الخانات في data.js.

   Fields mapped / الخانات:
     code, name, phone, address, area, items, total, promo, notes
   "items" carries the whole readable breakdown as one multi-line string.
   ========================================================================== */
window.OrderForm = (function () {
  'use strict';

  var FRAME_ID = 'fhOrderSink';

  function cfg() { return (window.FH && window.FH.orderForm) || {}; }
  function fields() { return cfg().fields || {}; }

  /* Ready only when the form URL and at least the code + items fields exist. */
  function ready() {
    var c = cfg(), f = fields();
    return !!(c.enabled && c.formUrl && f.code && f.items);
  }

  function money(n, lang) {
    var v = Math.round((Number(n) || 0) * 100) / 100;
    return v.toLocaleString('en-US', { maximumFractionDigits: 2 }) + (lang === 'en' ? ' EGP' : ' ج.م');
  }

  /* The readable breakdown that goes into the "items" field. */
  function itemsText(order) {
    var lang = (order && order.lang) === 'en' ? 'en' : 'ar';
    var L = [];
    var items = (order && order.items) || [];
    items.forEach(function (i) {
      var name = lang === 'en' ? (i.en || i.name) : (i.name || i.en);
      var line = (i.qty || 1) + ' × ' + name;
      if (i.extras) line += ' (+ ' + i.extras + ')';
      if (i.note) line += ' [' + i.note + ']';
      line += ' = ' + money((i.unit || 0) * (i.qty || 1), lang);
      L.push(line);
    });
    var t = (order && order.totals) || {};
    L.push((lang === 'en' ? 'Subtotal: ' : 'المجموع الفرعي: ') + money(t.subtotal, lang));
    if (order && order.promo && order.promo.code) {
      var pct = order.promo.type === 'percent' ? ' (' + order.promo.value + '%)' : '';
      L.push((lang === 'en' ? 'Promo: ' : 'كود الخصم: ') + order.promo.code + pct +
        ' — ' + (lang === 'en' ? 'discount ' : 'خصم ') + money(t.discount, lang));
    }
    L.push((lang === 'en' ? 'Delivery: ' : 'التوصيل: ') + (t.delivery === 0 ? (lang === 'en' ? 'free' : 'مجاني') : money(t.delivery, lang)));
    L.push((lang === 'en' ? 'Total: ' : 'الإجمالي: ') + money(t.total, lang));
    return L.join('\n');
  }

  function frame() {
    var el = document.getElementById(FRAME_ID);
    if (!el) {
      el = document.createElement('iframe');
      el.id = FRAME_ID;
      el.name = FRAME_ID;
      el.title = '';
      el.setAttribute('aria-hidden', 'true');
      el.style.cssText = 'position:absolute;width:0;height:0;border:0;opacity:0;pointer-events:none';
      document.body.appendChild(el);
    }
    return el;
  }

  /* Fire-and-forget: a failure here never affects the customer's order. */
  function submit(order) {
    if (!ready() || !order) return false;
    var c = cfg(), f = fields();
    var cust = order.customer || {};
    var t = order.totals || {};

    var values = {
      code: order.id || '',
      name: cust.name || '',
      phone: cust.phone || '',
      address: cust.address || '',
      area: cust.location || '',
      items: itemsText(order),
      total: String(t.total == null ? '' : t.total),
      promo: (order.promo && order.promo.code) || '',
      notes: cust.notes || ''
    };

    try {
      frame();
      var form = document.createElement('form');
      form.action = c.formUrl;
      form.method = 'POST';
      form.target = FRAME_ID;
      form.style.display = 'none';

      Object.keys(values).forEach(function (k) {
        var entry = f[k];
        if (!entry) return;
        var input = document.createElement('input');
        input.type = 'hidden';
        input.name = entry;
        input.value = values[k];
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
      setTimeout(function () { if (form.parentNode) form.parentNode.removeChild(form); }, 4000);
      return true;
    } catch (e) {
      return false;
    }
  }

  return { ready: ready, submit: submit, itemsText: itemsText };
})();
