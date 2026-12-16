/* ============================================================================
   FLAME HOUSE — saved edits from the dashboard
   ----------------------------------------------------------------------------
   لوحة التحكم بتحفظ التعديلات على الجهاز ده في localStorage تحت اسم fh_data_v1.
   الملف ده بيدمجها فوق data.js قبل ما باقي الموقع يشتغل، فالجهاز اللي اتعمل
   عليه التعديل بيشوف النسخة المعدّلة، وأي زائر تاني بيشوف data.js زي ما هي.

   Edits made in the dashboard are stored on this device and merged over data.js here.
   A visitor with no saved edits sees data.js exactly as deployed.
   ========================================================================== */
(function () {
  'use strict';

  var KEY = 'fh_data_v1';
  var base = window.FH || {};
  var saved = null;

  try {
    var raw = localStorage.getItem(KEY);
    if (raw) saved = JSON.parse(raw);
  } catch (e) { saved = null; }

  if (saved && typeof saved === 'object') {
    var merged = {};
    Object.keys(base).forEach(function (k) { merged[k] = base[k]; });
    Object.keys(saved).forEach(function (k) {
      var v = saved[k];
      if (v === null || v === undefined) return;
      merged[k] = v;
    });
    /* objects that must keep every key from data.js even if an older edit
       only stored some of them */
    ['brand', 'contact', 'order', 'orderForm', 'seo', 'reserve', 'signature', 'zones', 'party', 'upsell', 'referral', 'faq'].forEach(function (k) {
      if (saved[k] && base[k]) merged[k] = Object.assign({}, base[k], saved[k]);
    });
    if (saved.contact && base.contact) {
      merged.contact = Object.assign({}, base.contact, saved.contact);
      if (saved.contact.hours && base.contact.hours) {
        merged.contact.hours = Object.assign({}, base.contact.hours, saved.contact.hours);
      }
    }
    ['products', 'categories', 'deals', 'extras', 'reviews', 'gallery', 'stats'].forEach(function (k) {
      if (!Array.isArray(merged[k])) merged[k] = base[k] || [];
    });
    window.FH = merged;
    window.FH_EDITED = true;
  }
})();
