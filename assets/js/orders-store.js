/* ============================================================================
   FLAME HOUSE — ORDER STORE  /  مصدر بيانات الأوردرات
   ----------------------------------------------------------------------------
   The orders page never touches storage directly: it asks this store, so the
   data source can be swapped in one file without touching the page.
   صفحة الأوردرات مش بتقرا من التخزين مباشرة: بتسأل الملف ده، فتغيير المصدر
   بيحصل هنا بس.

   TODAY / دلوقتي:
   Every order placed on this device is saved by the site at checkout
   (localStorage key below) and the page reads those.

   LATER, WITH A REAL BACKEND / لو بقى فيه سيرفر بعدين:
   Replace list() with a network call and keep the same shape. The contract the
   site would use, kept here so it is not lost:

     WRITE  POST <endpoint>  JSON
     {
       "key": "<WRITE_KEY>",          // spam guard only, it is visible in the page
       "code": "FH-XXXXX",
       "createdAt": "ISO 8601 with offset",
       "name": "...", "phone": "...", "address": "...", "area": "...", "notes": "...",
       "lang": "ar" | "en",
       "items": [ { "name": "...", "qty": 2, "price": 75 } ],
       "subtotal": 150, "promo": "ABDALLAH", "discount": 7.5, "delivery": 25, "total": 167.5
     }
     Response: { ok: true, code: "..." } | { ok: false, error: "..." }

     READ   GET <endpoint>?key=<READ_KEY>
     Response: { ok: true, orders: [ { "كود الأوردر": "...", "التاريخ": "...", ... } ] }
     The READ_KEY must never appear in the page: the page would ask for it once
     and keep it in the browser. The WRITE_KEY is never a read credential.

   Both paths must stay optional: a failed write never blocks checkout and
   never blocks the WhatsApp hand-off.

   ORDER SHAPE (what list() returns):
   {
     id: "FH-XXXXXX", at: "2026-12-11T15:12:00.000Z",
     customer: { name, phone, address, location, notes },
     items: [ { name, en, qty, unit, extras, note } ],
     totals: { subtotal, discount, delivery, total },
     promo: { code, type, value } | null,
     payment: "cod", status: "demo-not-sent"
   }
   ============================================================================ */
window.OrderStore = (function () {
  var KEY = 'fh_orders_v1';

  function readLocal() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(v) ? v : [];
    } catch (e) {
      return [];
    }
  }

  return {
    source: 'local',
    storageKey: KEY,
    /* Returns a Promise so a network source drops in without touching the page. */
    list: function () {
      return Promise.resolve(readLocal());
    }
  };
})();
