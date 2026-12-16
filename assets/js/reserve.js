/* ============================================================================
   FLAME HOUSE — TABLE RESERVATION
   ----------------------------------------------------------------------------
   الفورم بيتحقق من البيانات، وبعد كده بيبعت الحجز على واتساب المطعم برسالة
   فيها كل التفاصيل. لو Google Form متفعّل في data.js، الحجز بيتسجل فيه كمان.
   مفيش سيرفر: مفيش تخزين على الموقع نفسه.
   ========================================================================== */
(function () {
  'use strict';

  var D = window.FH || {};
  var R = D.reserve || {};
  var C = D.contact || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var LS_LANG = 'fh_lang';
  var lang = 'ar';
  try { lang = localStorage.getItem(LS_LANG) === 'en' ? 'en' : 'ar'; } catch (e) {}

  var T = {
    ar: {
      docTitle: 'احجز طاولة — FLAME HOUSE',
      navHome: 'الرئيسية', navMenu: 'المنيو', navDeals: 'العروض', navGallery: 'الصور',
      navContact: 'اتصل بنا', navReserve: 'احجز طاولة', navOrders: 'أوردراتك',
      kicker: 'تعالى قعد معانا',
      title: 'احجز طاولتك',
      sub: 'اختار اليوم والوقت وعدد الأفراد، وإحنا بنأكدلك الحجز على واتساب في دقايق.',
      formTitle: 'بيانات الحجز',
      lName: 'الاسم', lPhone: 'رقم الموبايل', lDate: 'التاريخ',
      lTimeRange: 'زمن الحجز', lTimeFrom: 'من', lTimeTo: 'إلى',
      lGuests: 'عدد الأفراد', lSeating: 'مكان القعدة', lNotes: 'ملاحظات (اختياري)',
      phName: 'اسمك', phNotes: 'عيد ميلاد، ترابيزة بعيدة عن الباب...',
      submit: 'أكد الحجز', waAlt: 'احجز على واتساب',
      demoTag: 'نسخة تجريبية:',
      demoBanner: 'الموقع ده نموذج عرض. الحجز بيوصل على واتساب المطعم وبيتسجل في فورم صاحبه، والتأكيد بييجي من المطعم.',
      doneTitle: 'الحجز جاهز يتبعت',
      doneSub: 'فتحنا واتساب في تاب جديد برسالة فيها كل تفاصيل الحجز. دوس إرسال هناك وهنأكدلك على طول. لو مفتحش، استخدم الزرار اللي تحت.',
      waSend: 'ابعت الحجز على واتساب', again: 'حجز تاني',
      infoTitle: 'معلومات تفيدك', lHours: 'مواعيد العمل', lPlace: 'المكان',
      infoNote: 'الحجز بيوصلنا على واتساب، وبنأكدلك في خلال دقايق. لو الترابيزة مش متاحة هنقترحلك أقرب وقت.',
      seeMenu: 'شوف المنيو',
      errName: 'اكتب اسمك', errPhone: 'اكتب رقم موبايل صحيح (11 رقم بيبدأ بـ 01)',
      errDate: 'اختار يوم الحجز', errPast: 'اختار يوم من النهاردة ورايح', errTime: 'اختار الوقت',
      errTimeClosed: 'الوقت ده بره مواعيد الحجز',
      errTimeFrom: 'اختار وقت البداية', errTimeTo: 'اختار وقت النهاية',
      errRange: 'وقت النهاية لازم يكون بعد وقت البداية',
      tHint: 'الحجز من {from} لـ {to} — اختار أي وقت بينهم',
      pick: 'اختار',
      seatingIn: 'جوه', seatingOut: 'بره (في الهوا)', seatingAny: 'مش فارقة',
      waIntro: 'حجز طاولة جديد من موقع FLAME HOUSE',
      waName: 'الاسم', waPhone: 'الموبايل', waDate: 'التاريخ', waTime: 'الوقت',
      waGuests: 'عدد الأفراد', waSeating: 'مكان القعدة', waNotes: 'ملاحظات',
      dayNames: ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'],
      am: 'ص', pm: 'م'
    },
    en: {
      docTitle: 'Book a table — FLAME HOUSE',
      navHome: 'Home', navMenu: 'Menu', navDeals: 'Deals', navGallery: 'Gallery',
      navContact: 'Contact', navReserve: 'Book a table', navOrders: 'Your orders',
      kicker: 'Come sit with us',
      title: 'Book your table',
      sub: 'Pick the day, the time and how many of you, and we confirm on WhatsApp within minutes.',
      formTitle: 'Booking details',
      lName: 'Name', lPhone: 'Phone number', lDate: 'Date',
      lTimeRange: 'Booking time', lTimeFrom: 'From', lTimeTo: 'To',
      lGuests: 'Guests', lSeating: 'Seating', lNotes: 'Notes (optional)',
      phName: 'Your name', phNotes: 'Birthday, a table away from the door...',
      submit: 'Confirm booking', waAlt: 'Book on WhatsApp',
      demoTag: 'Demo build:',
      demoBanner: 'This site is a demo template. The booking goes to the restaurant on WhatsApp and is recorded in the owner form; the confirmation comes from the restaurant.',
      doneTitle: 'Your booking is ready to send',
      doneSub: 'We opened WhatsApp in a new tab with all your booking details. Press send there and we will confirm right away. If it did not open, use the button below.',
      waSend: 'Send the booking on WhatsApp', again: 'Book another table',
      infoTitle: 'Good to know', lHours: 'Opening hours', lPlace: 'Where',
      infoNote: 'Bookings reach us on WhatsApp and we confirm within minutes. If the table is taken we will suggest the nearest time.',
      seeMenu: 'See the menu',
      errName: 'Enter your name', errPhone: 'Enter a valid phone (11 digits starting 01)',
      errDate: 'Pick a day', errPast: 'Pick today or a later day', errTime: 'Pick a time',
      errTimeClosed: 'That time is outside booking hours',
      errTimeFrom: 'Pick a start time', errTimeTo: 'Pick an end time',
      errRange: 'The end time has to be after the start time',
      tHint: 'Bookings from {from} to {to} — pick any time between them',
      pick: 'Choose',
      seatingIn: 'Indoors', seatingOut: 'Outdoors', seatingAny: 'No preference',
      waIntro: 'New table booking from the FLAME HOUSE website',
      waName: 'Name', waPhone: 'Phone', waDate: 'Date', waTime: 'Time',
      waGuests: 'Guests', waSeating: 'Seating', waNotes: 'Notes',
      dayNames: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      am: 'AM', pm: 'PM'
    }
  };

  function t(k) { return (T[lang] && T[lang][k] != null) ? T[lang][k] : k; }
  function arTxt(a, b) { return lang === 'ar' ? (a || b || '') : (b || a || ''); }

  /* ---------------------------------------------------------------- helpers */
  function hm(v) {
    var p = String(v || '').split(':');
    return { h: Number(p[0]) || 0, m: Number(p[1]) || 0 };
  }
  function fmtTime(v) {
    var o = hm(v);
    var h12 = o.h % 12; if (h12 === 0) h12 = 12;
    var mm = (o.m < 10 ? '0' : '') + o.m;
    return h12 + ':' + mm + ' ' + (o.h < 12 ? t('am') : t('pm'));
  }
  function fmtDate(iso) {
    if (!iso) return '';
    var p = iso.split('-');
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return t('dayNames')[d.getDay()] + ' ' + p[2] + '/' + p[1] + '/' + p[0];
  }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function waNumber() { return String(C.whatsapp || '').replace(/[^0-9]/g, ''); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ------------------------------------------------------------------ i18n */
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('docTitle');
    $$('[data-t]').forEach(function (el) {
      var k = el.getAttribute('data-t');
      var v = t(k);
      if (v != null && typeof v === 'string') el.textContent = v;
    });
    $$('[data-tp]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-tp'))); });
    var fEl = $('#rsTimeFrom'), tEl = $('#rsTimeTo');
    if (fEl) fEl.setAttribute('aria-label', t('lTimeFrom'));
    if (tEl) tEl.setAttribute('aria-label', t('lTimeTo'));
    $$('.lang-switch__opt').forEach(function (o) {
      o.classList.toggle('is-active', o.getAttribute('data-lang') === lang);
    });
    buildSelects();
    updateTimeHint();
    fillInfo();
    updateWaLink();
  }

  /* --------------------------------------------------------------- selects */
  function buildSelects() {
    /* الوقت بقى حر (input type=time) — مفيش ليستة مواعيد جاهزة هنا */

    var gSel = $('#rsGuests');
    var prevG = gSel.value;
    var max = Number(R.maxParty) || 12;
    var opts = '<option value="">' + t('pick') + '</option>';
    for (var i = 1; i <= max; i++) {
      opts += '<option value="' + i + '">' + i + ' ' + (i === 1 ? (lang === 'ar' ? 'فرد' : 'guest') : (lang === 'ar' ? 'أفراد' : 'guests')) + '</option>';
    }
    gSel.innerHTML = opts;
    if (prevG) gSel.value = prevG;

    var sSel = $('#rsSeating');
    var prevS = sSel.value;
    sSel.innerHTML = '<option value="in">' + t('seatingIn') + '</option>' +
      '<option value="out">' + t('seatingOut') + '</option>' +
      '<option value="any">' + t('seatingAny') + '</option>';
    if (prevS) sSel.value = prevS;
  }

  function seatingLabel(v) {
    return v === 'out' ? t('seatingOut') : v === 'in' ? t('seatingIn') : t('seatingAny');
  }

  /* ------------------------------------------------------------------ info */
  function fillInfo() {
    var hours = (lang === 'ar' ? C.hours_ar : C.hours_en) || [];
    var el = $('#rsHours');
    if (el) el.textContent = hours.join(' • ');
    var pl = $('#rsPhoneLink');
    if (pl) { pl.textContent = C.phone || ''; pl.href = 'tel:' + String(C.phone || '').replace(/\s/g, ''); }
    var ad = $('#rsAddress');
    if (ad) ad.textContent = arTxt(C.address_ar, C.address_en);
    var note = $('#rsNote');
    if (note) note.textContent = arTxt(R.note_ar, R.note_en);
  }

  /* -------------------------------------------------------------- whatsapp */
  function booking() {
    return {
      name: ($('#rsName').value || '').trim(),
      phone: ($('#rsPhone').value || '').trim(),
      date: $('#rsDate').value,
      timeFrom: $('#rsTimeFrom').value,
      timeTo: $('#rsTimeTo').value,
      guests: $('#rsGuests').value,
      seating: $('#rsSeating').value,
      notes: ($('#rsNotes').value || '').trim()
    };
  }

  function messageFor(b) {
    var lines = [
      t('waIntro'), '',
      t('waName') + ': ' + b.name,
      t('waPhone') + ': ' + b.phone,
      t('waDate') + ': ' + fmtDate(b.date),
      t('waTime') + ': ' + t('lTimeFrom') + ' ' + fmtTime(b.timeFrom) + ' ' + t('lTimeTo') + ' ' + fmtTime(b.timeTo),
      t('waGuests') + ': ' + b.guests,
      t('waSeating') + ': ' + seatingLabel(b.seating)
    ];
    if (b.notes) lines.push(t('waNotes') + ': ' + b.notes);
    return lines.join('\n');
  }

  function waUrl(b) {
    return 'https://wa.me/' + waNumber() + '?text=' + encodeURIComponent(messageFor(b));
  }

  function updateWaLink() {
    var a = $('#rsWa');
    if (a) a.href = 'https://wa.me/' + waNumber() + '?text=' + encodeURIComponent(t('waIntro'));
  }

  /* -------------------------------------------------------------- hours
     العميل بيختار الوقت اللي هو عايزه بالدقيقة، والحجز بيتقبل طول ما الوقت جوه
     مواعيد المطعم. الحدود دي في data.js (reserve.openFrom/openTo والجمعة لوحدها). */
  function hoursRule() {
    var r = R || {};
    return {
      from: r.openFrom || '11:00', to: r.openTo || '02:00',
      friFrom: r.fridayFrom || r.openFrom || '13:00', friTo: r.fridayTo || r.openTo || '03:00'
    };
  }
  function mins(v) { var o = hm(v); return o.h * 60 + o.m; }
  function windowFor(iso) {
    var w = hoursRule(), fri = false;
    if (iso) {
      var p = String(iso).split('-');
      fri = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2])).getDay() === 5;
    }
    return { from: fri ? w.friFrom : w.from, to: fri ? w.friTo : w.to };
  }
  function withinHours(iso, v) {
    if (!v) return false;
    var w = windowFor(iso), x = mins(v), a = mins(w.from), b = mins(w.to);
    if (a === b) return true;
    return b > a ? (x >= a && x <= b) : (x >= a || x <= b);
  }
  function updateTimeHint() {
    var el = document.querySelector('.rs-hint');
    if (!el) return;
    var d = $('#rsDate');
    var w = windowFor(d && d.value ? d.value : todayISO());
    el.textContent = t('tHint').replace('{from}', fmtTime(w.from)).replace('{to}', fmtTime(w.to));
  }
  function closedMsg() { return t('errTimeClosed'); }
  /* وقت النهاية لازم يكون بعد البداية. لو مواعيد المطعم بتعدي نص الليل
     (زي 11 الصبح — 2 بعد نص الليل) يبقى مسموح بالحجز اللي بيعدي نص الليل كمان. */
  function rangeOk(iso, fromV, toV) {
    if (!fromV || !toV) return true;
    var a = mins(fromV), b = mins(toV);
    if (b > a) return true;
    var w = windowFor(iso);
    if (mins(w.to) > mins(w.from)) return false;
    return (b + 1440 - a) <= 12 * 60;
  }

  /* ------------------------------------------------------------ validation */
  function setErr(id, msg) {
    var el = $(id);
    if (el) el.textContent = msg || '';
    var input = { '#eName': '#rsName', '#ePhone': '#rsPhone', '#eDate': '#rsDate',
      '#eTimeFrom': '#rsTimeFrom', '#eTimeTo': '#rsTimeTo' }[id];
    if (input) $(input).classList.toggle('is-bad', !!msg);
    /* الوقت من/إلى جوه خانه واحدة، فالإطار الأحمر بيتحط على الخانه كلها */
    var box = document.querySelector('.rs-range');
    if (box) box.classList.toggle('is-bad', !!document.querySelector('.rs-range input.is-bad'));
  }

  function validate(b) {
    var ok = true;
    if (b.name.length < 3) { setErr('#eName', t('errName')); ok = false; } else setErr('#eName', '');
    if (!/^01[0-9]{9}$/.test(b.phone.replace(/[\s-]/g, ''))) { setErr('#ePhone', t('errPhone')); ok = false; } else setErr('#ePhone', '');
    if (!b.date) { setErr('#eDate', t('errDate')); ok = false; }
    else if (b.date < todayISO()) { setErr('#eDate', t('errPast')); ok = false; }
    else setErr('#eDate', '');
    if (!b.timeFrom) { setErr('#eTimeFrom', t('errTimeFrom')); ok = false; }
    else if (!withinHours(b.date, b.timeFrom)) { setErr('#eTimeFrom', closedMsg()); ok = false; }
    else setErr('#eTimeFrom', '');
    if (!b.timeTo) { setErr('#eTimeTo', t('errTimeTo')); ok = false; }
    else if (!withinHours(b.date, b.timeTo)) { setErr('#eTimeTo', closedMsg()); ok = false; }
    else if (b.timeFrom && !rangeOk(b.date, b.timeFrom, b.timeTo)) { setErr('#eTimeTo', t('errRange')); ok = false; }
    else setErr('#eTimeTo', '');
    return ok;
  }

  /* -------------------------------------------------------- google form post */
  /* A static page cannot read a form response and must not depend on CORS, so
     the booking is posted into a hidden iframe, exactly like the order mirror.
     Each question type needs its own shape: a date question wants
     _year/_month/_day, a time question wants _hour/_minute, and a multiple
     choice only accepts the exact text of one of its options. */
  var RS_FRAME = 'fhReserveSink';

  function sink() {
    var el = document.getElementById(RS_FRAME);
    if (!el) {
      el = document.createElement('iframe');
      el.id = RS_FRAME;
      el.name = RS_FRAME;
      el.title = '';
      el.setAttribute('aria-hidden', 'true');
      el.style.cssText = 'position:absolute;width:0;height:0;border:0;opacity:0;pointer-events:none';
      document.body.appendChild(el);
    }
    return el;
  }

  function postToForm(b) {
    var f = (R.form || {});
    if (!f.enabled || !f.formUrl) return false;
    var map = f.fields || {};
    var pairs = [];
    function add(entry, value) {
      if (!entry || value == null || value === '') return;
      pairs.push([entry, String(value)]);
    }

    add(map.name, b.name);
    add(map.phone, String(b.phone).replace(/[\s-]/g, ''));

    if (map.date && b.date) {
      var d = String(b.date).split('-');
      add(map.date + '_year', d[0]);
      add(map.date + '_month', String(Number(d[1])));
      add(map.date + '_day', String(Number(d[2])));
    }
    /* فورم جوجل فيه سؤال وقت واحد، فبياخد وقت البداية، والمدى كله بيروح في
       الملاحظات عشان صاحب المطعم يشوف من وإلى. */
    if (map.time && b.timeFrom) {
      var tm = String(b.timeFrom).split(':');
      add(map.time + '_hour', String(Number(tm[0])));
      add(map.time + '_minute', String(Number(tm[1])));
    }
    /* الفورم بياخد عدد الأفراد من اختيارات جاهزة. لو العدد مش من ضمنها بنحطه في
       الملاحظات بدل ما الفورم يرفض الحجز كله — والملاحظات سؤال مطلوب فبتوصل
       دايمًا. (راجع التقرير: الفورم فيه اختيارات 1-5 بس.) */
    var guestsInNotes = '';
    if (map.guests && b.guests) {
      var g = String(b.guests);
      var choices = f.guestChoices || [];
      if (!choices.length || choices.indexOf(g) > -1) add(map.guests, g);
      else guestsInNotes = (lang === 'ar' ? 'عدد الأفراد: ' : 'Guests: ') + g;
    }
    add(map.seating, seatingLabel(b.seating));
    /* الملاحظات سؤال مطلوب في الفورم، فلو العميل سابها فاضية بنبعت كلمة واضحة
       بدل ما الفورم يرفض الحجز كله */
    var noteParts = [];
    if (b.timeFrom && b.timeTo) {
      noteParts.push((lang === 'ar' ? 'من ' : 'From ') + fmtTime(b.timeFrom) +
        (lang === 'ar' ? ' إلى ' : ' to ') + fmtTime(b.timeTo));
    }
    if (guestsInNotes) noteParts.push(guestsInNotes);
    if (b.notes) noteParts.push(b.notes);
    add(map.notes, noteParts.length ? noteParts.join(' — ') : (lang === 'ar' ? 'لا ملاحظات' : 'No notes'));

    if (!pairs.length) return false;
    try {
      sink();
      var form = document.createElement('form');
      form.action = f.formUrl;
      form.method = 'POST';
      form.target = RS_FRAME;
      form.style.display = 'none';
      pairs.forEach(function (p) {
        var input = document.createElement('input');
        input.type = 'hidden';
        input.name = p[0];
        input.value = p[1];
        form.appendChild(input);
      });
      document.body.appendChild(form);
      form.submit();
      setTimeout(function () { if (form.parentNode) form.parentNode.removeChild(form); }, 4000);
      return true;
    } catch (e) { return false; }
  }

  /* ----------------------------------------------------------------- submit */
  function onSubmit(e) {
    e.preventDefault();
    var b = booking();
    if (!validate(b)) {
      var firstBad = $('#rsForm .is-bad');
      if (firstBad) firstBad.focus();
      return;
    }
    postToForm(b);
    var url = waUrl(b);
    var win = null;
    try { win = window.open(url, '_blank'); } catch (err) { win = null; }

    var sum = $('#rsSummary');
    if (sum) {
      sum.innerHTML = '<ul class="rs-sum-list">' +
        '<li><b>' + t('waName') + ':</b> ' + esc(b.name) + '</li>' +
        '<li><b>' + t('waPhone') + ':</b> <span dir="ltr">' + esc(b.phone) + '</span></li>' +
        '<li><b>' + t('waDate') + ':</b> ' + fmtDate(b.date) + '</li>' +
        '<li><b>' + t('waTime') + ':</b> ' + t('lTimeFrom') + ' ' + fmtTime(b.timeFrom) + ' ' + t('lTimeTo') + ' ' + fmtTime(b.timeTo) + '</li>' +
        '<li><b>' + t('waGuests') + ':</b> ' + b.guests + '</li>' +
        '<li><b>' + t('waSeating') + ':</b> ' + seatingLabel(b.seating) + '</li>' +
        (b.notes ? '<li><b>' + t('waNotes') + ':</b> ' + esc(b.notes) + '</li>' : '') +
        '</ul>';
    }
    var w2 = $('#rsWa2');
    if (w2) w2.href = url;
    $('#rsForm').hidden = true;
    $('#rsDone').hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* -------------------------------------------------------------- cart badge */
  function cartBadge() {
    var n = 0;
    try {
      var cart = JSON.parse(localStorage.getItem('fh_cart_v1') || '[]');
      (cart || []).forEach(function (i) { n += Number(i.qty) || 0; });
    } catch (e) {}
    $$('.cart-btn__count').forEach(function (el) { el.textContent = n; el.hidden = n === 0; });
  }

  /* ------------------------------------------------------------------- boot */
  function boot() {
    var dateEl = $('#rsDate');
    if (dateEl) dateEl.min = todayISO();
    if (dateEl) dateEl.addEventListener('change', updateTimeHint);
    /* أول ما العميل يعدّل الوقت أو التاريخ بنشيل رسالة الخطأ القديمة */
    [['#rsTimeFrom', '#eTimeFrom'], ['#rsTimeTo', '#eTimeTo'], ['#rsDate', '#eDate']].forEach(function (pair) {
      var el = $(pair[0]);
      if (!el) return;
      var clear = function () { setErr(pair[1], ''); };
      el.addEventListener('input', clear);
      el.addEventListener('change', clear);
    });
    applyLang();
    cartBadge();

    $('#rsForm').addEventListener('submit', onSubmit);
    $('#rsAgain').addEventListener('click', function () {
      $('#rsDone').hidden = true;
      $('#rsForm').hidden = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    $('#langSwitch').addEventListener('click', function (e) {
      var opt = e.target.closest('.lang-switch__opt');
      var next = opt ? opt.getAttribute('data-lang') : (lang === 'ar' ? 'en' : 'ar');
      if (next === lang) return;
      lang = next;
      try { localStorage.setItem(LS_LANG, lang); } catch (err) {}
      applyLang();
    });

    var burger = $('#burger'), navLinks = $('#navLinks');
    if (burger && navLinks) {
      burger.addEventListener('click', function () {
        var open = navLinks.classList.toggle('is-open');
        burger.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      navLinks.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') {
          navLinks.classList.remove('is-open');
          burger.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
