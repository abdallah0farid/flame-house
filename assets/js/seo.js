/* ============================================================================
   FLAME HOUSE — structured data (schema.org Restaurant)
   ----------------------------------------------------------------------------
   بيقرا من data.js ويبني بيانات المطعم اللي جوجل بيستخدمها: الاسم، العنوان،
   التليفون، المواعيد، المنيو بالأسعار، والتقييم. أي تعديل في لوحة التحكم
   بيظهر هنا على طول.
   ========================================================================== */
(function () {
  'use strict';
  var D = window.FH;
  if (!D) return;

  var DAY = { sun: 'Sunday', mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday' };
  var base = (D.seo && D.seo.url) || 'https://flame-house.surge.sh/';
  var lang = (function () {
    try { if (localStorage.getItem('fh_lang') === 'en') return 'en'; } catch (e) {}
    return document.documentElement.lang === 'en' ? 'en' : 'ar';
  })();

  function abs(u) {
    if (!u) return base + 'assets/img/og-flame-house.jpg';
    if (/^https?:/i.test(u)) return u;
    return base + String(u).replace(/^\.?\//, '');
  }

  function hours() {
    var out = [];
    var week = (D.contact && D.contact.hours && D.contact.hours.week) || {};
    Object.keys(DAY).forEach(function (k) {
      var r = week[k];
      if (!r || !r[0] || !r[1]) return;
      out.push({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'https://schema.org/' + DAY[k],
        opens: r[0],
        closes: (r[1] > r[0]) ? r[1] : '23:59'
      });
    });
    return out;
  }

  function menu() {
    var sections = (D.categories || []).map(function (c) {
      var items = (D.products || []).filter(function (p) { return p.cat === c.id; }).map(function (p) {
        var it = {
          '@type': 'MenuItem',
          name: lang === 'ar' ? p.ar : p.en,
          description: lang === 'ar' ? (p.desc_ar || p.desc_en) : (p.desc_en || p.desc_ar),
          offers: { '@type': 'Offer', price: String(p.price), priceCurrency: 'EGP' }
        };
        if (p.img) it.image = abs(p.img);
        return it;
      });
      if (!items.length) return null;
      return { '@type': 'MenuSection', name: lang === 'ar' ? c.ar : c.en, hasMenuItem: items };
    }).filter(Boolean);

    var deals = (D.deals || []).map(function (d) {
      return {
        '@type': 'MenuItem',
        name: lang === 'ar' ? d.ar : d.en,
        description: lang === 'ar' ? d.desc_ar : d.desc_en,
        offers: { '@type': 'Offer', price: String(d.price), priceCurrency: 'EGP' }
      };
    });
    if (deals.length) sections.push({ '@type': 'MenuSection', name: lang === 'ar' ? 'العروض' : 'Deals', hasMenuItem: deals });

    return { '@type': 'Menu', name: lang === 'ar' ? 'منيو فليم هاوس' : 'FLAME HOUSE Menu', hasMenuSection: sections };
  }

  function rating() {
    var rs = D.reviews || [];
    if (!rs.length) return null;
    var sum = rs.reduce(function (a, r) { return a + (Number(r.rating) || 0); }, 0);
    var avg = Math.round((sum / rs.length) * 10) / 10;
    return { '@type': 'AggregateRating', ratingValue: String(avg), reviewCount: String(rs.length), bestRating: '5', worstRating: '1' };
  }

  function build() {
    var s = D.seo || {};
    var o = {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: D.brand.name_en,
      alternateName: D.brand.name_ar,
      url: base,
      image: [abs('assets/img/og-flame-house.jpg'), abs('assets/img/hero-shawarma.webp')],
      logo: abs('assets/img/favicon.svg'),
      description: lang === 'ar' ? D.brand.heroText_ar : D.brand.heroText_en,
      telephone: (D.contact.phone || '').replace(/\s+/g, ''),
      priceRange: s.priceRange || 'EGP 50-500',
      currenciesAccepted: 'EGP',
      paymentAccepted: 'Cash',
      servesCuisine: lang === 'ar' ? s.cuisine_ar : s.cuisine_en,
      acceptsReservations: (D.reserve && D.reserve.enabled) ? 'True' : 'False',
      address: {
        '@type': 'PostalAddress',
        addressLocality: lang === 'ar' ? s.city_ar : s.city_en,
        addressRegion: lang === 'ar' ? s.region_ar : s.region_en,
        addressCountry: s.country || 'EG'
      },
      openingHoursSpecification: hours(),
      hasMenu: menu()
    };
    var r = rating();
    if (r) o.aggregateRating = r;
    return o;
  }

  function paint() {
    var el = document.getElementById('ldRestaurant');
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = 'ldRestaurant';
      document.head.appendChild(el);
    }
    try { el.textContent = JSON.stringify(build()); } catch (e) {}
  }

  paint();
  window.FH_SEO = { paint: paint, build: build };
})();
