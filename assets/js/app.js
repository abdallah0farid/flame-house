/* ============================================================================
   FLAME HOUSE — app logic
   كل النصوص والبيانات في data.js. الملف ده بيدير الواجهة والسلة والطلب.
   ----------------------------------------------------------------------------
   WHAT WORKS WITHOUT A BACKEND:
   - menu browsing, search, sort, filters, product modal, extras
   - cart with localStorage persistence, promo codes, totals
   - checkout validation and a real WhatsApp order hand-off (wa.me)
   WHAT NEEDS A REAL INTEGRATION (see README):
   - server-side order storage, stock/pricing authority, online card payment,
     SMS/email confirmation, order tracking, Google Maps embed key
   ========================================================================== */
(function () {
  'use strict';

  var D = window.FH;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ------------------------------------------------------------------ i18n */
  var T = {
    ar: {
      brand: 'FLAME HOUSE', brandSub: 'GRILL & SHAWARMA',
      makerCredit: 'تصميم وتطوير',
      openNow: 'مفتوح دلوقتي', closedNow: 'مقفول دلوقتي', untilClose: 'لحد', opensAt: 'بيفتح',
      todayKicker: 'عرض النهاردة', todayEnds: 'ينتهي بعد', todaySave: 'توفير',
      revScoreLabel: 'من تقييمات العملاء', revOrder: 'طلب',
      navHome: 'الرئيسية', navMenu: 'المنيو', navDeals: 'العروض', navAbout: 'من نحن', navGallery: 'الصور', navContact: 'اتصل بنا', navReserve: 'احجز طاولة', navOrders: 'أوردراتك', navAdmin: 'لوحة التحكم',
      shareSite: 'شارك الموقع', shareTitle: 'شارك الموقع',
      loyTitle: 'كارت الولاء', loyUse: 'استخدم مكافأتك — خصم {p}%', loyUsed: 'المكافأة شغالة ✓', loyDiscount: 'خصم المكافأة',
      priceLabel: 'السعر', priceAll: 'كل الأسعار', price1: 'أقل من 60', price2: '60 — 120', price3: '120 — 200', price4: 'أكثر من 200',
      spicyOnly: 'حار بس', mostOrdered: 'الأكثر طلباً', waTable: 'الترابيزة', tableWord: 'ترابيزة',
      themeToLight: 'الوضع النهاري', themeToDark: 'الوضع الليلي', shareSub: 'ابعت اللينك لحد تحبه، وهيفتح على طول.', shareWa: 'واتساب', shareCopy: 'انسخ اللينك', shareText: 'شوف فليم هاوس — شاورما وبرجر ومشويات على الفحم.', linkCopied: 'اللينك اتنسخ', copyFailed: 'مقدرتش أنسخ، اختار اللينك بإيدك', fabOrdersLong: 'أوردراتك السابقة', fabOrdersShort: 'أوردراتك',
      heroEyebrow: 'مشويات على الفحم • بنحضّرها طازة كل يوم', tagline: 'طعم مختلف.. تجربة متتكررش',
      heroText: 'نكهات مشوية ووجبات طازة بتتحضر بحب ومن أجود المكونات.',
      ctaMenu: 'EXPLORE MENU', ctaOrder: 'ORDER NOW',
      badgeMin: 'دقيقة توصيل', badgeRate: 'تقييم العملاء', badgeFresh: 'طازة كل يوم', scroll: 'اسحب لتحت',
      kickerCategories: 'منيو فليم هاوس', categoriesTitle: 'EXPLORE OUR MENU', categoriesSub: 'كل لقمة ليها حكاية.. اختار مزاجك.',
      kickerMenu: 'المنيو الكامل', menuTitle: 'OUR MENU', menuSub: 'كل الأسعار بالجنيه المصري، والتوصيل بيتحسب في صفحة الطلب.',
      kickerDeals: 'عروض محدودة', dealsTitle: 'MEGA DEALS', dealsSub: 'كومبو كامل بسعر أقل من لو تجيب كل حاجة لوحدها.',
      kickerAbout: 'قصتنا', aboutTitle: 'MORE THAN JUST FOOD',
      aboutText: 'في فليم هاوس إحنا مؤمنين إن الأكل مش مجرد وجبة.. دي تجربة كاملة. من اختيار المكونات الطازة لآخر لمسة في التحضير والتقديم، هدفنا نقدّملك طعم يخليك ترجع تاني.',
      aboutP1: 'فراخ ولحوم بتتتبل عندنا كل يوم', aboutP2: 'بنشوي على الفحم مش على الكهربا',
      aboutP3: 'عيش وخضار طازة كل يوم الصبح', aboutP4: 'تغليف بيحافظ على السخونة',
      sampleNote: 'محتوى تجريبي للعرض.',
      kickerReviews: 'آراء العملاء', reviewsTitle: 'WHAT OUR CUSTOMERS SAY', reviewsSub: 'تقييمات تجريبية للعرض.',
      kickerGallery: 'من المطبخ', galleryTitle: 'THE GALLERY', gallerySub: 'صور للعرض.',
      kickerContact: 'تعالى أو اطلب', contactTitle: 'FIND US',
      addressLabel: 'العنوان', phoneLabel: 'التليفون', hoursLabel: 'مواعيد العمل',
      waOrder: 'اطلب على واتساب', callUs: 'اتصل بينا', reserveBtn: 'احجز طاولة',
      mapNote: 'الخريطة هتظهر هنا قريباً — كلمنا أو ابعتلنا على واتساب لو محتاج توصل.',
      footerAbout: 'شاورما وبرجر ومشويات على الفحم، بتتحضر طازة كل يوم وتوصلك سخنة.',
      footerQuick: 'روابط سريعة', footerCats: 'أقسام المنيو', footerContact: 'تواصل',
      rights: 'كل الحقوق محفوظة.', demoFooter: 'موقع تجريبي — الأسعار وبيانات التواصل للعرض.',
      since: 'HOUSE', yourCart: 'سلة الطلبات',
      /* JS-only */
      all: 'كل الأصناف', bestsellers: 'الأكثر مبيعاً', newArrivals: 'وصل حديثاً', offers: 'عروض',
      promoStripOff: 'خصم', promoStripOn: 'على أوردرك — استخدم الكود', promoStripCopy: 'انسخ الكود', promoCopied: 'الكود اتنسخ — استخدمه في السلة',
      searchPh: 'ابحث عن صنف...', sortLabel: 'ترتيب', sortDefault: 'الترتيب الافتراضي', sortAsc: 'الأرخص أولاً', sortDesc: 'الأغلى أولاً', sortName: 'أبجدي',
      countOne: 'صنف واحد', countMany: 'صنف', results: 'نتيجة',
      noResults: 'مفيش نتايج', noResultsSub: 'جرّب كلمة تانية أو شوف قسم مختلف.', resetFilters: 'رجّع كل الأصناف',
      addToCart: 'أضف للسلة', added: 'تمت الإضافة', from: 'يبدأ من', viewDetails: 'التفاصيل',
      extrasTitle: 'إضافات', notesTitle: 'تعليمات خاصة', notesPh: 'مثال: بدون مخلل، صوص حار زيادة...',
      qty: 'الكمية', addBtn: 'أضف للسلة', bestseller: 'الأكثر مبيعاً', isNew: 'جديد', save: 'خصم',
      subtotal: 'المجموع الفرعي', delivery: 'التوصيل', discount: 'الخصم', total: 'الإجمالي',
      checkout: 'إتمام الطلب', continueShopping: 'كمل تسوق', emptyCart: 'السلة فاضية',
      emptyCartSub: 'اختار حاجة من المنيو وابدأ أوردرك.', browseMenu: 'شوف المنيو',
      promoPh: 'كود الخصم', apply: 'تطبيق', promoInvalid: 'الكود مش صحيح أو مش متاح',
      promoMin: 'الكود ده محتاج أوردر أكبر', freeDelivery: 'توصيل مجاني', deliveryFree: 'التوصيل علينا',
      minOrder: 'أقل قيمة للأوردر', addMore: 'ناقصك', toCheckout: 'للطلب',
      name: 'الاسم بالكامل', phone: 'رقم الموبايل', address: 'العنوان', addressPh: 'الشارع، رقم العمارة، الدور',
      locationDetails: 'تفاصيل المكان', locationPh: 'علامة مميزة، الدور، الشقة...',
      notes: 'ملاحظات على الأوردر', notesPh2: 'أي حاجة تحب تقولها للمطعم؟',
      payment: 'طريقة الدفع', cod: 'الدفع عند الاستلام', codNote: 'بتدفع كاش للمندوب أول ما الأوردر يوصلك.',
      online: 'الدفع أونلاين', onlineNote: 'لسه مش متاح، هيتفعّل قريب.',
      placeOrder: 'تأكيد الطلب', backToCart: 'رجوع للسلة',
      orderPlaced: 'الأوردر جاهز للإرسال', orderPlacedSub: 'فتحنا واتساب في تاب جديد فيه الأوردر كامل. دوس إرسال هناك عشان المطعم يستلم طلبك. لو مش فتح، اضغط «أرسل الأوردر على واتساب» تحت.',
      waAutoBlocked: 'واتساب مش فتح لوحده — اضغط «أرسل الأوردر على واتساب» تحت.',
      orderId: 'رقم الأوردر', sendWa: 'أرسل الأوردر على واتساب', close: 'إغلاق',
      required: 'الحقل ده مطلوب', badPhone: 'اكتب رقم موبايل صحيح (11 رقم يبدأ بـ 01)',
      badName: 'اكتب اسمك بالكامل', badAddress: 'اكتب العنوان بالتفصيل',
      demoBanner: 'الطلب بيتبعت على واتساب المطعم. الدفع أونلاين لسه مش متاح.',
      waIntro: 'أوردر جديد من موقع FLAME HOUSE', waName: 'الاسم', waPhone: 'الموبايل', waAddr: 'العنوان', waNotes: 'ملاحظات',
      waPay: 'الدفع', waTotal: 'الإجمالي', waItems: 'الأصناف',
      cartAdded: 'اتضاف للسلة', cartRemoved: 'اتشال من السلة', favAdded: 'اتضاف للمفضلة', favRemoved: 'اتشال من المفضلة',
      sampleReviews: 'تقييم تجريبي', itemOne: 'صنف', itemMany: 'أصناف',
      upsellLabel: 'كمّل الأوردر', zoneLabel: 'منطقتك', zonePick: 'اختار منطقتك',
      zoneHint: 'اختار منطقتك وهنقولك مصاريف التوصيل ووقت الوصول.',
      zoneEta: 'وقت الوصول',
      refTitle: 'كود الدعوة', refCopy: 'انسخ', refCopied: 'الكود اتنسخ', refApply: 'تطبيق', refClear: 'شيل',
      refPh: 'كود صاحبك', refBad: 'الكود مش مظبوط — شكله FH-XXXX',
      refOwnBad: 'ده كودك انت، ابعتة لصاحبك بدل ما تستخدمه.',
      refUsed: 'الكود ده اتستخدم قبل كده على الجهاز ده.', refDiscount: 'خصم كود الدعوة', refCleared: 'شيلنا كود الدعوة',
      partyPeople: 'عدد الأفراد', partySandwiches: 'سندوتش', partyPlatters: 'طبق مشويات',
      partyEstimate: 'التقدير', partySend: 'ابعت الطلب على واتساب',
      partyWaIntro: 'عايز أطلب لعزومة',
      waZone: 'المنطقة', waRef: 'كود الدعوة',
      menuPdf: 'حمّل المنيو PDF',
      partyKicker: 'حاسبة العزومات', partySub: 'اكتب عدد الأفراد وإحنا نحسبلك الكمية والتقدير.',
      faqKicker: 'أسئلة متكررة', faqSub: 'أكتر حاجات بيسألوا عنها.',
      navParty: 'حاسبة العزومات', navFaq: 'أسئلة متكررة', navKit: 'كيت السوشيال',
      editOrder: 'عدّل الطلب', qtyLabel: 'كمية'
    },
    en: {
      brand: 'FLAME HOUSE', brandSub: 'GRILL & SHAWARMA',
      makerCredit: 'Designed & built by',
      openNow: 'Open now', closedNow: 'Closed now', untilClose: 'until', opensAt: 'opens',
      todayKicker: "Today's offer", todayEnds: 'Ends in', todaySave: 'Save',
      revScoreLabel: 'from customer reviews', revOrder: 'Ordered',
      navHome: 'Home', navMenu: 'Menu', navDeals: 'Offers', navAbout: 'About', navGallery: 'Gallery', navContact: 'Contact', navReserve: 'Book a table', navOrders: 'Your Orders', navAdmin: 'Admin panel',
      shareSite: 'Share the site', shareTitle: 'Share the site',
      loyTitle: 'Loyalty card', loyUse: 'Use your reward — {p}% off', loyUsed: 'Reward applied ✓', loyDiscount: 'Reward discount',
      priceLabel: 'Price', priceAll: 'Any price', price1: 'Under 60', price2: '60 — 120', price3: '120 — 200', price4: 'Over 200',
      spicyOnly: 'Spicy only', mostOrdered: 'Most ordered', waTable: 'Table', tableWord: 'Table',
      themeToLight: 'Light mode', themeToDark: 'Dark mode', shareSub: 'Send the link to someone, it opens right away.', shareWa: 'WhatsApp', shareCopy: 'Copy link', shareText: 'Take a look at FLAME HOUSE — shawarma, burgers and charcoal grill.', linkCopied: 'Link copied', copyFailed: 'Could not copy, select the link instead', fabOrdersLong: 'Your past orders', fabOrdersShort: 'Your orders',
      heroEyebrow: 'Charcoal grilled • Fresh every day', tagline: 'A different taste you will come back for',
      heroText: 'Discover a world of flame-grilled flavour and fresh meals, prepared with love and the best ingredients.',
      ctaMenu: 'EXPLORE MENU', ctaOrder: 'ORDER NOW',
      badgeMin: 'min delivery', badgeRate: 'customer rating', badgeFresh: 'fresh daily', scroll: 'scroll',
      kickerCategories: 'The Flame House menu', categoriesTitle: 'EXPLORE OUR MENU', categoriesSub: 'Every bite has a story. Pick your mood.',
      kickerMenu: 'Full menu', menuTitle: 'OUR MENU', menuSub: 'All prices in Egyptian pounds, delivery is calculated at checkout.',
      kickerDeals: 'Limited offers', dealsTitle: 'MEGA DEALS', dealsSub: 'A full combo for less than the items on their own.',
      kickerAbout: 'Our story', aboutTitle: 'MORE THAN JUST FOOD',
      aboutText: 'At FLAME HOUSE we believe a meal is never just a meal, it is a whole experience. From picking the freshest ingredients to the last touch of preparation and plating, our goal is a taste that brings you back.',
      aboutP1: 'Chicken and beef marinated in-house every day', aboutP2: 'Grilled over real charcoal, not on an electric grill',
      aboutP3: 'Fresh bread and vegetables every morning', aboutP4: 'Packaging that keeps it hot',
      sampleNote: 'Sample content for the demo.',
      kickerReviews: 'Reviews', reviewsTitle: 'WHAT OUR CUSTOMERS SAY', reviewsSub: 'Sample reviews for the demo.',
      kickerGallery: 'From the kitchen', galleryTitle: 'THE GALLERY', gallerySub: 'Sample photos for display.',
      kickerContact: 'Come in or order', contactTitle: 'FIND US',
      addressLabel: 'Address', phoneLabel: 'Phone', hoursLabel: 'Opening hours',
      waOrder: 'Order on WhatsApp', callUs: 'Call us', reserveBtn: 'Book a table',
      mapNote: 'The map will show up here soon — call or message us on WhatsApp for directions.',
      footerAbout: 'Shawarma, burgers and charcoal-grilled food, made fresh every day and delivered hot.',
      footerQuick: 'Quick links', footerCats: 'Menu categories', footerContact: 'Contact',
      rights: 'All rights reserved.', demoFooter: 'Demo site — prices and contact details are for display.',
      since: 'HOUSE', yourCart: 'Your cart',
      all: 'All items', bestsellers: 'Bestsellers', newArrivals: 'New arrivals', offers: 'Offers',
      promoStripOff: 'Get', promoStripOn: 'off your order — use the code', promoStripCopy: 'Copy code', promoCopied: 'Code copied — use it in the cart',
      searchPh: 'Search the menu...', sortLabel: 'Sort', sortDefault: 'Default order', sortAsc: 'Price: low to high', sortDesc: 'Price: high to low', sortName: 'A to Z',
      countOne: 'item', countMany: 'items', results: 'results',
      noResults: 'No results', noResultsSub: 'Try another word or pick a different category.', resetFilters: 'Show all items',
      addToCart: 'Add to cart', added: 'Added', from: 'From', viewDetails: 'Details',
      extrasTitle: 'Extras', notesTitle: 'Special instructions', notesPh: 'e.g. no pickles, extra hot sauce...',
      qty: 'Quantity', addBtn: 'Add to cart', bestseller: 'Bestseller', isNew: 'New', save: 'Save',
      subtotal: 'Subtotal', delivery: 'Delivery', discount: 'Discount', total: 'Total',
      checkout: 'Checkout', continueShopping: 'Keep browsing', emptyCart: 'Your cart is empty',
      emptyCartSub: 'Pick something from the menu to start your order.', browseMenu: 'Browse the menu',
      promoPh: 'Promo code', apply: 'Apply', promoInvalid: 'That code is not valid',
      promoMin: 'That code needs a bigger order', freeDelivery: 'Free delivery', deliveryFree: 'Delivery is on us',
      minOrder: 'Minimum order', addMore: 'Add', toCheckout: 'more to checkout',
      name: 'Full name', phone: 'Phone number', address: 'Address', addressPh: 'Street, building, floor',
      locationDetails: 'Location details', locationPh: 'Landmark, floor, apartment...',
      notes: 'Order notes', notesPh2: 'Anything you want the kitchen to know?',
      payment: 'Payment method', cod: 'Cash on delivery', codNote: 'Pay the driver when your order arrives.',
      online: 'Pay online', onlineNote: 'Not available yet, coming soon.',
      placeOrder: 'Place order', backToCart: 'Back to cart',
      orderPlaced: 'Order ready to send', orderPlacedSub: 'We opened WhatsApp in a new tab with your full order. Press send there so the restaurant gets it. If it did not open, tap "Send the order on WhatsApp" below.',
      waAutoBlocked: 'WhatsApp did not open by itself — tap "Send the order on WhatsApp" below.',
      orderId: 'Order', sendWa: 'Send the order on WhatsApp', close: 'Close',
      required: 'This field is required', badPhone: 'Enter a valid phone (11 digits starting 01)',
      badName: 'Enter your full name', badAddress: 'Enter your full address',
      demoBanner: 'Orders go to the restaurant on WhatsApp. Online payment is not available yet.',
      waIntro: 'New order from the FLAME HOUSE website', waName: 'Name', waPhone: 'Phone', waAddr: 'Address', waNotes: 'Notes',
      waPay: 'Payment', waTotal: 'Total', waItems: 'Items',
      cartAdded: 'Added to cart', cartRemoved: 'Removed', favAdded: 'Saved to favourites', favRemoved: 'Removed from favourites',
      sampleReviews: 'Sample review', itemOne: 'item', itemMany: 'items',
      upsellLabel: 'Add to your order', zoneLabel: 'Your area', zonePick: 'Choose your area',
      zoneHint: 'Pick your area to see the delivery fee and the expected time.',
      zoneEta: 'Expected time',
      refTitle: 'Referral code', refCopy: 'Copy', refCopied: 'Code copied', refApply: 'Apply', refClear: 'Remove',
      refPh: 'Your friend code', refBad: 'That code does not look right, it is FH-XXXX',
      refOwnBad: 'That is your own code, send it to a friend instead.',
      refUsed: 'That code was already used on this device.', refDiscount: 'Referral discount', refCleared: 'Referral code removed',
      partyPeople: 'Number of people', partySandwiches: 'Sandwiches', partyPlatters: 'Grill platters',
      partyEstimate: 'Estimate', partySend: 'Send the order on WhatsApp',
      partyWaIntro: 'I would like to order for a group',
      waZone: 'Area', waRef: 'Referral code',
      menuPdf: 'Download the menu PDF',
      partyKicker: 'Party planner', partySub: 'Tell us how many people, we work out the quantity and the estimate.',
      faqKicker: 'FAQ', faqSub: 'The things people ask us most.',
      navParty: 'Party planner', navFaq: 'FAQ', navKit: 'Social kit',
      editOrder: 'Edit order', qtyLabel: 'Quantity'
    }
  };

  var lang = localStorage.getItem('fh_lang') || 'ar';
  function t(k) { return (T[lang] && T[lang][k]) || (T.ar[k] || k); }
  function nm(o) { return lang === 'ar' ? o.ar : o.en; }
  function ds(o) { return lang === 'ar' ? (o.desc_ar || o.desc_en) : (o.desc_en || o.desc_ar); }

  /* ----------------------------------------------------------------- money */
  function egp(n) {
    var v = Math.round(n * 100) / 100;
    var s = v.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
    return s + ' ' + (lang === 'ar' ? D.order.currency_ar : D.order.currency_en);
  }

  /* ------------------------------------------------------------- storage */
  var LS = { cart: 'fh_cart_v1', fav: 'fh_fav_v1', lang: 'fh_lang', orders: 'fh_orders_v1', zone: 'fh_zone_v1', ref: 'fh_ref_v1', refUsed: 'fh_ref_used_v1' };
  function read(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function write(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

  /* --------------------------------------------------------------- state */
  var state = {
    cat: 'all',
    collection: 'all',
    q: '',
    sort: 'default',
    cart: read(LS.cart, []),
    fav: read(LS.fav, []),
    promo: null,
    table: null,
    loyalty: { count: 0, rewards: 0, total: 0 },
    useReward: false,
    priceBand: 'all',
    spicyOnly: false,
    loyaltyDisc: 0,
    modalProduct: null,
    modalQty: 1,
    modalExtras: [],
    lastOrder: null,
    zone: read(LS.zone, ''),
    ref: null,
    partyPeople: 4
  };

  var products = D.products.slice();
  var byId = {};
  products.forEach(function (p) { byId[p.id] = p; });
  var dealsById = {};
  D.deals.forEach(function (d) { dealsById[d.id] = d; });

  function productById(id) { return byId[id] || null; }
  function catById(id) {
    for (var i = 0; i < D.categories.length; i++) if (D.categories[i].id === id) return D.categories[i];
    return null;
  }
  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* local number ("01029693315") -> international dial form ("+201029693315") */
  function telHref(num) {
    var d = String(num == null ? '' : num).replace(/[^0-9+]/g, '');
    if (!d) return '';
    if (d.indexOf('00') === 0) return '+' + d.slice(2);
    if (d.charAt(0) === '0') return '+20' + d.slice(1);
    return d;
  }

  /* ============================================================ RENDERING */

  function badgeHtml(p) {
    var out = '';
    if (p.badge === 'bestseller' && !p.popular) out += '<span class="badge badge--best">' + t('bestseller') + '</span>';
    if (p.badge === 'new') out += '<span class="badge badge--new">' + t('isNew') + '</span>';
    if (p.popular) out += '<span class="badge badge--pop">' + t('mostOrdered') + '</span>';
    /* a card carries one badge only: when a dish is flagged most-ordered we keep
       that badge and let the crossed-out price carry the discount. */
    if (p.oldPrice && p.oldPrice > p.price && !p.popular) {
      var pct = Math.round((1 - p.price / p.oldPrice) * 100);
      out += '<span class="badge badge--offer">-' + pct + '%</span>';
    }
    return out;
  }

  function priceHtml(p, big) {
    var cur = lang === 'ar' ? D.order.currency_ar : D.order.currency_en;
    var num = (Math.round(p.price * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 });
    var h = '<div class="price"><span class="price__now">' + num + ' <small>' + cur + '</small></span>';
    if (p.oldPrice && p.oldPrice > p.price) h += '<span class="price__old">' + egp(p.oldPrice) + '</span>';
    h += '</div>';
    return h;
  }

  function productCard(p) {
    var isFav = state.fav.indexOf(p.id) > -1;
    return '' +
      '<article class="prod" data-id="' + p.id + '">' +
        '<div class="prod__media" data-open="' + p.id + '" role="button" tabindex="0" aria-label="' + escapeHtml(nm(p)) + '">' +
          '<img src="' + p.img + '" alt="' + escapeHtml(nm(p)) + '" loading="lazy" width="900" height="900">' +
          '<div class="prod__badges">' + badgeHtml(p) + '</div>' +
          (D.signature && D.signature.enabled && D.signature.productMarks ? '<span class="prod__wm">' + escapeHtml(D.signature.shortName) + '</span>' : '') +
          '<button class="fav-btn ' + (isFav ? 'is-on' : '') + '" type="button" data-fav="' + p.id + '" aria-label="' + t('favAdded') + '" aria-pressed="' + isFav + '">' +
            '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-9.4A4 4 0 0 1 12 7a4 4 0 0 1 7 3.6c0 5-7 9.4-7 9.4z"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="prod__body">' +
          '<div class="prod__names"><span class="prod__ar">' + escapeHtml(p.ar) + '</span><span class="prod__en">' + escapeHtml(p.en) + '</span></div>' +
          '<p class="prod__desc">' + escapeHtml(ds(p)) + '</p>' +
          '<div class="prod__foot">' + priceHtml(p) +
            '<button class="add-btn" type="button" data-add="' + p.id + '">' +
              '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>' +
              '<span>' + t('addToCart') + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderCategories() {
    var host = $('#catGrid');
    if (!host) return;
    host.innerHTML = D.categories.map(function (c) {
      var items = products.filter(function (p) { return p.cat === c.id; });
      var min = items.length ? Math.min.apply(null, items.map(function (p) { return p.price; })) : 0;
      return '<article class="cat-card reveal" data-cat-go="' + c.id + '" tabindex="0" role="button" aria-label="' + escapeHtml(nm(c)) + '">' +
        '<img src="' + c.img + '" alt="' + escapeHtml(nm(c)) + '" loading="lazy" width="900" height="900">' +
        '<h3 class="cat-card__name">' + escapeHtml(c.en) + '</h3>' +
        '<p class="cat-card__ar">' + escapeHtml(c.ar) + '</p>' +
        '<p class="cat-card__desc">' + escapeHtml(lang === 'ar' ? c.desc_ar : c.desc_en) + '</p>' +
        '<div class="cat-card__foot"><span class="cat-card__from">' + t('from') + ' <b>' + egp(min) + '</b></span>' +
        '<span class="cat-card__go"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>' +
      '</article>';
    }).join('');
    observeReveals();
  }

  function renderChips() {
    var chips = $('#catChips');
    if (chips) {
      chips.innerHTML = '<button class="chip ' + (state.cat === 'all' ? 'is-active' : '') + '" type="button" data-cat="all">' + t('all') + '</button>' +
        D.categories.map(function (c) {
          return '<button class="chip ' + (state.cat === c.id ? 'is-active' : '') + '" type="button" data-cat="' + c.id + '">' + escapeHtml(nm(c)) + '</button>';
        }).join('');
    }
    var coll = $('#collectionChips');
    if (coll) {
      var opts = [['all', t('all')], ['best', t('bestsellers')], ['new', t('newArrivals')], ['offer', t('offers')], ['fav', '♥ ' + (lang === 'ar' ? 'المفضلة' : 'Favourites')]];
      coll.innerHTML = opts.map(function (o) {
        return '<button class="chip chip--alt ' + (state.collection === o[0] ? 'is-active' : '') + '" type="button" data-coll="' + o[0] + '">' + o[1] + '</button>';
      }).join('');
    }
  }

  function visibleProducts() {
    var list = products.slice();
    if (state.cat !== 'all') list = list.filter(function (p) { return p.cat === state.cat; });
    if (state.collection === 'best') list = list.filter(function (p) { return p.badge === 'bestseller'; });
    if (state.collection === 'new') list = list.filter(function (p) { return p.badge === 'new'; });
    if (state.collection === 'offer') list = list.filter(function (p) { return p.badge === 'offer' || (p.oldPrice && p.oldPrice > p.price); });
    if (state.collection === 'fav') list = list.filter(function (p) { return state.fav.indexOf(p.id) > -1; });
    if (state.q) {
      var q = state.q.toLowerCase().trim();
      list = list.filter(function (p) {
        return (p.ar + ' ' + p.en + ' ' + (p.desc_ar || '') + ' ' + (p.desc_en || '')).toLowerCase().indexOf(q) > -1;
      });
    }
    if (state.priceBand && state.priceBand !== 'all') {
      var band = state.priceBand;
      list = list.filter(function (p) {
        if (band === 'u60') return p.price < 60;
        if (band === '60-120') return p.price >= 60 && p.price <= 120;
        if (band === '120-200') return p.price > 120 && p.price <= 200;
        if (band === '200+') return p.price > 200;
        return true;
      });
    }
    if (state.spicyOnly) list = list.filter(function (p) { return !!p.spicy; });
    if (state.sort === 'price-asc') list.sort(function (a, b) { return a.price - b.price; });
    else if (state.sort === 'price-desc') list.sort(function (a, b) { return b.price - a.price; });
    else if (state.sort === 'name') list.sort(function (a, b) { return nm(a).localeCompare(nm(b)); });
    return list;
  }

  function renderProducts() {
    var host = $('#prodGrid');
    if (!host) return;
    var list = visibleProducts();
    host.innerHTML = list.map(productCard).join('');
    var empty = $('#menuEmpty');
    if (empty) empty.hidden = list.length > 0;
    var count = $('#menuCount');
    if (count) {
      count.textContent = lang === 'ar'
        ? (list.length === 1 ? 'صنف واحد' : list.length + ' صنف')
        : (list.length + (list.length === 1 ? ' item' : ' items'));
    }
  }

  function renderDeals() {
    var host = $('#dealGrid');
    if (!host) return;
    host.innerHTML = D.deals.filter(function (d) { return !d.featured; }).map(function (d) {
      return '<article class="deal reveal" data-id="' + d.id + '">' +
        '<div class="deal__media"><img src="' + d.img + '" alt="' + escapeHtml(nm(d)) + '" loading="lazy" width="1024" height="768">' +
          '<span class="deal__tag">' + escapeHtml(lang === 'ar' ? d.badge_ar : d.badge_en) + '</span></div>' +
        '<div class="deal__body">' +
          '<h3 class="deal__name">' + escapeHtml(d.en) + '</h3>' +
          '<p class="deal__ar">' + escapeHtml(d.ar) + '</p>' +
          '<p class="deal__desc">' + escapeHtml(ds(d)) + '</p>' +
          '<div class="deal__foot">' +
            '<div class="price"><span class="price__now">' + (Math.round(d.price * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' <small>' + (lang === 'ar' ? D.order.currency_ar : D.order.currency_en) + '</small></span>' +
              '<span class="price__old">' + egp(d.oldPrice) + '</span></div>' +
            '<button class="add-btn" type="button" data-add-deal="' + d.id + '">' + t('addToCart') + '</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
    observeReveals();
  }

  function renderStats() {
    var host = $('#stats');
    if (!host) return;
    host.innerHTML = D.stats.map(function (s) {
      var disp = s['display_' + lang];
      return '<div class="stat"><b data-count="' + s.value + '" data-suffix="' + escapeHtml(s.suffix || '') + '" data-display="' + escapeHtml(disp || '') + '">' +
        (disp ? escapeHtml(disp) : '0' + escapeHtml(s.suffix || '')) + '</b><span>' + escapeHtml(lang === 'ar' ? s.ar : s.en) + '</span></div>';
    }).join('');
    countUp();
  }

  /* التقييم اللي فوق بيتحسب من التقييمات نفسها، فمش بيتعارض مع اللي بيظهر في جوجل */
  function renderScore() {
    var rs = D.reviews || [];
    if (!rs.length) return;
    var sum = rs.reduce(function (acc, r) { return acc + (Number(r.rating) || 0); }, 0);
    var avg = Math.round((sum / rs.length) * 10) / 10;
    $$('[data-rev-score]').forEach(function (el) { el.textContent = String(avg); });
  }

  function renderReviews() {
    var host = $('#revTrack');
    if (!host) return;
    host.innerHTML = D.reviews.map(function (r) {
      var stars = '';
      for (var i = 0; i < 5; i++) stars += i < r.rating ? '★' : '☆';
      var ordered = lang === 'ar' ? r.order_ar : r.order_en;
      return '<article class="rev reveal">' +
        '<div class="rev__top"><span class="rev__avatar">' + escapeHtml(r.initials) + '</span>' +
          '<div><div class="rev__name">' + escapeHtml(lang === 'ar' ? r.name_ar : r.name_en) + '</div>' +
          '<div class="stars" aria-label="' + r.rating + '/5">' + stars + '</div></div></div>' +
        '<p class="rev__text">“' + escapeHtml(lang === 'ar' ? r.ar : r.en) + '”</p>' +
        (ordered ? '<span class="rev__order">' + t('revOrder') + ': <b>' + escapeHtml(ordered) + '</b></span>' : '') +
      '</article>';
    }).join('');
    observeReveals();
  }

  /* ------------------------------------------------------- today's offer
     The featured deal in data.js gets its own band above the menu, with a
     countdown to the end of the day in the restaurant's timezone. */
  function todayDeal() {
    return (D.deals || []).filter(function (d) { return d.featured; })[0] || null;
  }

  function renderTodayOffer() {
    var host = $('#todayCard'), sec = $('#today');
    if (!host || !sec) return;
    var d = todayDeal();
    if (!d || d.enabled === false) { sec.hidden = true; return; }
    var left0 = offerLeft(d);
    if (left0 != null && left0 <= 0) { sec.hidden = true; return; }
    var cur = lang === 'ar' ? D.order.currency_ar : D.order.currency_en;
    var save = d.oldPrice > d.price ? Math.round(d.oldPrice - d.price) : 0;
    host.innerHTML =
      '<div class="today-card__media">' +
        '<img src="' + d.img + '" alt="' + escapeHtml(nm(d)) + '" loading="lazy" width="900" height="900">' +
        '<span class="today-card__badge">' + escapeHtml(lang === 'ar' ? d.badge_ar : d.badge_en) + '</span>' +
      '</div>' +
      '<div class="today-card__body">' +
        '<p class="kicker">' + t('todayKicker') + '</p>' +
        '<h2 class="today-card__title">' + escapeHtml(d.en) + '</h2>' +
        '<p class="today-card__ar">' + escapeHtml(d.ar) + '</p>' +
        '<p class="today-card__desc">' + escapeHtml(ds(d)) + '</p>' +
        '<div class="today-card__price">' +
          '<b>' + (Math.round(d.price * 100) / 100).toLocaleString('en-US', { maximumFractionDigits: 2 }) + '</b>' +
          '<small>' + cur + '</small>' +
          (d.oldPrice ? '<s>' + egp(d.oldPrice) + '</s>' : '') +
          (save ? '<span class="today-card__save">' + t('todaySave') + ' ' + save + ' ' + cur + '</span>' : '') +
        '</div>' +
        '<div class="today-card__foot">' +
          '<button class="btn btn--primary" type="button" data-add-deal="' + d.id + '">' + t('addToCart') + '</button>' +
          '<span class="today-card__timer">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 1.8"/></svg>' +
            '<span>' + t('todayEnds') + '</span> <b id="todayTimer" dir="ltr">—</b>' +
          '</span>' +
        '</div>' +
      '</div>';
    sec.hidden = false;
    tickTodayOffer();
  }

  function tickTodayOffer() {
    var el = $('#todayTimer');
    var sec = $('#today');
    var d = todayDeal();
    if (!d) return;
    var left = offerLeft(d);
    if (left != null) {
      if (left <= 0) { if (sec) sec.hidden = true; return; }
    } else {
      var now = cairoNow();
      if (!now) { if (el) el.textContent = '—'; return; }
      left = Math.max(0, 24 * 3600 - (now.mins * 60 + now.sec));
    }
    if (!el) return;
    var h = Math.floor(left / 3600), m = Math.floor((left % 3600) / 60), s = left % 60;
    el.textContent = lang === 'ar'
      ? (h > 0 ? h + ' س ' + m + ' د' : m + ' د ' + s + ' ث')
      : (h > 0 ? h + 'h ' + m + 'm' : m + 'm ' + s + 's');
  }

  function renderGallery() {
    var host = $('#galGrid');
    if (!host) return;
    host.innerHTML = D.gallery.map(function (g, i) {
      var cls = 'gal reveal' + (g.size === 'tall' ? ' gal--tall' : g.size === 'wide' ? ' gal--wide' : '');
      return '<figure class="' + cls + '" data-lb="' + i + '" tabindex="0" role="button" aria-label="' + escapeHtml(nm(g)) + '">' +
        '<img src="' + g.img + '" alt="' + escapeHtml(nm(g)) + '" loading="lazy" width="900" height="900">' +
        '<figcaption>' + escapeHtml(nm(g)) + '</figcaption></figure>';
    }).join('');
    observeReveals();
  }

  /* ---------------------------------------------------------- open now
     Reads contact.hours in data.js and answers in the restaurant's own
     timezone, so the badge is right wherever the visitor happens to be. */
  var DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  var DAY_NAMES = {
    ar: ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'],
    en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  };

  function cairoNow() {
    var tz = (D.contact.hours && D.contact.hours.timezone) || 'Africa/Cairo';
    var parts;
    try {
      parts = new Intl.DateTimeFormat('en-US', {
        timeZone: tz, weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
      }).formatToParts(new Date());
    } catch (e) { return null; }
    var map = {};
    parts.forEach(function (p) { map[p.type] = p.value; });
    var day = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[map.weekday];
    if (day == null) return null;
    var h = parseInt(map.hour, 10) % 24;
    var m = parseInt(map.minute, 10);
    var s = parseInt(map.second, 10);
    return { day: day, mins: h * 60 + m, sec: s || 0 };
  }

  function parseHM(v) {
    var p = String(v || '0:0').split(':');
    return (parseInt(p[0], 10) || 0) * 60 + (parseInt(p[1], 10) || 0);
  }

  function fmtTime(mins) {
    var h = Math.floor(mins / 60) % 24;
    var m = mins % 60;
    var h12 = h % 12 === 0 ? 12 : h % 12;
    var tail = lang === 'ar' ? (h < 12 ? 'ص' : 'م') : (h < 12 ? 'AM' : 'PM');
    return h12 + ':' + (m < 10 ? '0' + m : m) + ' ' + tail;
  }

  function openState() {
    var H = D.contact.hours;
    if (!H || !H.week) return null;
    var now = cairoNow();
    if (!now) return null;
    var today = H.week[DAY_KEYS[now.day]];
    var yest = H.week[DAY_KEYS[(now.day + 6) % 7]];
    // a window that opened yesterday and runs past midnight
    if (yest) {
      var yo = parseHM(yest[0]), yc = parseHM(yest[1]);
      if (yc <= yo && now.mins < yc) return { open: true, until: yc };
    }
    if (today) {
      var o = parseHM(today[0]), c = parseHM(today[1]);
      if (c > o) { if (now.mins >= o && now.mins < c) return { open: true, until: c }; }
      else if (now.mins >= o) return { open: true, until: c };
    }
    for (var i = 0; i <= 7; i++) {
      var d = H.week[DAY_KEYS[(now.day + i) % 7]];
      if (!d) continue;
      var oo = parseHM(d[0]);
      if (i === 0 && now.mins < oo) return { open: false, next: oo, days: 0, day: now.day };
      if (i > 0) return { open: false, next: oo, days: i, day: (now.day + i) % 7 };
    }
    return { open: false, next: null, days: 0, day: now.day };
  }

  function renderOpenNow() {
    var nodes = $$('.open-now');
    if (!nodes.length) return;
    var st = openState();
    if (!st) { nodes.forEach(function (n) { n.hidden = true; }); return; }
    var when;
    if (st.open) {
      when = t('untilClose') + ' ' + fmtTime(st.until);
    } else if (st.next == null) {
      when = '';
    } else if (st.days === 0) {
      when = t('opensAt') + ' ' + fmtTime(st.next);
    } else {
      when = t('opensAt') + ' ' + DAY_NAMES[lang][st.day] + ' ' + fmtTime(st.next);
    }
    nodes.forEach(function (n) {
      n.hidden = false;
      n.setAttribute('data-state', st.open ? 'open' : 'closed');
      var s = n.querySelector('.open-now__state');
      var w = n.querySelector('.open-now__time');
      if (s) s.textContent = st.open ? t('openNow') : t('closedNow');
      if (w) { w.textContent = when; w.hidden = !when; }
    });
  }

  function renderContact() {
    var c = D.contact;
    var addr = lang === 'ar' ? c.address_ar : c.address_en;
    var hours = (lang === 'ar' ? c.hours_ar : c.hours_en).join(' • ');
    if ($('#cAddress')) $('#cAddress').textContent = addr;
    if ($('#fAddress')) $('#fAddress').textContent = addr;
    if ($('#cHours')) $('#cHours').textContent = hours;
    if ($('#fHours')) $('#fHours').textContent = hours;
    ['#cPhone', '#fPhone'].forEach(function (sel) {
      var el = $(sel); if (!el) return;
      el.textContent = c.phone; el.href = 'tel:' + c.phone.replace(/\s/g, '');
    });
    var callBtn = $('#callBtn');
    if (callBtn) callBtn.href = 'tel:' + c.phone.replace(/\s/g, '');
    var waHref = 'https://wa.me/' + D.contact.whatsapp + '?text=' + encodeURIComponent(lang === 'ar' ? 'مرحباً، عايز أطلب من فليم هاوس' : 'Hi, I would like to order from FLAME HOUSE');
    var wa = $('#waBtn');
    if (wa) wa.href = waHref;
    var fabWa = $('#fabWa');
    if (fabWa) { fabWa.href = waHref; fabWa.setAttribute('aria-label', t('waOrder')); }
    var fabCall = $('#fabCall');
    if (fabCall) { fabCall.href = 'tel:' + String(c.phone || '').replace(/\s/g, ''); fabCall.setAttribute('aria-label', t('callUs')); }

    var soc = $('#socials');
    if (soc) {
      var icons = {
        instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>',
        facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-3.5 1.4-3.5 3.6V11H8v3h2.5v7h3v-7H16l.5-3h-3v-1.2c0-.6.2-.8.9-.8z"/></svg>',
        tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 3h-3v11.2a2.4 2.4 0 1 1-2.4-2.4c.2 0 .4 0 .6.1V9a5.4 5.4 0 1 0 4.8 5.4V8.6c.9.7 2 1.1 3 1.1V6.6A3.4 3.4 0 0 1 16 3z"/></svg>'
      };
      soc.innerHTML = ['instagram', 'facebook', 'tiktok'].map(function (k) {
        return '<a href="' + c.social[k] + '" target="_blank" rel="noopener" aria-label="' + k + '">' + icons[k] + '</a>';
      }).join('');
    }
    var mapBox = $('#mapBox');
    if (mapBox && c.mapEmbed) {
      mapBox.innerHTML = '<iframe src="' + c.mapEmbed + '" loading="lazy" title="Map" referrerpolicy="no-referrer-when-downgrade"></iframe>';
    }
  }

  function renderFooter() {
    var host = $('#footerCats');
    if (host) {
      host.innerHTML = D.categories.map(function (c) {
        return '<a href="#menu" data-cat-go="' + c.id + '">' + escapeHtml(nm(c)) + '</a>';
      }).join('');
    }
    var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  }

  /* ================================================================= CART */
  function cartUnitPrice(item) {
    var base = item.kind === 'deal' ? (dealsById[item.id] || {}).price : (productById(item.id) || {}).price;
    base = base || 0;
    (item.extras || []).forEach(function (eid) {
      var e = D.extras.filter(function (x) { return x.id === eid; })[0];
      if (e) base += e.price;
    });
    return base;
  }

  function cartItemMeta(item) {
    return item.kind === 'deal' ? dealsById[item.id] : productById(item.id);
  }

  function cartCount() {
    return state.cart.reduce(function (n, i) { return n + i.qty; }, 0);
  }

  /* --------------------------------------------------- delivery zones */
  function zoneRows() {
    return (D.zones && D.zones.enabled && Array.isArray(D.zones.rows)) ? D.zones.rows : [];
  }
  function zoneRow(id) {
    var rows = zoneRows();
    for (var i = 0; i < rows.length; i++) if (rows[i].id === id) return rows[i];
    return null;
  }
  function zoneName(z) { return z ? (lang === 'ar' ? (z.name_ar || z.name_en) : (z.name_en || z.name_ar)) : ''; }
  function zoneEta(z) { return z ? (lang === 'ar' ? (z.eta_ar || z.eta_en) : (z.eta_en || z.eta_ar)) : ''; }

  function computeTotals() {
    var subtotal = state.cart.reduce(function (s, i) { return s + cartUnitPrice(i) * i.qty; }, 0);
    var zone = zoneRow(state.zone);
    var delivery = subtotal > 0 ? D.order.deliveryFee : 0;
    if (zone && subtotal > 0) delivery = Number(zone.fee) || 0;
    if (D.order.freeDeliveryOver > 0 && subtotal >= D.order.freeDeliveryOver) delivery = 0;
    var promoDisc = 0;
    if (state.promo) {
      if (state.promo.type === 'percent') promoDisc = Math.round(subtotal * state.promo.value) / 100;
      if (state.promo.type === 'delivery') delivery = 0;
    }
    var loyDisc = loyaltyAmount(subtotal);
    state.loyaltyDisc = loyDisc;
    var refDisc = 0;
    if (state.ref && state.ref.percent) refDisc = Math.round(subtotal * state.ref.percent) / 100;
    var discount = promoDisc + loyDisc + refDisc;
    var total = Math.max(0, subtotal - discount + delivery);
    return {
      subtotal: subtotal, discount: discount, delivery: delivery, total: total, count: cartCount(),
      zone: zone, promoDisc: promoDisc, loyDisc: loyDisc, refDisc: refDisc
    };
  }

  /* the money block, shared by the cart drawer and the checkout summary */
  function totalsLinesHtml(tt) {
    function save(label, amount) {
      return '<div class="cart-line cart-line--save"><span>' + label + '</span><span>−' + egp(amount) + '</span></div>';
    }
    return '<div class="cart-line"><span>' + t('subtotal') + '</span><span>' + egp(tt.subtotal) + '</span></div>' +
      (tt.promoDisc > 0 ? save(t('discount'), tt.promoDisc) : '') +
      (tt.loyDisc > 0 ? save(t('loyDiscount'), tt.loyDisc) : '') +
      (tt.refDisc > 0 ? save(t('refDiscount') + (state.ref ? ' · ' + escapeHtml(state.ref.code) : ''), tt.refDisc) : '') +
      '<div class="cart-line"><span>' + t('delivery') + (tt.zone ? ' · ' + escapeHtml(zoneName(tt.zone)) : '') + '</span><span>' +
        (tt.delivery === 0 ? t('deliveryFree') : egp(tt.delivery)) + '</span></div>' +
      (tt.zone ? '<p class="cart-eta">' + t('zoneEta') + ': <b>' + escapeHtml(zoneEta(tt.zone)) + '</b></p>' : '') +
      '<div class="cart-line cart-line--total"><span>' + t('total') + '</span><b>' + egp(tt.total) + '</b></div>';
  }

  /* ------------------------------------------------------- cart upsell */
  function upsellItems() {
    var cfg = D.upsell || {};
    if (!cfg.enabled) return [];
    var inCart = {};
    state.cart.forEach(function (i) { inCart[i.id] = true; });
    var picks = [];
    (cfg.categories || []).forEach(function (cat) {
      /* a bestseller or a most-ordered dish in that category first, otherwise the
         first item of that category as the owner listed it in data.js */
      var cands = products.filter(function (p) { return p.cat === cat && !inCart[p.id]; })
        .sort(function (a, b) {
          var sa = (a.popular || a.badge === 'bestseller') ? 0 : 1;
          var sb = (b.popular || b.badge === 'bestseller') ? 0 : 1;
          return sa - sb;
        });
      if (cands[0]) picks.push(cands[0]);
    });
    return picks.slice(0, Math.max(1, Number(cfg.max) || 2));
  }

  function upsellHtml() {
    var picks = upsellItems();
    if (!picks.length) return '';
    return '<div class="upsell"><span class="upsell__label">' + t('upsellLabel') + '</span>' +
      picks.map(function (p) {
        return '<button type="button" class="upsell__chip" data-upsell="' + escapeHtml(p.id) + '">' +
          '<i aria-hidden="true">+</i> ' + escapeHtml(nm(p)) + ' — ' + egp(p.price) + '</button>';
      }).join('') + '</div>';
  }

  /* ---------------------------------------------------------- the zone */
  function zoneHtml() {
    var rows = zoneRows();
    if (!rows.length) return '';
    var z = zoneRow(state.zone);
    var opts = '<option value="">' + t('zonePick') + '</option>' + rows.map(function (r) {
      return '<option value="' + escapeHtml(r.id) + '"' + (r.id === state.zone ? ' selected' : '') + '>' +
        escapeHtml(zoneName(r)) + ' — ' + egp(Number(r.fee) || 0) + '</option>';
    }).join('');
    return '<div class="zone">' +
      '<label for="zoneSelect">' + t('zoneLabel') + '</label>' +
      '<select id="zoneSelect">' + opts + '</select>' +
      (z ? '<p class="zone__eta">' + t('zoneEta') + ': <b>' + escapeHtml(zoneEta(z)) + '</b></p>'
         : '<p class="zone__eta zone__eta--hint">' + t('zoneHint') + '</p>') +
      '</div>';
  }

  /* ------------------------------------------------------ referral code */
  function refCfg() { return D.referral || {}; }

  function ownRefCode() {
    var saved = read(LS.ref, null);
    if (saved && saved.code) return saved.code;
    var code = 'FH-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    write(LS.ref, { code: code });
    return code;
  }

  function refHtml() {
    var cfg = refCfg();
    if (!cfg.enabled) return '';
    var used = read(LS.refUsed, '');
    var own = ownRefCode();
    var applied = state.ref
      ? '<div class="ref__applied"><span>✓ ' + escapeHtml(state.ref.code) + ' — ' + Number(state.ref.percent) + '%</span>' +
        '<button type="button" data-ref-clear>' + t('refClear') + '</button></div>'
      : '<div class="ref__row"><input id="refInput" type="text" dir="ltr" placeholder="FH-XXXX" aria-label="' + t('refPh') + '">' +
        '<button type="button" data-ref-apply>' + t('refApply') + '</button></div>';
    return '<div class="ref">' +
      '<div class="ref__head"><b>' + t('refTitle') + '</b>' +
        '<span class="ref__own" dir="ltr">' + escapeHtml(own) + '</span>' +
        '<button type="button" class="ref__copy" data-ref-copy>' + t('refCopy') + '</button></div>' +
      '<p class="ref__note">' + escapeHtml(lang === 'ar' ? (cfg.note_ar || '') : (cfg.note_en || '')) + '</p>' +
      (used ? '<p class="ref__used">' + t('refUsed') + '</p>' : applied) +
      '</div>';
  }

  function applyRefCode() {
    var cfg = refCfg();
    if (!cfg.enabled) return;
    var input = $('#refInput');
    var code = ((input && input.value) || '').trim().toUpperCase();
    if (!/^FH-[A-Z0-9]{4,6}$/.test(code)) { toast(t('refBad'), 'err'); return; }
    if (code === ownRefCode()) { toast(t('refOwnBad'), 'err'); return; }
    if (read(LS.refUsed, '') === code) { toast(t('refUsed'), 'err'); return; }
    state.ref = { code: code, percent: Number(cfg.friendPercent) || 0 };
    renderCart();
    if ($('#coTotals')) { updateCheckoutTotals(); }
    toast('✓ ' + code + ' — ' + (Number(cfg.friendPercent) || 0) + '%', 'ok');
  }

  function copyOwnCode() {
    var code = ownRefCode();
    if (!navigator.clipboard) { toast(t('copyFailed'), 'err'); return; }
    navigator.clipboard.writeText(code).then(function () { toast(t('refCopied'), 'ok'); },
      function () { toast(t('copyFailed'), 'err'); });
  }

  /* ------------------------------------------------- party calculator */
  function partyEstimate(n) {
    var cfg = D.party || {};
    n = Math.max(1, Math.min(200, Math.round(Number(n) || 1)));
    var perS = Number(cfg.sandwichesPerPerson) || 0;
    var ppp = Math.max(1, Number(cfg.peoplePerPlatter) || 4);
    var sandwiches = Math.ceil(n * perS);
    var platters = Math.ceil(n / ppp);
    var sandwich = productById(cfg.sandwichId);
    var platter = productById(cfg.platterId);
    var total = sandwiches * ((sandwich || {}).price || 0) + platters * ((platter || {}).price || 0);
    return { people: n, sandwiches: sandwiches, platters: platters, total: total, sandwich: sandwich, platter: platter };
  }

  function partyWaLink(e) {
    var L = [];
    L.push('*' + t('partyWaIntro') + '*');
    L.push(t('partyPeople') + ': ' + e.people);
    L.push(t('partySandwiches') + ': ' + e.sandwiches + (e.sandwich ? ' (' + nm(e.sandwich) + ')' : ''));
    L.push(t('partyPlatters') + ': ' + e.platters + (e.platter ? ' (' + nm(e.platter) + ')' : ''));
    L.push(t('partyEstimate') + ': ' + egp(e.total));
    return 'https://wa.me/' + D.contact.whatsapp + '?text=' + encodeURIComponent(L.join('\n'));
  }

  function renderParty() {
    var host = $('#partyCard');
    if (!host) return;
    var cfg = D.party || {};
    var sec = $('#party');
    if (!cfg.enabled) { if (sec) sec.hidden = true; return; }
    if (sec) sec.hidden = false;
    var e = partyEstimate(state.partyPeople);
    host.innerHTML =
      '<div class="party__top">' +
        '<span class="party__label">' + t('partyPeople') + '</span>' +
        '<div class="party__stepper">' +
          '<button type="button" data-party-step="-1" aria-label="−">−</button>' +
          '<input id="partyPeople" type="number" inputmode="numeric" min="1" max="200" value="' + e.people + '" aria-label="' + t('partyPeople') + '">' +
          '<button type="button" data-party-step="1" aria-label="+">+</button>' +
        '</div>' +
      '</div>' +
      '<div class="party__out">' +
        '<div class="party__cell"><b>' + e.sandwiches + '</b><span>' + t('partySandwiches') + '</span>' +
          (e.sandwich ? '<small>' + escapeHtml(nm(e.sandwich)) + '</small>' : '') + '</div>' +
        '<div class="party__cell"><b>' + e.platters + '</b><span>' + t('partyPlatters') + '</span>' +
          (e.platter ? '<small>' + escapeHtml(nm(e.platter)) + '</small>' : '') + '</div>' +
        '<div class="party__cell party__cell--total"><b>' + egp(e.total) + '</b><span>' + t('partyEstimate') + '</span></div>' +
      '</div>' +
      '<p class="party__note">' + escapeHtml(lang === 'ar' ? (cfg.note_ar || '') : (cfg.note_en || '')) + '</p>' +
      '<a class="btn btn--primary btn--block" id="partyWa" href="' + partyWaLink(e) + '" target="_blank" rel="noopener">' + t('partySend') + '</a>';
  }

  function initParty() {
    document.addEventListener('click', function (ev) {
      var b = ev.target.closest ? ev.target.closest('[data-party-step]') : null;
      if (!b) return;
      state.partyPeople = partyEstimate((state.partyPeople || 4) + Number(b.getAttribute('data-party-step'))).people;
      renderParty();
    });
    document.addEventListener('input', function (ev) {
      if (!ev.target || ev.target.id !== 'partyPeople') return;
      var v = parseInt(ev.target.value, 10);
      if (!v || v < 1) return;
      state.partyPeople = Math.min(200, v);
      var e = partyEstimate(state.partyPeople);
      var wa = $('#partyWa');
      if (wa) wa.href = partyWaLink(e);
      var cells = $$('#partyCard .party__cell b');
      if (cells[0]) cells[0].textContent = e.sandwiches;
      if (cells[1]) cells[1].textContent = e.platters;
      if (cells[2]) cells[2].textContent = egp(e.total);
    });
  }

  /* ------------------------------------------------------------- FAQ */
  function zoneListText() {
    return zoneRows().map(function (z) { return zoneName(z); }).join(lang === 'ar' ? '، ' : ', ');
  }

  function renderFaq() {
    var host = $('#faqList');
    if (!host) return;
    var items = (D.faq && D.faq.items) || [];
    var sec = $('#faq');
    if (!items.length) { if (sec) sec.hidden = true; return; }
    if (sec) sec.hidden = false;
    host.innerHTML = items.map(function (it, i) {
      var q = lang === 'ar' ? (it.q_ar || it.q_en) : (it.q_en || it.q_ar);
      var a = lang === 'ar' ? (it.a_ar || it.a_en) : (it.a_en || it.a_ar);
      a = String(a || '')
        .replace(/\{zones\}/g, zoneListText())
        .replace(/\{min\}/g, egp(D.order.minOrder))
        .replace(/\{phone\}/g, D.contact.phone);
      return '<details class="faq__item"' + (i === 0 ? ' open' : '') + '><summary>' + escapeHtml(q) + '</summary>' +
        '<p>' + escapeHtml(a) + '</p></details>';
    }).join('');
  }

  function saveCart() { write(LS.cart, state.cart); updateCartCount(); }

  function updateCartCount() {
    var el = $('#cartCount');
    if (!el) return;
    var n = cartCount();
    el.textContent = n > 99 ? '99+' : String(n);
    el.hidden = n === 0;
    el.classList.remove('is-pop');
    void el.offsetWidth;
    el.classList.add('is-pop');
  }

  function addItem(id, kind, qty, extras, note) {
    var meta = kind === 'deal' ? dealsById[id] : productById(id);
    if (!meta) return;
    var extrasKey = (extras || []).slice().sort().join('+');
    var key = id + '|' + kind + '|' + extrasKey + '|' + (note || '');
    var found = state.cart.filter(function (i) { return i.key === key; })[0];
    if (found) found.qty += qty;
    else state.cart.push({ key: key, id: id, kind: kind, qty: qty, extras: (extras || []).slice(), note: note || '' });
    saveCart();
    renderCart();
    toast(nm(meta) + ' — ' + t('cartAdded'), 'ok');
  }

  function changeQty(key, delta) {
    state.cart = state.cart.map(function (i) {
      if (i.key === key) i.qty = Math.max(0, i.qty + delta);
      return i;
    }).filter(function (i) { return i.qty > 0; });
    saveCart();
    renderCart();
  }

  function removeItem(key) {
    state.cart = state.cart.filter(function (i) { return i.key !== key; });
    saveCart();
    renderCart();
    toast(t('cartRemoved'), 'ok');
  }

  function extrasLabel(item) {
    if (!item.extras || !item.extras.length) return '';
    return item.extras.map(function (eid) {
      var e = D.extras.filter(function (x) { return x.id === eid; })[0];
      return e ? nm(e) : '';
    }).filter(Boolean).join(' · ');
  }

  /* Count badge on the "أوردراتك" nav entry: how many orders this device has. */
  function updateOrdersBadge() {
    var n = read(LS.orders, []).length;
    var label = (lang === 'ar' ? 'أوردراتك' : 'Your Orders') + ' (' + n + ')';
    var el = $('#navOrdersCount');
    if (el) {
      el.textContent = n > 99 ? '99+' : String(n);
      el.hidden = n === 0;
      if (el.parentNode) el.parentNode.setAttribute('aria-label', label);
    }
    var fabCount = $('#ordersFabCount');
    if (fabCount) {
      fabCount.textContent = n > 99 ? '99+' : String(n);
      fabCount.hidden = n === 0;
    }
    var fab = $('#ordersFab');
    if (fab) fab.setAttribute('aria-label', label);
    updateOrdersFab();
  }

  /* The floating dock (orders pill + call + WhatsApp) steps out of the way of the cart and modals. */
  function updateOrdersFab() {
    var busy = !!document.querySelector('.drawer.is-open') || !!document.querySelector('.modal.is-open');
    var dock = $('#fabDock'), fab = $('#ordersFab');
    if (dock) dock.classList.toggle('is-hidden', busy);
    if (fab) fab.classList.toggle('is-hidden', busy);
  }

  /* The floating dock fades while the page is scrolling, so mid-scroll it never sits
     on top of an add-to-cart button. It comes back (and stays tappable) when scrolling stops. */
  /* The menu grid is packed with add-to-cart buttons, so the floating dock steps
     out of the way for as long as that section is on screen and returns on every
     other section. Driven by the section's intersection, not by scroll timing, so
     it cannot flicker or lag behind the scroll. */
  function initMenuDock() {
    var dock = $('#fabDock'), fab = $('#ordersFab');
    var menu = $('#menu'), hero = $('#home');
    if ((!menu && !hero) || (!dock && !fab) || !('IntersectionObserver' in window)) return;
    function setAside(on) {
      if (dock) dock.classList.toggle('is-away', on);
      if (fab) fab.classList.toggle('is-away', on);
    }
    /* الهيرو والمنيو الاتنين فيهم أزرار بتعمل نفس الشغل، والزرار العايم كان
       بيغطي أرقام الهيرو (التقييم ووقت التوصيل) وعلى الفون أزرار الهيرو نفسها.
       فبيختفي طول ما أي واحد منهم على الشاشة ويرجع بعديهم. */
    var state = { menu: false, hero: false };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.target === menu) state.menu = en.isIntersecting;
        if (en.target === hero) state.hero = en.isIntersecting;
      });
      setAside(state.menu || state.hero);
    }, { threshold: 0 });
    if (menu) io.observe(menu);
    if (hero) io.observe(hero);
  }

  function initScrollFade() {
    var dock = $('#fabDock'), fab = $('#ordersFab');
    if (!dock && !fab) return;
    var timer = null;
    function setFade(on) {
      if (dock) dock.classList.toggle('is-scrolling', on);
      if (fab) fab.classList.toggle('is-scrolling', on);
    }
    function onScroll() {
      setFade(true);
      clearTimeout(timer);
      timer = setTimeout(function () { setFade(false); }, 420);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('touchmove', onScroll, { passive: true });
  }

  function renderPromoStrip() {
    var host = $('#promoStrip');
    if (!host) return;
    var promo = (D.order.promoCodes || []).filter(function (p) { return p.banner; })[0];
    if (!promo || promo.type !== 'percent') { host.hidden = true; return; }
    var pct = promo.value + '%';
    var txt = $('#promoStripText'), chip = $('#promoStripCode');
    if (txt) {
      txt.innerHTML = lang === 'ar'
        ? t('promoStripOff') + ' <b>' + pct + '</b> ' + t('promoStripOn')
        : t('promoStripOff') + ' <b>' + pct + '</b> ' + t('promoStripOn');
    }
    if (chip) {
      var label = chip.querySelector('.promo-strip__code-txt');
      if (label) label.textContent = promo.code;
      chip.setAttribute('aria-label', t('promoStripCopy') + ' ' + promo.code);
      chip.hidden = false;
    }
    host.hidden = false;
  }

  function copyPromoCode() {
    var chip = $('#promoStripCode');
    if (!chip) return;
    var code = (chip.querySelector('.promo-strip__code-txt') || chip).textContent.trim();
    var done = function () { toast(t('promoCopied') + ' — ' + code, 'ok'); };
    var fallback = function () {
      var ta = document.createElement('textarea');
      ta.value = code; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { toast(code, 'ok'); }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(done).catch(fallback);
    } else { fallback(); }
  }

  function renderCart() {
    var body = $('#cartBody'), foot = $('#cartFoot');
    if (!body || !foot) return;
    if (!state.cart.length) {
      body.innerHTML = '<div class="cart-empty"><div class="cart-empty__art"><svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 2.5v6.2a2.2 2.2 0 0 0 4.4 0V2.5"/><path d="M8.7 2.5v19"/><path d="M17.5 21.5V2.5c2.2 1.6 3.3 4.2 3.3 7.4 0 2.9-1.1 4.6-3.3 4.6"/></svg></div><b>' + t('emptyCart') + '</b>' +
        '<span>' + t('emptyCartSub') + '</span>' +
        '<button class="btn btn--ghost btn--sm" type="button" data-close-cart>' + t('browseMenu') + '</button></div>';
      foot.innerHTML = '';
      return;
    }
    body.innerHTML = state.cart.map(function (i) {
      var m = cartItemMeta(i);
      if (!m) return '';
      var ex = extrasLabel(i);
      return '<div class="citem">' +
        '<img class="citem__img" src="' + m.img + '" alt="' + escapeHtml(nm(m)) + '" loading="lazy">' +
        '<div><div class="citem__top"><div><div class="citem__name">' + escapeHtml(nm(m)) + '</div>' +
          (ex ? '<div class="citem__extras">+ ' + escapeHtml(ex) + '</div>' : '') +
          (i.note ? '<div class="citem__extras">“' + escapeHtml(i.note) + '”</div>' : '') +
        '</div><div class="citem__price">' + egp(cartUnitPrice(i) * i.qty) + '</div></div>' +
        '<div class="citem__row"><div class="qty">' +
          '<button type="button" data-qty="-1" data-key="' + escapeHtml(i.key) + '" aria-label="minus">−</button>' +
          '<span>' + i.qty + '</span>' +
          '<button type="button" data-qty="1" data-key="' + escapeHtml(i.key) + '" aria-label="plus">+</button>' +
        '</div><button class="citem__del" type="button" data-del="' + escapeHtml(i.key) + '">' + (lang === 'ar' ? 'شيل' : 'Remove') + '</button></div>' +
        '</div></div>';
    }).join('');

    var tt = computeTotals();
    var promoHtml = state.promo
      ? '<div class="promo-ok"><span>✓ ' + escapeHtml(state.promo.code) + ' — ' + escapeHtml(lang === 'ar' ? state.promo.note_ar : state.promo.note_en) + '</span><button type="button" data-promo-clear>' + (lang === 'ar' ? 'شيل' : 'Remove') + '</button></div>'
      : '<div class="promo-row"><input id="promoInput" type="text" placeholder="' + t('promoPh') + '" aria-label="' + t('promoPh') + '"><button type="button" data-promo-apply>' + t('apply') + '</button></div>';

    var loyHtml = renderLoyaltyCard();
    foot.innerHTML = upsellHtml() + loyHtml + promoHtml + zoneHtml() + refHtml() + totalsLinesHtml(tt) +
      '<button class="btn btn--primary btn--block" type="button" data-open-checkout style="margin-top:14px">' + t('checkout') + '</button>';
  }

  function applyPromo() {
    var input = $('#promoInput');
    if (!input) return;
    var code = (input.value || '').trim().toUpperCase();
    var found = D.order.promoCodes.filter(function (p) { return p.code.toUpperCase() === code; })[0];
    if (!found) { toast(t('promoInvalid'), 'err'); return; }
    var tt = computeTotals();
    if (found.minSubtotal && tt.subtotal < found.minSubtotal) {
      toast(t('promoMin') + ' (' + egp(found.minSubtotal) + ')', 'err');
      return;
    }
    state.promo = found;
    renderCart();
    toast('✓ ' + found.code, 'ok');
  }

  /* ============================================================== TABLES
     A table number arrives in the link from a printed QR card (?table=7).
     It sticks to the device so it survives the trip through the cart. */
  var LS_TABLE = 'fh_table_v1';

  function readTable() {
    if (!(D.tables && D.tables.enabled)) return null;
    var m = /[?&]table=([0-9]{1,3})/.exec(location.search);
    if (m) {
      var n = String(parseInt(m[1], 10));
      try { localStorage.setItem(LS_TABLE, n); } catch (e) {}
      return n;
    }
    try { return localStorage.getItem(LS_TABLE) || null; } catch (e) { return null; }
  }

  function renderTablePill() {
    var el = $('#tablePill');
    if (!el) return;
    if (!state.table) { el.hidden = true; return; }
    el.hidden = false;
    el.innerHTML = t('tableWord') + ' <b>' + escapeHtml(state.table) + '</b>';
  }

  /* ============================================================= LOYALTY
     One stamp per order, on this device. A full card unlocks a discount on
     the next order; the reward is spent when the order is placed. */
  var LS_LOY = 'fh_loyalty_v1';

  function loyaltyCfg() { return D.loyalty || {}; }

  function readLoyalty() {
    var l = read(LS_LOY, null);
    if (!l || typeof l !== 'object') l = {};
    l.count = Number(l.count) || 0;
    l.rewards = Number(l.rewards) || 0;
    l.total = Number(l.total) || l.count;
    return l;
  }
  function saveLoyalty(l) { write(LS_LOY, l); state.loyalty = l; }

  function loyaltyAmount(subtotal) {
    var cfg = loyaltyCfg();
    if (!cfg.enabled || !state.useReward || !state.loyalty.rewards || !subtotal) return 0;
    return Math.round(subtotal * (Number(cfg.rewardPercent) || 0)) / 100;
  }

  function renderLoyaltyCard() {
    var cfg = loyaltyCfg();
    if (!cfg.enabled) return '';
    var per = Math.max(1, Number(cfg.ordersPerReward) || 5);
    var l = state.loyalty || { count: 0, rewards: 0 };
    var filled = l.count % per;
    var stamps = '';
    for (var i = 0; i < per; i++) stamps += '<i class="' + (i < filled ? 'is-on' : '') + '"></i>';
    var html = '<div class="loy">' +
      '<div class="loy__top"><b>' + t('loyTitle') + '</b><span dir="ltr">' + filled + ' / ' + per + '</span></div>' +
      '<div class="loy__stamps">' + stamps + '</div>';
    if (l.rewards > 0) {
      html += '<button class="loy__use ' + (state.useReward ? 'is-on' : '') + '" type="button" data-use-reward>' +
        (state.useReward ? t('loyUsed') : t('loyUse').replace('{p}', Number(cfg.rewardPercent) || 0)) + '</button>';
    } else {
      html += '<p class="loy__note">' + escapeHtml(lang === 'ar' ? (cfg.note_ar || '') : (cfg.note_en || '')) + '</p>';
    }
    return html + '</div>';
  }

  /* ============================================================== THEME */
  var LS_THEME = 'fh_theme_v1';

  function applyTheme(next) {
    var th = next === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', th);
    try { localStorage.setItem(LS_THEME, th); } catch (e) {}
    var b = $('#themeBtn');
    if (b) {
      b.setAttribute('aria-pressed', th === 'light' ? 'true' : 'false');
      b.setAttribute('aria-label', th === 'light' ? t('themeToDark') : t('themeToLight'));
      b.setAttribute('title', th === 'light' ? t('themeToDark') : t('themeToLight'));
    }
  }

  /* ============================================ offer end time in Cairo */
  function cairoStamp() {
    var tz = (D.contact.hours && D.contact.hours.timezone) || 'Africa/Cairo';
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
      }).formatToParts(new Date());
      var m = {};
      parts.forEach(function (p) { m[p.type] = p.value; });
      return { y: +m.year, mo: +m.month, d: +m.day, h: parseInt(m.hour, 10) % 24, mi: +m.minute, s: +m.second };
    } catch (e) { return null; }
  }

  function offerLeft(d) {
    if (!d || !d.endsAt) return null;
    var p = String(d.endsAt).split('T');
    var dp = (p[0] || '').split('-');
    var tp = (p[1] || '23:59').split(':');
    if (dp.length < 3) return null;
    var end = Date.UTC(+dp[0], +dp[1] - 1, +dp[2], parseInt(tp[0], 10) || 0, parseInt(tp[1], 10) || 0, 0);
    var n = cairoStamp();
    if (!n) return null;
    var nowMs = Date.UTC(n.y, n.mo - 1, n.d, n.h, n.mi, n.s);
    return Math.max(0, Math.floor((end - nowMs) / 1000));
  }

  /* ========================================================= PRODUCT MODAL */
  function openProduct(id) {
    var p = productById(id);
    if (!p) return;
    state.modalProduct = p;
    state.modalQty = 1;
    state.modalExtras = [];
    renderProductModal();
    openModal('#prodModal');
  }

  function renderProductModal() {
    var p = state.modalProduct;
    var host = $('#prodModalCard');
    if (!p || !host) return;
    host.innerHTML = '<div class="pm">' +
      '<div class="pm__media"><img src="' + p.img + '" alt="' + escapeHtml(nm(p)) + '">' +
        '<button class="pm__close" type="button" data-close-modal aria-label="' + t('close') + '">×</button></div>' +
      '<div class="pm__body">' +
        '<div class="pm__names"><h3>' + escapeHtml(p.ar) + '</h3><div class="pm__en">' + escapeHtml(p.en) + '</div></div>' +
        '<p class="pm__desc">' + escapeHtml(ds(p)) + '</p>' +
        '<div class="pm__price">' + priceHtml(p) + '</div>' +
        '<div class="pm__block"><h4>' + t('extrasTitle') + '</h4><div class="extras">' +
          D.extras.map(function (e) {
            return '<label class="extra"><input type="checkbox" data-extra="' + e.id + '"><span class="extra__name">' + escapeHtml(nm(e)) + '</span>' +
              '<span class="extra__price">+ ' + egp(e.price) + '</span></label>';
          }).join('') +
        '</div></div>' +
        '<div class="pm__block pm__notes"><h4>' + t('notesTitle') + '</h4>' +
          '<textarea id="pmNote" placeholder="' + t('notesPh') + '"></textarea></div>' +
        '<div class="pm__foot">' +
          '<div class="qty"><button type="button" data-pm-qty="-1" aria-label="minus">−</button><span id="pmQty">1</span><button type="button" data-pm-qty="1" aria-label="plus">+</button></div>' +
          '<button class="btn btn--primary" type="button" id="pmAdd">' + t('addBtn') + ' · <span id="pmTotal">' + egp(p.price) + '</span></button>' +
        '</div>' +
      '</div></div>';
    updatePmTotal();
  }

  function updatePmTotal() {
    var p = state.modalProduct;
    if (!p) return;
    var unit = p.price + state.modalExtras.reduce(function (s, eid) {
      var e = D.extras.filter(function (x) { return x.id === eid; })[0];
      return s + (e ? e.price : 0);
    }, 0);
    var qtyEl = $('#pmQty'); if (qtyEl) qtyEl.textContent = state.modalQty;
    var totEl = $('#pmTotal'); if (totEl) totEl.textContent = egp(unit * state.modalQty);
  }

  /* ============================================================== CHECKOUT */
  function openCheckout() {
    var tt = computeTotals();
    if (!state.cart.length) {
      toast(t('emptyCart') + ' — ' + t('emptyCartSub'), 'err');
      openCart();
      return;
    }
    if (tt.subtotal < D.order.minOrder) {
      toast(t('minOrder') + ' ' + egp(D.order.minOrder) + ' — ' + t('addMore') + ' ' + egp(D.order.minOrder - tt.subtotal), 'err');
    }
    renderCheckout();
    closeCart();
    openModal('#checkoutModal');
  }

  function renderCheckout() {
    var host = $('#checkoutCard');
    if (!host) return;
    var tt = computeTotals();
    var items = state.cart.map(function (i) {
      var m = cartItemMeta(i); if (!m) return '';
      var ex = extrasLabel(i);
      return '<div class="co__item"><span>' + i.qty + '× ' + escapeHtml(nm(m)) + (ex ? ' <em>+ ' + escapeHtml(ex) + '</em>' : '') + '</span><span>' + egp(cartUnitPrice(i) * i.qty) + '</span></div>';
    }).join('');

    host.innerHTML = '<div class="co">' +
      '<div class="co__head"><div><h3>' + t('checkout') + '</h3><p>' + (lang === 'ar' ? 'املأ البيانات وبعدها ابعت الأوردر على واتساب.' : 'Fill in your details, then send the order on WhatsApp.') + '</p></div>' +
        '<button class="icon-btn" type="button" data-close-modal aria-label="' + t('close') + '">×</button></div>' +
      '<div class="banner"><span>ⓘ</span><span><b>' + (lang === 'ar' ? 'نسخة تجريبية' : 'Demo build') + ':</b> ' + t('demoBanner') + '</span></div>' +
      '<form id="coForm" novalidate><div class="co__grid">' +
        '<div>' +
          '<div class="field"><label for="coName">' + t('name') + ' <span>*</span></label><input id="coName" name="name" autocomplete="name" placeholder="' + (lang === 'ar' ? 'مثال: عبدالله فريد' : 'e.g. Abdallah Farid') + '"><div class="err" data-err="name"></div></div>' +
          '<div class="field"><label for="coPhone">' + t('phone') + ' <span>*</span></label><input id="coPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx"><div class="err" data-err="phone"></div></div>' +
          '<div class="field"><label for="coAddress">' + t('address') + ' <span>*</span></label><textarea id="coAddress" name="address" rows="2" placeholder="' + t('addressPh') + '"></textarea><div class="err" data-err="address"></div></div>' +
          '<div class="field"><label for="coLoc">' + t('locationDetails') + '</label><input id="coLoc" name="location" placeholder="' + t('locationPh') + '"><div class="err" data-err="location"></div></div>' +
          '<div class="field"><label for="coNotes">' + t('notes') + '</label><textarea id="coNotes" name="notes" rows="2" placeholder="' + t('notesPh2') + '"></textarea></div>' +
          (zoneRows().length ? '<div class="field"><label for="coZone">' + t('zoneLabel') + '</label>' +
            '<select id="coZone" name="zone">' +
              '<option value="">' + t('zonePick') + '</option>' +
              zoneRows().map(function (r) {
                return '<option value="' + escapeHtml(r.id) + '"' + (r.id === state.zone ? ' selected' : '') + '>' +
                  escapeHtml(zoneName(r)) + ' — ' + egp(Number(r.fee) || 0) + ' · ' + escapeHtml(zoneEta(r)) + '</option>';
              }).join('') +
            '</select></div>' : '') +
          '<div class="field"><label>' + t('payment') + '</label><div class="pay-opts">' +
            '<label class="pay is-on"><input type="radio" name="pay" value="cod" checked><span class="pay__txt"><b>' + t('cod') + '</b><small>' + t('codNote') + '</small></span></label>' +
            '<label class="pay is-off"><input type="radio" name="pay" value="online" disabled><span class="pay__txt"><b>' + t('online') + '</b><small>' + t('onlineNote') + '</small></span></label>' +
          '</div></div>' +
        '</div>' +
        '<div class="co__summary"><h4>' + t('yourCart') + '</h4><div class="co__items">' + items + '</div>' +
          '<div id="coTotals">' + totalsLinesHtml(tt) + '</div>' +
          refHtml() +
          '<p class="co__note">' + (lang === 'ar' ? D.order.taxNote_ar : D.order.taxNote_en) + '</p>' +
          '<button class="btn btn--primary btn--block" type="submit" form="coForm" style="margin-top:14px">' + t('placeOrder') + '</button>' +
          '<button class="btn btn--ghost btn--block btn--sm" type="button" data-close-modal style="margin-top:8px">' + t('backToCart') + '</button>' +
        '</div>' +
      '</div></form></div>';

    $('#coForm').addEventListener('submit', onCheckoutSubmit);
  }

  function updateCheckoutTotals() {
    var host = $('#coTotals');
    if (host) host.innerHTML = totalsLinesHtml(computeTotals());
  }

  function onCheckoutSubmit(e) {
    e.preventDefault();
    var f = e.target;
    var name = (f.name.value || '').trim();
    var phone = (f.phone.value || '').replace(/[\s\-()]/g, '');
    var address = (f.address.value || '').trim();
    var loc = (f.location.value || '').trim();
    var notes = (f.notes.value || '').trim();
    var ok = true;

    function setErr(field, msg, bad) {
      var el = f.querySelector('[data-err="' + field + '"]');
      var input = f.querySelector('[name="' + field + '"]');
      if (el) el.textContent = msg || '';
      if (input) input.classList.toggle('is-bad', !!bad);
    }
    setErr('name', '', false); setErr('phone', '', false); setErr('address', '', false);

    if (name.length < 3) { setErr('name', t('badName'), true); ok = false; }
    if (!/^01[0-9]{9}$/.test(phone)) { setErr('phone', t('badPhone'), true); ok = false; }
    if (address.length < 8) { setErr('address', t('badAddress'), true); ok = false; }
    if (!ok) { toast(lang === 'ar' ? 'راجع البيانات المطلوبة' : 'Check the required fields', 'err'); return; }

    var tt = computeTotals();
    var order = {
      id: 'FH-' + Date.now().toString(36).toUpperCase().slice(-6),
      at: new Date().toISOString(),
      customer: { name: name, phone: phone, address: address, location: loc, notes: notes,
        zone: zoneRow(state.zone) ? zoneName(zoneRow(state.zone)) : '',
        eta: zoneRow(state.zone) ? zoneEta(zoneRow(state.zone)) : '' },
      items: state.cart.map(function (i) {
        var m = cartItemMeta(i);
        return { id: i.id, kind: i.kind, extrasIds: (i.extras || []).slice(), name: nm(m), en: m.en, qty: i.qty, unit: cartUnitPrice(i), extras: extrasLabel(i), note: i.note };
      }),
      totals: tt, payment: 'cod', status: 'demo-not-sent',
      promo: state.promo ? { code: state.promo.code, type: state.promo.type, value: state.promo.value } : null,
      table: state.table || null,
      loyalty: { used: loyaltyAmount(tt.subtotal) > 0, discount: loyaltyAmount(tt.subtotal) },
      referral: state.ref ? { code: state.ref.code, percent: state.ref.percent } : null,
      lang: lang
    };
    var orders = read(LS.orders, []);
    orders.unshift(order);
    write(LS.orders, orders.slice(0, 20));

    /* loyalty: one stamp per order, and spend a reward if one was used */
    if (loyaltyCfg().enabled) {
      var loy = readLoyalty();
      loy.count += 1;
      loy.total += 1;
      var per = Math.max(1, Number(loyaltyCfg().ordersPerReward) || 5);
      if (loy.count % per === 0) loy.rewards += 1;
      if (order.loyalty.used && loy.rewards > 0) loy.rewards -= 1;
      saveLoyalty(loy);
      state.useReward = false;
    }
    if (state.ref) { write(LS.refUsed, state.ref.code); state.ref = null; }
    state.lastOrder = order;

    // Optional Google Form mirror (assets/js/order-form.js). Silent no-op
    // until it is configured; it never blocks the order or the WhatsApp open.
    if (window.OrderForm && window.OrderForm.ready()) window.OrderForm.submit(order);

    // Open WhatsApp straight from the confirm click, while the browser still
    // counts this as a user gesture, so the popup blocker lets it through.
    var waWin = null;
    try { waWin = window.open(waLinkFor(order), '_blank'); } catch (err) { waWin = null; }
    if (waWin) { try { waWin.opener = null; } catch (err) {} }

    renderOrderSuccess(order);
    if (!waWin) toast(t('waAutoBlocked'), 'err');
  }

  function waLinkFor(order) {
    var L = [];
    L.push('*' + t('waIntro') + '*');
    L.push('');
    order.items.forEach(function (i) {
      L.push('• ' + i.qty + '× ' + i.name + (i.extras ? ' (+ ' + i.extras + ')' : '') + ' — ' + egp(i.unit * i.qty));
      if (i.note) L.push('   ↳ ' + i.note);
    });
    L.push('');
    L.push(t('subtotal') + ': ' + egp(order.totals.subtotal));
    if (order.totals.discount > 0) L.push(t('discount') + ': -' + egp(order.totals.discount));
    L.push(t('delivery') + ': ' + (order.totals.delivery === 0 ? t('deliveryFree') : egp(order.totals.delivery)));
    L.push('*' + t('total') + ': ' + egp(order.totals.total) + '*');
    L.push('');
    L.push(t('waName') + ': ' + order.customer.name);
    L.push(t('waPhone') + ': ' + order.customer.phone);
    L.push(t('waAddr') + ': ' + order.customer.address + (order.customer.location ? ' — ' + order.customer.location : ''));
    if (order.customer.zone) L.push(t('waZone') + ': ' + order.customer.zone + (order.customer.eta ? ' — ' + order.customer.eta : ''));
    if (order.referral) L.push(t('waRef') + ': ' + order.referral.code + ' (−' + order.referral.percent + '%)');
    if (order.table) L.push(t('waTable') + ': ' + order.table);
    if (order.customer.notes) L.push(t('waNotes') + ': ' + order.customer.notes);
    L.push(t('waPay') + ': ' + t('cod'));
    L.push(t('orderId') + ': ' + order.id);
    return 'https://wa.me/' + D.contact.whatsapp + '?text=' + encodeURIComponent(L.join('\n'));
  }

  function renderOrderSuccess(order) {
    var host = $('#checkoutCard');
    if (!host) return;
    host.innerHTML = '<div class="co"><div class="co__success">' +
      '<div class="tick">✓</div>' +
      '<h3>' + t('orderPlaced') + '</h3>' +
      '<p>' + t('orderPlacedSub') + '</p>' +
      '<div class="order-id">' + t('orderId') + ' · ' + order.id + '</div>' +
      '<div><a class="btn btn--primary" href="' + waLinkFor(order) + '" target="_blank" rel="noopener">' + t('sendWa') + '</a>' +
      '<button class="btn btn--ghost" type="button" data-close-modal>' + t('close') + '</button></div>' +
      '</div></div>';
    state.cart = [];
    state.promo = null;
    saveCart();
    renderCart();
    updateOrdersBadge();
  }

  /* ================================================================ TOASTS */
  function clearToasts() {
    var host = $('#toasts');
    if (host) host.innerHTML = '';
  }

  function toast(msg, kind) {
    var host = $('#toasts');
    if (!host) return;
    // With the cart drawer open the footer carries the totals, so a bottom toast
    // would sit on top of them: quiet "added" notes are skipped and errors move
    // to the top of the screen instead.
    var drawerOpen = !!document.querySelector('#cartDrawer.is-open');
    if (drawerOpen && kind !== 'err') return;
    host.classList.toggle('is-top', drawerOpen);
    var el = document.createElement('div');
    el.className = 'toast' + (kind ? ' toast--' + kind : '');
    el.innerHTML = '<span class="toast__ic">' + (kind === 'err' ? '⚠' : '✓') + '</span><span>' + escapeHtml(msg) + '</span>';
    host.appendChild(el);
    setTimeout(function () { el.classList.add('is-out'); }, 2400);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2900);
  }

  /* ============================================================ OVERLAYS */
  function openModal(sel) {
    var m = $(sel);
    if (!m) return;
    clearToasts();
    m.classList.add('is-open');
    updateOrdersFab();
    m.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('lock');
    var focusable = m.querySelector('input,button,textarea,select');
    if (focusable) setTimeout(function () { focusable.focus({ preventScroll: true }); }, 120);
  }
  function closeModals() {
    $$('.modal').forEach(function (m) { m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true'); });
    if (!$('.drawer.is-open')) document.documentElement.classList.remove('lock');
    updateOrdersFab();
  }
  /* ---------------------------------------------------------------- share */
  var SHARE_URL = (function () {
    var c = document.querySelector('link[rel="canonical"]');
    return (c && c.href) || (location.origin + location.pathname);
  })();

  function sharePayload() {
    return {
      title: D.brand.name_en + ' — ' + D.brand.name_ar,
      text: t('shareText'),
      url: SHARE_URL
    };
  }

  function legacyCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast(t('copyFailed'), 'bad'); }
    ta.remove();
  }

  function copyShareLink() {
    var done = function () { toast(t('linkCopied')); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(SHARE_URL).then(done, function () { legacyCopy(SHARE_URL, done); });
    } else {
      legacyCopy(SHARE_URL, done);
    }
  }

  function shareFallback(d) {
    var u = $('#shareUrl');
    if (u) u.textContent = d.url;
    var w = $('#shareWa');
    if (w) w.href = 'https://wa.me/?text=' + encodeURIComponent(d.text + ' ' + d.url);
    openModal('#shareModal');
  }

  function shareSite() {
    var d = sharePayload();
    if (navigator.share) {
      navigator.share(d).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        shareFallback(d);
      });
      return;
    }
    shareFallback(d);
  }

  function openCart() {
    renderCart();
    clearToasts();
    $('#cartDrawer').classList.add('is-open');
    $('#cartDrawer').setAttribute('aria-hidden', 'false');
    $('#scrim').classList.add('is-on');
    document.documentElement.classList.add('lock');
    updateOrdersFab();
  }
  function closeCart() {
    $('#cartDrawer').classList.remove('is-open');
    $('#cartDrawer').setAttribute('aria-hidden', 'true');
    $('#scrim').classList.remove('is-on');
    if (!$('.modal.is-open')) document.documentElement.classList.remove('lock');
    updateOrdersFab();
  }

  /* ============================================================== LANGUAGE */
  function applyLang(next) {
    lang = next;
    localStorage.setItem(LS.lang, lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (T[lang][k] != null) el.textContent = T[lang][k];
    });
    $$('.lang-switch__opt').forEach(function (o) { o.classList.toggle('is-active', o.getAttribute('data-lang') === lang); });
    var si = $('#searchInput'); if (si) si.placeholder = t('searchPh');
    var so = $('#sortSelect');
    if (so) {
      ['sortDefault', 'sortAsc', 'sortDesc', 'sortName'].forEach(function (k, i) {
        if (so.options[i]) so.options[i].textContent = t(k);
      });
    }
    renderCategories(); renderChips(); renderProducts(); renderDeals(); renderStats();
    renderReviews(); renderGallery(); renderTodayOffer(); renderOpenNow(); renderContact(); renderFooter(); renderCart(); renderPromoStrip(); updateOrdersBadge();
    renderParty(); renderFaq();
    if (state.modalProduct && $('#prodModal').classList.contains('is-open')) renderProductModal();
  }

  /* ============================================================== LIGHTBOX */
  var lbIndex = 0;
  function openLightbox(i) {
    lbIndex = i;
    var g = D.gallery[lbIndex];
    $('#lbImg').src = g.img;
    $('#lbImg').alt = nm(g);
    $('#lbCap').textContent = nm(g);
    $('#lightbox').classList.add('is-open');
    $('#lightbox').setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('lock');
  }
  function closeLightbox() {
    $('#lightbox').classList.remove('is-open');
    $('#lightbox').setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('lock');
  }
  function lbStep(d) {
    lbIndex = (lbIndex + d + D.gallery.length) % D.gallery.length;
    openLightbox(lbIndex);
  }

  /* ================================================================ EVENTS */
  document.addEventListener('click', function (e) {
    var el;

    if ((el = e.target.closest('[data-add]'))) {
      addItem(el.getAttribute('data-add'), 'product', 1, [], '');
      el.classList.add('is-added');
      var old = el.querySelector('span') ? el.querySelector('span').textContent : el.textContent;
      if (el.querySelector('span')) el.querySelector('span').textContent = t('added');
      setTimeout(function () { el.classList.remove('is-added'); if (el.querySelector('span')) el.querySelector('span').textContent = t('addToCart'); }, 1300);
      return;
    }
    if ((el = e.target.closest('[data-add-deal]'))) {
      addItem(el.getAttribute('data-add-deal'), 'deal', 1, [], '');
      return;
    }
    if ((el = e.target.closest('[data-fav]'))) {
      var id = el.getAttribute('data-fav');
      var idx = state.fav.indexOf(id);
      if (idx > -1) { state.fav.splice(idx, 1); toast(t('favRemoved')); }
      else { state.fav.push(id); toast(t('favAdded'), 'ok'); }
      write(LS.fav, state.fav);
      el.classList.toggle('is-on', idx === -1);
      el.setAttribute('aria-pressed', String(idx === -1));
      if (state.collection === 'fav') renderProducts();
      return;
    }
    if ((el = e.target.closest('[data-open]'))) { openProduct(el.getAttribute('data-open')); return; }
    if ((el = e.target.closest('[data-qty]'))) { changeQty(el.getAttribute('data-key'), parseInt(el.getAttribute('data-qty'), 10)); return; }
    if ((el = e.target.closest('[data-del]'))) { removeItem(el.getAttribute('data-del')); return; }
    if (e.target.closest('#promoStripCode')) { copyPromoCode(); return; }
    if ((el = e.target.closest('[data-promo-apply]'))) { applyPromo(); return; }
    if ((el = e.target.closest('[data-promo-clear]'))) { state.promo = null; renderCart(); return; }
    if (e.target.closest('[data-open-checkout]')) { openCheckout(); return; }
    if (e.target.closest('[data-close-cart]')) { closeCart(); return; }
    if (e.target.closest('[data-close-modal]')) { closeModals(); return; }
    if ((el = e.target.closest('[data-cat]'))) {
      state.cat = el.getAttribute('data-cat');
      renderChips(); renderProducts();
      return;
    }
    if ((el = e.target.closest('[data-coll]'))) {
      state.collection = el.getAttribute('data-coll');
      renderChips(); renderProducts();
      return;
    }
    if ((el = e.target.closest('[data-cat-go]'))) {
      state.cat = el.getAttribute('data-cat-go');
      state.collection = 'all';
      renderChips(); renderProducts();
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if ((el = e.target.closest('[data-lb]'))) { openLightbox(parseInt(el.getAttribute('data-lb'), 10)); return; }
    if ((el = e.target.closest('[data-pm-qty]'))) {
      state.modalQty = Math.max(1, state.modalQty + parseInt(el.getAttribute('data-pm-qty'), 10));
      updatePmTotal(); return;
    }
    if (e.target.closest('#pmAdd')) {
      var note = $('#pmNote') ? $('#pmNote').value.trim() : '';
      addItem(state.modalProduct.id, 'product', state.modalQty, state.modalExtras, note);
      closeModals();
      return;
    }
    if (e.target.closest('#cartBtn')) { openCart(); return; }
    if (e.target.closest('#cartClose')) { closeCart(); return; }
    if (e.target.closest('#scrim')) { closeCart(); return; }
    if (e.target.closest('#lbClose')) { closeLightbox(); return; }
    if (e.target.closest('#lbPrev')) { lbStep(-1); return; }
    if (e.target.closest('#lbNext')) { lbStep(1); return; }
    if (e.target.closest('#toTop')) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (e.target.closest('#resetFilters')) {
      state.cat = 'all'; state.collection = 'all'; state.q = ''; state.sort = 'default';
      $('#searchInput').value = ''; $('#sortSelect').value = 'default';
      $('#menuSearchWrap');
      renderChips(); renderProducts(); return;
    }
    if (e.target.closest('#burger')) {
      var nl = $('#navLinks');
      var open = nl.classList.toggle('is-open');
      $('#burger').classList.toggle('is-open', open);
      $('#burger').setAttribute('aria-expanded', String(open));
      return;
    }
    if (e.target.closest('.nav__links a')) {
      $('#navLinks').classList.remove('is-open');
      $('#burger').classList.remove('is-open');
    }
  });

  document.addEventListener('change', function (e) {
    var el;
    if ((el = e.target.closest('[data-extra]'))) {
      var id = el.getAttribute('data-extra');
      if (el.checked) { if (state.modalExtras.indexOf(id) === -1) state.modalExtras.push(id); }
      else state.modalExtras = state.modalExtras.filter(function (x) { return x !== id; });
      el.closest('.extra').classList.toggle('is-on', el.checked);
      updatePmTotal();
      return;
    }
    if (e.target.id === 'sortSelect') { state.sort = e.target.value; renderProducts(); return; }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModals(); closeCart();
      if ($('#lightbox').classList.contains('is-open')) closeLightbox();
    }
    if ($('#lightbox').classList.contains('is-open')) {
      if (e.key === 'ArrowRight') lbStep(1);
      if (e.key === 'ArrowLeft') lbStep(-1);
    }
    if ((e.key === 'Enter' || e.key === ' ') && document.activeElement) {
      var a = document.activeElement;
      if (a.matches('[data-open],[data-cat-go],[data-lb]')) { e.preventDefault(); a.click(); }
    }
  });

  var searchTimer;
  function bindSearch() {
    var input = $('#searchInput');
    if (!input) return;
    input.addEventListener('input', function () {
      var wrap = input.closest('.menu-search');
      if (wrap) wrap.classList.toggle('has-value', !!input.value);
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () { state.q = input.value; renderProducts(); }, 180);
    });
    var clr = $('#searchClear');
    if (clr) clr.addEventListener('click', function () {
      input.value = ''; state.q = ''; input.closest('.menu-search').classList.remove('has-value'); renderProducts();
    });
  }

  /* =============================================================== EFFECTS */
  var revealObs = null;
  function observeReveals() {
    if (!('IntersectionObserver' in window)) { $$('.reveal').forEach(function (el) { el.classList.add('is-in'); }); return; }
    if (!revealObs) {
      revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); revealObs.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    }
    $$('.reveal:not(.is-in)').forEach(function (el) { revealObs.observe(el); });
  }

  function countUp() {
    $$('.stat b[data-count]').forEach(function (el) {
      if (el.getAttribute('data-display')) return;
      var target = parseFloat(el.getAttribute('data-count')) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      if (!('IntersectionObserver' in window)) { el.textContent = target + suffix; return; }
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          obs.disconnect();
          var start = performance.now(), dur = 1200;
          function step(now) {
            var p = Math.min(1, (now - start) / dur);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + suffix;
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
      }, { threshold: 0.4 });
      obs.observe(el);
    });
  }

  function spawnEmbers() {
    var host = $('#embers');
    if (!host) return;
    var n = window.innerWidth < 700 ? 14 : 26;
    var html = '';
    for (var i = 0; i < n; i++) {
      var left = Math.random() * 100;
      var dur = 7 + Math.random() * 9;
      var delay = -Math.random() * 14;
      var dx = (Math.random() * 90 - 45).toFixed(0) + 'px';
      var size = 2 + Math.random() * 2.5;
      html += '<i class="ember" style="left:' + left + '%;width:' + size + 'px;height:' + size + 'px;animation-duration:' + dur + 's;animation-delay:' + delay + 's;--dx:' + dx + '"></i>';
    }
    host.innerHTML = html;
  }

  function heroParallax() {
    var scene = $('#heroScene');
    if (!scene) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || window.matchMedia('(hover:none)').matches) return;
    var layers = $$('[data-depth]', scene);
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    window.addEventListener('mousemove', function (e) {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });
    function tick() {
      cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
      layers.forEach(function (l) {
        var d = parseFloat(l.getAttribute('data-depth')) || 1;
        var base = l.classList.contains('hero__food') ? 'translate(0,-50%) ' : '';
        l.style.transform = base + 'translate3d(' + (cx * d * 12).toFixed(2) + 'px,' + (cy * d * 10).toFixed(2) + 'px,0) rotateY(' + (cx * d * 2).toFixed(2) + 'deg)';
      });
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(tick);
      else raf = null;
    }
  }

  function tiltCards() {
    if (window.matchMedia('(hover:none)').matches) return;
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    document.addEventListener('mousemove', function (e) {
      var card = e.target.closest('.prod, .cat-card');
      if (!card) return;
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'translateY(-5px) rotateX(' + (-py * 5).toFixed(2) + 'deg) rotateY(' + (px * 6).toFixed(2) + 'deg)';
    }, { passive: true });
    document.addEventListener('mouseleave', function () {}, true);
    document.addEventListener('mouseout', function (e) {
      var card = e.target.closest('.prod, .cat-card');
      if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
    });
  }

  function magneticButtons() {
    if (window.matchMedia('(hover:none)').matches) return;
    document.addEventListener('mousemove', function (e) {
      var b = e.target.closest('.magnetic');
      if (!b) return;
      var r = b.getBoundingClientRect();
      var px = (e.clientX - r.left - r.width / 2) / (r.width / 2);
      var py = (e.clientY - r.top - r.height / 2) / (r.height / 2);
      b.style.transform = 'translate(' + (px * 5).toFixed(1) + 'px,' + (py * 4).toFixed(1) + 'px)';
    }, { passive: true });
    document.addEventListener('mouseout', function (e) {
      var b = e.target.closest('.magnetic');
      if (b && !b.contains(e.relatedTarget)) b.style.transform = '';
    });
  }

  function navScroll() {
    var nav = $('#nav');
    function onScroll() {
      var y = window.scrollY;
      nav.classList.toggle('is-scrolled', y > 40);
      var tt = $('#toTop');
      if (tt) tt.classList.toggle('is-on', y > 700);
      var secs = ['home', 'menu', 'deals', 'about', 'gallery', 'contact'];
      var current = 'home';
      secs.forEach(function (id) {
        var s = document.getElementById(id);
        if (s && s.getBoundingClientRect().top <= 140) current = id;
      });
      $$('.nav__links a').forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + current);
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function langSwitch() {
    $$('.lang-switch__opt').forEach(function (o) {
      o.addEventListener('click', function () {
        var next = o.getAttribute('data-lang');
        if (next !== lang) applyLang(next);
      });
    });
  }

  function preloader() {
    var p = $('#preloader');
    if (!p) return;
    function done() { setTimeout(function () { p.classList.add('is-done'); }, 260); }
    if (document.readyState === 'complete') done();
    else window.addEventListener('load', done);
    setTimeout(done, 3200);
  }

  /* ============================================================= SIGNATURE */
  function renderSignature() {
    var sig = D.signature;
    if (!sig || !sig.enabled) return;

    /* fixed low-opacity corner mark */
    if (sig.watermark) {
      var w = document.createElement('div');
      w.className = 'watermark';
      w.textContent = sig.name;
      w.style.opacity = String(sig.opacity == null ? 0.16 : sig.opacity);
      document.body.appendChild(w);
    }

    /* name in the header, next to the cart and the language switch */
    if (sig.navName) {
      var nav = $('#navOwner');
      if (nav) {
        nav.innerHTML = '<span class="nav__owner-name"><i></i>' + escapeHtml(sig.shortName) + '</span>' +
          (sig.phone ? '<a class="nav__owner-phone" dir="ltr" href="tel:' + escapeHtml(telHref(sig.phone)) + '">' + escapeHtml(sig.phone) + '</a>' : '');
      }
    }

    /* repeating name + number behind the sections, very low opacity */
    if (sig.sectionWatermark) {
      var label = sig.shortName + ' ' + sig.phone;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="420" height="220">' +
        '<text x="10" y="120" fill="#ffffff" font-family="Cairo,sans-serif" font-size="19" font-weight="700" ' +
        'letter-spacing="1.5" transform="rotate(-18 210 110)">' + label + '</text></svg>';
      var uri = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
      var sections = $$('.section, .footer');   /* not the hero: the mark never sits over the food photo */
      sections.forEach(function (el) {
        var layer = document.createElement('div');
        layer.className = 'wm-layer';
        layer.setAttribute('aria-hidden', 'true');
        layer.style.backgroundImage = uri;
        layer.style.opacity = String(sig.sectionOpacity == null ? 0.05 : sig.sectionOpacity);
        el.insertBefore(layer, el.firstChild);
      });
    }

    /* the phone number under the hero name, same treatment, taps to dial */
    var heroPhone = $('#heroSigPhone');
    if (heroPhone) {
      if (sig.phone) {
        heroPhone.textContent = sig.phone;
        heroPhone.href = 'tel:' + telHref(sig.phone);
        heroPhone.hidden = false;
      } else {
        heroPhone.hidden = true;
      }
    }

    /* hero name: animates in, then stays large */
    var host = $('#heroSig');
    var text = $('#heroSigText');
    if (sig.heroIntro && host && text) {
      text.innerHTML = sig.name.split('').map(function (ch, i) {
        return '<span style="animation-delay:' + (0.18 + i * 0.045).toFixed(2) + 's">' + (ch === ' ' ? '&nbsp;' : escapeHtml(ch)) + '</span>';
      }).join('');
      host.classList.add('is-intro');
      if (!sig.heroStatic) {
        setTimeout(function () {
          host.classList.add('is-settling');
          host.classList.remove('is-intro');
          setTimeout(function () { host.classList.add('is-settled'); host.classList.remove('is-settling'); }, 1100);
        }, 2600);
      }
    }
  }

  /* ================================================================== INIT */
  function init() {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    $$('.lang-switch__opt').forEach(function (o) { o.classList.toggle('is-active', o.getAttribute('data-lang') === lang); });
    applyLang(lang);
    bindSearch();
    langSwitch();
    state.table = readTable();
    state.loyalty = readLoyalty();
    renderTablePill();
    var storedTheme = 'dark';
    try { storedTheme = localStorage.getItem(LS_THEME) || 'dark'; } catch (e) {}
    applyTheme(storedTheme);
    var themeBtn = $('#themeBtn');
    if (themeBtn) themeBtn.addEventListener('click', function () {
      applyTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
    });
    var priceSel = $('#priceSelect');
    if (priceSel) priceSel.addEventListener('change', function () { state.priceBand = priceSel.value; renderProducts(); });
    var spicyBtn = $('#spicyChip');
    if (spicyBtn) spicyBtn.addEventListener('click', function () {
      state.spicyOnly = !state.spicyOnly;
      spicyBtn.classList.toggle('is-active', state.spicyOnly);
      spicyBtn.setAttribute('aria-pressed', String(state.spicyOnly));
      renderProducts();
    });
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-use-reward]') : null;
      if (!b) return;
      state.useReward = !state.useReward;
      renderCart();
    });
    $$('.js-share').forEach(function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); shareSite(); });
    });
    var shareCloseBtn = $('#shareClose');
    if (shareCloseBtn) shareCloseBtn.addEventListener('click', closeModals);
    var shareCopyBtn = $('#shareCopy');
    if (shareCopyBtn) shareCopyBtn.addEventListener('click', copyShareLink);
    navScroll();
    initScrollFade();
    initMenuDock();
    initParty();
    renderFaq();
    document.addEventListener('click', function (e) {
      var el = e.target && e.target.closest ? e.target : null;
      if (!el) return;
      var up = el.closest('[data-upsell]');
      if (up) { addItem(up.getAttribute('data-upsell'), 'product', 1, [], ''); return; }
      if (el.closest('[data-ref-apply]')) { applyRefCode(); return; }
      if (el.closest('[data-ref-clear]')) {
        state.ref = null;
        renderCart();
        updateCheckoutTotals();
        toast(t('refCleared'), 'ok');
        return;
      }
      if (el.closest('[data-ref-copy]')) { copyOwnCode(); return; }
    });
    document.addEventListener('change', function (e) {
      if (!e.target) return;
      if (e.target.id === 'zoneSelect') {
        state.zone = e.target.value;
        write(LS.zone, state.zone);
        renderCart();
      }
      if (e.target.id === 'coZone') {
        state.zone = e.target.value;
        write(LS.zone, state.zone);
        updateCheckoutTotals();
        renderCart();
      }
    });
    heroParallax();
    spawnEmbers();
    tiltCards();
    magneticButtons();
    preloader();
    renderSignature();
    renderTodayOffer();
    renderOpenNow();
    renderScore();
    setInterval(tickTodayOffer, 1000);
    setInterval(renderOpenNow, 60000);
    updateCartCount();
    renderCart();
    observeReveals();
    $$('.nav__links a, .scroll-ind').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var href = a.getAttribute('href') || '';
        if (href.charAt(0) === '#') {
          var target = document.querySelector(href);
          if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        }
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
