/* ============================================================================
   FLAME HOUSE — ملف البيانات الوحيد / SINGLE EDITABLE DATA FILE
   ----------------------------------------------------------------------------
   كل حاجة في الموقع بتتقرأ من الملف ده: الأسعار، الأصناف، الأقسام، العروض،
   بيانات المطعم، أرقام التواصل، مصاريف التوصيل، أكواد الخصم.
   عدّل هنا وخلاص، مش محتاج تلمس أي كود تاني.

   EVERYTHING on the site is driven by this file: prices, products, categories,
   deals, contact details, delivery fees, discount codes.
   Edit here only — you never need to touch another file.

   ملاحظة / NOTE:
   كل الأسعار والأسماء والتقييمات هنا بيانات تجريبية قابلة للتعديل.
   All prices, names and reviews below are editable SAMPLE data.
   ============================================================================ */

window.FH = {

  /* ---------------------------------------------------------------- BRAND */
  brand: {
    name_en: "FLAME HOUSE",
    name_ar: "فليم هاوس",
    tagline_en: "THE TASTE OF FIRE",
    tagline_ar: "طعم مختلف.. تجربة متتكررش",
    heroText_en: "Discover a world of flame-grilled flavour and fresh meals, prepared with love and the best ingredients.",
    heroText_ar: "نكهات مشوية ووجبات طازة بتتحضر بحب ومن أجود المكونات.",
    aboutTitle_en: "MORE THAN JUST FOOD",
    aboutTitle_ar: "أكتر من مجرد أكل",
    aboutText_ar: "في فليم هاوس إحنا مؤمنين إن الأكل مش مجرد وجبة.. دي تجربة كاملة. من اختيار المكونات الطازة لآخر لمسة في التحضير والتقديم، هدفنا نقدّملك طعم يخليك ترجع تاني.",
    aboutText_en: "At FLAME HOUSE we believe a meal is never just a meal — it is a whole experience. From picking the freshest ingredients to the last touch of preparation and plating, our goal is a taste that brings you back."
  },

  /* ----------------------------------------------------------- SIGNATURE
     توقيع صاحب الموقع. غيّر enabled لـ false في نسخة العميل، وكل حاجة بتختفي.
     OWNER SIGNATURE — set enabled:false for a client version and both the
     corner watermark and the hero name animation disappear. One switch. */
  signature: {
    enabled: true,
    name: "Abdallah Ahmed Farid",     // full name, hero + corner mark
    shortName: "Abdallah Farid",      // header + product-image marks
    phone: "01029693315",             // shown in the repeating background mark
    heroIntro: true,                  // animated entrance
    heroStatic: true,                 // stays large after the intro (true = never shrinks)
    watermark: true,                  // fixed low-opacity corner mark
    productMarks: true,               // small mark on every product image
    navName: true,                    // name in the header
    sectionWatermark: true,           // repeating name+number behind sections
    sectionOpacity: 0.078,            // lower this if a section looks cheap
    opacity: 0.16
  },


  /* ------------------------------------------------ CONTACT & RESTAURANT
     غيّر الأرقام والعنوان هنا. Placeholders — replace with the real details. */
  contact: {
    phone: "01029693315",                 // رقم التليفون المعروض على الموقع
    whatsapp: "201029693315",              // رقم واتساب بالأرقام الدولية بدون + (للاستلام والطلبات)
    address_ar: "Abdallah Farid",        // اسم صاحب المكان بدل عنوان الشارع — عدّله من هنا
    address_en: "Abdallah Farid",        // owner name shown instead of a street address — edit here
    mapEmbed: "",                          // رابط Google Maps embed — سيبه فاضي لحد ما تحدد العنوان الحقيقي
    mapLink: "",                           // رابط خرائط جوجل العادي
    hours_ar: ["كل يوم: 11 الصبح — 2 بعد نص الليل", "الجمعة: 1 الضهر — 3 الفجر"],
    hours_en: ["Daily: 11:00 AM — 2:00 AM", "Friday: 1:00 PM — 3:00 AM"],
    /* مواعيد العمل بالساعة — هي اللي بتشغّل علامة "مفتوح دلوقتي"
       كل يوم: [وقت الفتح, وقت القفل]. لو القفل أصغر من الفتح يبقى اليوم بيكمل بعد نص الليل.
       عدّل الأرقام هنا وعلامة مفتوح/مقفول بتتظبط لوحدها. */
    hours: {
      timezone: "Africa/Cairo",
      week: {
        sun: ["11:00", "02:00"],
        mon: ["11:00", "02:00"],
        tue: ["11:00", "02:00"],
        wed: ["11:00", "02:00"],
        thu: ["11:00", "02:00"],
        fri: ["13:00", "03:00"],
        sat: ["11:00", "02:00"]
      }
    },
    social: {
      instagram: "https://instagram.com/",
      facebook: "https://facebook.com/",
      tiktok: "https://tiktok.com/"
    }
  },

  /* ------------------------------------------------------- DELIVERY ZONES
     المناطق ومصاريف التوصيل ووقت الوصول. العميل بيختار منطقته في السلة،
     والمصاريف ووقت الوصول بيتغيروا على حسب اختياره.
     لو الجدول مقفول أو فاضي، الموقع بيرجع لمصاريف التوصيل الثابتة اللي تحت.
     عدّل الأسماء والمصاريف والوقت من لوحة التحكم أو من هنا. */
  zones: {
    enabled: true,
    rows: [
      { id: "manakh",  name_ar: "المناخ",   name_en: "El Manakh",  fee: 15, eta_ar: "25-35 دقيقة", eta_en: "25-35 min" },
      { id: "sharq",   name_ar: "الشرق",    name_en: "El Sharq",   fee: 15, eta_ar: "30-40 دقيقة", eta_en: "30-40 min" },
      { id: "gharb",   name_ar: "الغرب",    name_en: "El Gharb",   fee: 20, eta_ar: "35-45 دقيقة", eta_en: "35-45 min" },
      { id: "zohour",  name_ar: "الزهور",   name_en: "El Zohour",  fee: 20, eta_ar: "35-45 دقيقة", eta_en: "35-45 min" },
      { id: "arab",    name_ar: "العرب",    name_en: "El Arab",    fee: 25, eta_ar: "45-55 دقيقة", eta_en: "45-55 min" },
      { id: "portfouad", name_ar: "بورفؤاد", name_en: "Port Fouad", fee: 35, eta_ar: "60-75 دقيقة", eta_en: "60-75 min" }
    ]
  },

  /* --------------------------------------------------- PARTY CALCULATOR
     حاسبة العزومات: كام سندوتش وكام طبق لكل عدد أفراد، والتقدير بيتحسب
     على سعر الصنفين اللي تحت. عدّل الأرقام من لوحة التحكم. */
  party: {
    enabled: true,
    sandwichesPerPerson: 2,      // سندوتش لكل فرد
    peoplePerPlatter: 4,         // طبق مشويات كل كام فرد
    sandwichId: "shawarma-chicken",  // الصنف اللي بيتحسب عليه السندوتش
    platterId: "mixed-grill",        // الصنف اللي بيتحسب عليه الطبق
    note_ar: "الحساب تقديري للعزومات، وممكن نظبطه معاك على واتساب قبل ما الأوردر يطلع. التوصيل بيتحسب لوحده.",
    note_en: "This is an estimate for group orders, we can adjust it with you on WhatsApp before the order goes out. Delivery is charged separately."
  },

  /* ------------------------------------------------------ CART UPSELL
     اقتراح صنف أو اتنين جوه السلة. بيختار أرخص صنف من كل قسم من الأقسام
     اللي تحت ومش موجود في السلة. سيب الأقسام فاضية لو مش عايزه. */
  upsell: {
    enabled: true,
    categories: ["appetizers", "drinks"],
    max: 2
  },

  /* -------------------------------------------------------- REFERRAL CODE
     كود دعوة: العميل بياخد كود، وصاحبه بيدخله في الطلب وياخد خصم.
     الخصم بيتحقق على جهاز العميل وبيتبعت مع الأوردر على واتساب —
     مفيش سيرفر بيتأكد إن الكود بتاع عميل حقيقي. */
  referral: {
    enabled: true,
    friendPercent: 10,
    note_ar: "ابعت كودك لصاحبك، وهو ياخد خصم على أول أوردر. الكود بيظهر في رسالة الواتساب للمطعم.",
    note_en: "Send your code to a friend and they get a discount on their first order. The code shows up in the WhatsApp message to the restaurant."
  },

  /* ------------------------------------------------------------------ FAQ
     الأسئلة الشائعة. {zones} بتتحول لقائمة المناطق، و{min} لأقل قيمة أوردر،
     و{phone} لرقم المطعم. عدّلها من لوحة التحكم. */
  faq: {
    items: [
      { q_ar: "التوصيل بياخد قد إيه؟",
        q_en: "How long does delivery take?",
        a_ar: "الوقت بيختلف حسب المنطقة: من 25 لـ 35 دقيقة في المناخ والشرق، ولحد 60-75 دقيقة في بورفؤاد. أول ما تختار منطقتك في السلة بيظهرلك الوقت المتوقع مع مصاريف التوصيل.",
        a_en: "It depends on the area: 25-35 minutes in El Manakh and El Sharq, up to 60-75 minutes in Port Fouad. Pick your area in the cart and the expected time shows up next to the delivery fee." },
      { q_ar: "بتوصلوا لفين؟",
        q_en: "Which areas do you deliver to?",
        a_ar: "بنوصل لـ {zones}. لو منطقتك مش في القائمة، كلمنا على {phone} وشوف أقرب نقطة نوصلك عليها.",
        a_en: "We deliver to {zones}. If your area is not on the list, call us on {phone} and we will find the nearest drop-off point." },
      { q_ar: "الدفع كاش ولا محفظة؟",
        q_en: "Can I pay cash or by wallet?",
        a_ar: "الدفع كاش للمندوب عند الاستلام، وده المتاح على الموقع دلوقتي. لو حابب تحوّل على محفظة إلكترونية، اكتبها في ملاحظات الأوردر أو كلمنا على واتساب قبل ما الأوردر يطلع وبنأكدلك التحويل.",
        a_en: "Cash on delivery to the driver, that is what the site supports right now. If you prefer an e-wallet transfer, note it on the order or message us on WhatsApp before the order goes out and we will confirm the transfer." },
      { q_ar: "أعدّل الأوردر إزاي؟",
        q_en: "How do I change my order?",
        a_ar: "الأوردر بيتأكد على واتساب، فعدّل عليه من نفس المحادثة قبل ما يطلع. لو الأوردر خرج خلاص، كلمنا على {phone} وقولنا رقم الأوردر اللي ظهرلك بعد التأكيد.",
        a_en: "Your order is confirmed on WhatsApp, so change it in that same chat before it goes out. If it is already on its way, call us on {phone} with the order number you got after confirming." },
      { q_ar: "أقل قيمة للأوردر كام؟",
        q_en: "Is there a minimum order?",
        a_ar: "أقل قيمة للأوردر {min} غير مصاريف التوصيل، والتوصيل بيزيد حسب المنطقة.",
        a_en: "The minimum order is {min} before delivery, and delivery depends on your area." }
    ]
  },

  /* -------------------------------------------------------- ORDER SETTINGS */
  order: {
    currency_en: "EGP",
    currency_ar: "ج.م",
    deliveryFee: 25,          // مصاريف التوصيل
    freeDeliveryOver: 400,    // توصيل مجاني فوق المبلغ ده (0 = مقفول)
    minOrder: 60,             // أقل قيمة للأوردر
    taxNote_en: "Prices include VAT. Delivery is calculated at checkout.",
    taxNote_ar: "الأسعار شاملة الضريبة. التوصيل بيتحسب في صفحة الطلب.",
    // أكواد الخصم — Demo codes, edit or remove freely
    promoCodes: [
      { code: "ABDALLAH", type: "percent", value: 5, banner: true, note_en: "5% off your order", note_ar: "خصم 5% على الأوردر" },
      { code: "FLAME10", type: "percent", value: 10, note_en: "10% off your order", note_ar: "خصم 10% على الأوردر" },
      { code: "WELCOME15", type: "percent", value: 15, minSubtotal: 200, note_en: "15% off orders above 200 EGP", note_ar: "خصم 15% للأوردر فوق 200 ج.م" },
      { code: "FREEDEL", type: "delivery", value: 0, note_en: "Free delivery", note_ar: "توصيل مجاني" }
    ]
  },

  /* ------------------------------------------------- GOOGLE FORM (اختياري)
     لو حابب كل أوردر يتسجل في Google Form مربوط بـ Sheet بتاعك:
     1) اعمل الفورم بالخانات اللي تحت بالترتيب اللي تحبه.
     2) من الفورم: Send > <> (Embed) أو افتح الصفحة واعمل Inspect، وهتلاقي
        كل خانة اسمها entry.NNN — انسخ الرقم ده لكل خانة.
     3) حط رابط الفورم اللي بينتهي بـ /formResponse في formUrl،
        وكل entry.NNN في مكانه تحت.
     4) خلي enabled: true.

     ملاحظة: الرابط والـ entry IDs بيبانوا في كود الصفحة، وده طبيعي — المتصفح
     هو اللي بيبعت الفورم. لو سبته فاضي، الموقع بيشتغل عادي والأوردر بيتبعت
     واتساب وبيتحفظ على جهاز العميل بس.

     Optional Google Form mirror. Leave enabled false / empty and nothing is
     submitted anywhere. */
  orderForm: {
    enabled: true,
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfysYvaAsVp4ge0PQ4ggRn0GsvaVXK4r-TVDYheIPh954kd2w/formResponse',        // https://docs.google.com/forms/d/e/XXXX/formResponse
    fields: {
      code: 'entry.960463986',         // entry.NNN  → كود الأوردر
      name: 'entry.1969791135',         // entry.NNN  → اسم العميل
      phone: 'entry.377686913',        // entry.NNN  → الموبايل
      address: 'entry.951539104',      // entry.NNN  → العنوان
      area: 'entry.167896735',         // entry.NNN  → تفاصيل المكان / المنطقة
      items: 'entry.1780950874',        // entry.NNN  → الأصناف + الحساب (نص واحد)
      total: 'entry.695335672',        // entry.NNN  → الإجمالي
      promo: 'entry.311861583',        // entry.NNN  → كود الخصم
      notes: 'entry.1683807590'         // entry.NNN  → ملاحظات
    }
  },

  /* ------------------------------------------------------------- CATEGORIES
     img: صورة القسم.  order: ترتيب الظهور. */
  categories: [
    { id: "shawarma",  en: "Shawarma",          ar: "الشاورما",            desc_en: "Slow-roasted, hand-carved, wrapped fresh", desc_ar: "مشوية على النار ومقطعة بإيد ومتلفة طازة", img: "assets/img/shawarma-mixed.webp" },
    { id: "burgers",   en: "Burgers",           ar: "البرجر",              desc_en: "Flame-grilled patties, molten cheese",     desc_ar: "برجر مشوي على اللهب وجبنة سايحة", img: "assets/img/burger-flame-special.webp" },
    { id: "kaiser",    en: "Kaiser Sandwiches", ar: "سندوتشات الكايزر",    desc_en: "Soft kaiser rolls, loaded to the edge",    desc_ar: "عيش كايزر طري ومحشّي لحد الآخر", img: "assets/img/kaiser-mix.webp" },
    { id: "grill",     en: "Grilled Food",      ar: "المشويات",            desc_en: "Charcoal grill, real smoke, real fire",    desc_ar: "على الفحم، بدخان وطعم مشوي حقيقي", img: "assets/img/mixed-grill.webp" },
    { id: "chicken",   en: "Chicken Meals",     ar: "وجبات الفراخ",        desc_en: "Full meals with fries and a drink",        desc_ar: "وجبات كاملة مع بطاطس ومشروب", img: "assets/img/meal-crispy.webp" },
    { id: "crispy",    en: "Crispy Chicken",    ar: "الكرسبي",             desc_en: "Golden, crunchy, made to order",          desc_ar: "مقرمش من بره وطري من جوه", img: "assets/img/crispy-bucket.webp" },
    { id: "appetizers",en: "Appetizers",        ar: "المقبلات",            desc_en: "Fries, rings, sticks and dips",           desc_ar: "بطاطس وحلقات وأصابع وصوصات", img: "assets/img/cheese-fries.webp" },
    { id: "drinks",    en: "Drinks",            ar: "المشروبات",           desc_en: "Fresh juices, ice-cold sodas",            desc_ar: "عصاير فريش ومشروبات ساقعة", img: "assets/img/lemon-mint.webp" },
    { id: "desserts",  en: "Desserts",          ar: "الحلويات",            desc_en: "Chocolate, Lotus, waffles and more",      desc_ar: "شوكولاتة ولوتس ووافل وأكتر", img: "assets/img/molten-cake.webp" }
  ],

  /* ------------------------------------------------------------------ EXTRAS
     الإضافات المتاحة في نافذة الصنف. price: السعر المضاف. */
  extras: [
    { id: "cheese",  en: "Extra cheese",  ar: "جبنة زيادة",   price: 15 },
    { id: "sauce",   en: "Extra sauce",   ar: "صوص زيادة",    price: 8  },
    { id: "meat",    en: "Extra meat",    ar: "لحمة زيادة",   price: 40 },
    { id: "chicken", en: "Extra chicken", ar: "فراخ زيادة",   price: 30 },
    { id: "fries",   en: "Extra fries",   ar: "بطاطس زيادة",  price: 20 },
    { id: "jalapeno",en: "Jalapeños",     ar: "هالبينو",      price: 10 },
    { id: "bread",   en: "Extra bread",   ar: "عيش زيادة",    price: 10 }
  ],

  /* ----------------------------------------------------------------- PRODUCTS
     كل صنف: id (ثابت ومستخدم في السلة), cat (القسم), en/ar (الاسم),
     desc_en/desc_ar (الوصف), price (السعر), oldPrice (السعر قبل الخصم - اختياري),
     badge (bestseller | new | offer - اختياري), img (الصورة), spicy (اختياري) */
  products: [
    /* A. Shawarma */
    { id: "shawarma-chicken", popular: true, cat: "shawarma", price: 75,  badge: "bestseller", img: "assets/img/shawarma-chicken.webp",
      en: "Chicken Shawarma Sandwich", ar: "شاورما فراخ عادي",
      desc_en: "Marinated chicken carved off the spit, garlic sauce, pickles and fresh lettuce in warm bread.",
      desc_ar: "فراخ متبلة مقطعة من السيخ، ثومية ومخلل وخس طازة في عيش سخن." },
    { id: "shawarma-super", cat: "shawarma", price: 95, oldPrice: 115, badge: "offer", img: "assets/img/shawarma-super.webp",
      en: "Super Chicken Shawarma", ar: "شاورما فراخ سوبر",
      desc_en: "Double the chicken, extra garlic sauce and a handful of fries inside the wrap.",
      desc_ar: "ضعف الفراخ، ثومية زيادة وشوية بطاطس جوه الشاورما." },
    { id: "shawarma-syrian", cat: "shawarma", price: 110, img: "assets/img/shawarma-syrian.webp",
      en: "Syrian Shawarma", ar: "شاورما سوري",
      desc_en: "Thin Syrian bread, finely shredded chicken, tahini and parsley.",
      desc_ar: "عيش سوري رفيع وفراخ مقطعة ناعم مع طحينة وبقدونس." },
    { id: "shawarma-beef", cat: "shawarma", price: 105, badge: "bestseller", img: "assets/img/shawarma-beef.webp",
      en: "Beef Shawarma", ar: "شاورما لحمة",
      desc_en: "Roasted beef shawarma with tahini, onion and pickles.",
      desc_ar: "شاورما لحمة مشوية مع طحينة وبصل ومخلل." },
    { id: "shawarma-mixed", cat: "shawarma", price: 125, img: "assets/img/shawarma-mixed.webp",
      en: "Mixed Shawarma", ar: "شاورما ميكس",
      desc_en: "Beef and chicken together with garlic sauce and pickles.",
      desc_ar: "لحمة وفراخ مع بعض مع ثومية ومخلل." },
    { id: "shawarma-box", cat: "shawarma", price: 145, badge: "new", img: "assets/img/shawarma-box.webp",
      en: "Shawarma Box", ar: "بوكس شاورما",
      desc_en: "A box of mixed shawarma with fries, pickles and two sauces.",
      desc_ar: "بوكس شاورما ميكس مع بطاطس ومخلل وصوصين." },
    { id: "shawarma-family", cat: "shawarma", price: 320, oldPrice: 360, badge: "offer", img: "assets/img/shawarma-family.webp",
      en: "Family Shawarma Platter", ar: "طبق شاورما عائلي",
      desc_en: "A big platter of mixed shawarma, bread, fries and dips for the whole table.",
      desc_ar: "طبق كبير شاورما ميكس مع عيش وبطاطس وصوصات يكفي الترابيزة." },

    /* B. Burgers */
    { id: "burger-classic", popular: true, cat: "burgers", price: 110, badge: "bestseller", img: "assets/img/burger-classic.webp",
      en: "Classic Beef Burger", ar: "كلاسيك برجر",
      desc_en: "Flame-grilled beef patty, cheddar, lettuce, tomato and house sauce.",
      desc_ar: "قطعة لحمة مشوية على اللهب مع شيدر وخس وطماطم وصوص البيت." },
    { id: "burger-double-cheese", cat: "burgers", price: 155, img: "assets/img/burger-double-cheese.webp",
      en: "Double Cheese Burger", ar: "دبل تشيز برجر",
      desc_en: "Two beef patties, double cheddar and pickles in a toasted bun.",
      desc_ar: "قطعتين لحمة وجبنة شيدر مضاعفة ومخلل في عيش محمص." },
    { id: "burger-bbq", cat: "burgers", price: 145, img: "assets/img/burger-bbq.webp",
      en: "BBQ Burger", ar: "باربكيو برجر",
      desc_en: "Smoky BBQ sauce, crispy onion rings and smoked cheddar.",
      desc_ar: "صوص باربكيو مدخن مع حلقات بصل مقرمشة وشيدر مدخن." },
    { id: "burger-crispy-chicken", cat: "burgers", price: 105, img: "assets/img/burger-crispy-chicken.webp",
      en: "Crispy Chicken Burger", ar: "كرسبي تشيكن برجر",
      desc_en: "Crunchy chicken fillet, coleslaw and spicy mayo.",
      desc_ar: "فيليه فراخ مقرمش مع كول سلو ومايونيز حار." },
    { id: "burger-flame-special", spicy: true, cat: "burgers", price: 175, oldPrice: 205, badge: "offer", img: "assets/img/burger-flame-special.webp",
      en: "Flame House Special Burger", ar: "برجر فليم هاوس",
      desc_en: "Double patty, bacon, jalapeños and our secret fire sauce.",
      desc_ar: "دبل لحمة مع بيكون وهالبينو وصوص النار السري بتاعنا." },

    /* C. Kaiser */
    { id: "kaiser-chicken", cat: "kaiser", price: 85, img: "assets/img/kaiser-chicken.webp",
      en: "Chicken Kaiser", ar: "كايزر فراخ",
      desc_en: "Grilled chicken strips, lettuce, tomato and garlic sauce.",
      desc_ar: "شرايح فراخ مشوية مع خس وطماطم وثومية." },
    { id: "kaiser-crispy", cat: "kaiser", price: 95, badge: "bestseller", img: "assets/img/kaiser-crispy.webp",
      en: "Crispy Kaiser", ar: "كايزر كرسبي",
      desc_en: "Crispy chicken fillet, pickles and spicy mayo.",
      desc_ar: "فيليه فراخ كرسبي مع مخلل ومايونيز حار." },
    { id: "kaiser-beef", cat: "kaiser", price: 115, img: "assets/img/kaiser-beef.webp",
      en: "Beef Kaiser", ar: "كايزر لحمة",
      desc_en: "Sliced grilled beef, onion, cheese and tahini.",
      desc_ar: "شرايح لحمة مشوية مع بصل وجبنة وطحينة." },
    { id: "kaiser-mix", cat: "kaiser", price: 130, badge: "new", img: "assets/img/kaiser-mix.webp",
      en: "Mix Kaiser", ar: "كايزر ميكس",
      desc_en: "Chicken and beef together with cheese and sauce.",
      desc_ar: "فراخ ولحمة مع بعض مع جبنة وصوص." },
    { id: "kaiser-cheese", cat: "kaiser", price: 125, img: "assets/img/kaiser-cheese.webp",
      en: "Special Cheese Kaiser", ar: "كايزر تشيز",
      desc_en: "Three cheeses melted with grilled chicken and herbs.",
      desc_ar: "3 أنواع جبنة سايحة مع فراخ مشوية وأعشاب." },

    /* D. Grilled food */
    { id: "grill-quarter", cat: "grill", price: 145, img: "assets/img/grill-quarter.webp",
      en: "Grilled Chicken Quarter", ar: "ربع فرخة مشوية",
      desc_en: "Quarter chicken charred over charcoal with grilled onion.",
      desc_ar: "ربع فرخة مشوية على الفحم مع بصل مشوي." },
    { id: "grill-half", cat: "grill", price: 260, badge: "bestseller", img: "assets/img/grill-half.webp",
      en: "Grilled Chicken Half", ar: "نصف فرخة مشوية",
      desc_en: "Half chicken, charcoal grill, golden skin, served with bread.",
      desc_ar: "نصف فرخة على الفحم بجلد دهبي ومقدم مع عيش." },
    { id: "grill-whole", cat: "grill", price: 480, img: "assets/img/grill-whole.webp",
      en: "Grilled Chicken Whole", ar: "فرخة كاملة مشوية",
      desc_en: "A whole charcoal-grilled chicken with grilled vegetables.",
      desc_ar: "فرخة كاملة على الفحم مع خضار مشوي." },
    { id: "kofta-plate", cat: "grill", price: 190, img: "assets/img/kofta-plate.webp",
      en: "Kofta Plate", ar: "طبق كفتة",
      desc_en: "Charcoal kofta skewers with parsley, tomato and bread.",
      desc_ar: "أسياخ كفتة على الفحم بالبقدونس مع طماطم وعيش." },
    { id: "kebab-plate", cat: "grill", price: 240, img: "assets/img/kebab-plate.webp",
      en: "Kebab Plate", ar: "طبق كباب",
      desc_en: "Beef kebab skewers, charred edges, grilled tomato.",
      desc_ar: "أسياخ كباب لحمة مفحمة من الأطراف مع طماطم مشوية." },
    { id: "mixed-grill", popular: true, cat: "grill", price: 280, oldPrice: 320, badge: "offer", img: "assets/img/mixed-grill.webp",
      en: "Mixed Grill", ar: "مشويات مشكلة",
      desc_en: "Kofta, kebab, grilled chicken and lamb chops on one platter.",
      desc_ar: "كفتة وكباب وفراخ مشوية وريش في طبق واحد." },
    { id: "grilled-wings", spicy: true, cat: "grill", price: 150, badge: "new", img: "assets/img/grilled-wings.webp",
      en: "Grilled Wings", ar: "أجنحة مشوية",
      desc_en: "Charcoal wings with a glazed char and sesame.",
      desc_ar: "أجنحة على الفحم بجلازيه وسمسم." },

    /* E. Chicken meals */
    { id: "meal-strips", cat: "chicken", price: 145, img: "assets/img/meal-strips.webp",
      en: "Chicken Strips Meal", ar: "وجبة تشيكن ستريبس",
      desc_en: "Five crispy strips, fries, a dip and a soft drink.",
      desc_ar: "5 قطع ستريبس مقرمشة مع بطاطس وصوص ومشروب." },
    { id: "meal-crispy", cat: "chicken", price: 155, badge: "bestseller", img: "assets/img/meal-crispy.webp",
      en: "Crispy Chicken Meal", ar: "وجبة كرسبي",
      desc_en: "Two crispy pieces, fries, coleslaw and a dip.",
      desc_ar: "قطعتين كرسبي مع بطاطس وكول سلو وصوص." },
    { id: "meal-fillet", cat: "chicken", price: 160, img: "assets/img/meal-fillet.webp",
      en: "Chicken Fillet Meal", ar: "وجبة فيليه",
      desc_en: "Grilled fillet, herbed rice, grilled vegetables and sauce.",
      desc_ar: "فيليه مشوي مع رز بالأعشاب وخضار مشوي وصوص." },
    { id: "meal-spicy", spicy: true, cat: "chicken", price: 165, img: "assets/img/meal-spicy.webp",
      en: "Spicy Chicken Meal", ar: "وجبة سبايسي",
      desc_en: "Fiery crunchy chicken, fries, spicy dip and pickles.",
      desc_ar: "فراخ حارة مقرمشة مع بطاطس وصوص حار ومخلل." },
    { id: "family-chicken-box", cat: "chicken", price: 390, oldPrice: 440, badge: "offer", img: "assets/img/family-chicken-box.webp",
      en: "Family Chicken Box", ar: "بوكس عائلي",
      desc_en: "Eight pieces, a big fries and three dips for the family.",
      desc_ar: "8 قطع مع بطاطس كبيرة و3 صوصات للعيلة." },

    /* F. Crispy chicken */
    { id: "crispy-4pc", cat: "crispy", price: 120, img: "assets/img/crispy-4pc.webp",
      en: "4 Pieces Crispy Chicken", ar: "4 قطع كرسبي",
      desc_en: "Four golden pieces, crunchy outside, juicy inside.",
      desc_ar: "أربع قطع دهبية مقرمشة من بره وطرية من جوه." },
    { id: "crispy-8pc", cat: "crispy", price: 220, badge: "bestseller", img: "assets/img/crispy-8pc.webp",
      en: "8 Pieces Crispy Chicken", ar: "8 قطع كرسبي",
      desc_en: "Eight pieces with two dips — built for sharing.",
      desc_ar: "8 قطع مع صوصين — تكفي للمشاركة." },
    { id: "crispy-bucket", popular: true, cat: "crispy", price: 350, oldPrice: 400, badge: "offer", img: "assets/img/crispy-bucket.webp",
      en: "Crispy Bucket", ar: "دلو كرسبي",
      desc_en: "A full bucket of crispy chicken for the whole table.",
      desc_ar: "دلو كامل كرسبي يكفي الترابيزة كلها." },
    { id: "crispy-strips-box", cat: "crispy", price: 130, badge: "new", img: "assets/img/crispy-strips-box.webp",
      en: "Crispy Strips Box", ar: "بوكس كرسبي ستربس",
      desc_en: "Five tenders, a dip and a lemon wedge.",
      desc_ar: "5 قطع تندر مع صوص وشريحة ليمون." },

    /* G. Appetizers */
    { id: "fries", cat: "appetizers", price: 35, badge: "bestseller", img: "assets/img/fries.webp",
      en: "French Fries", ar: "بطاطس",
      desc_en: "Golden fries with sea salt, fried to order.",
      desc_ar: "بطاطس دهبية بملح البحر، بتتقلي في الطلب." },
    { id: "cheese-fries", cat: "appetizers", price: 65, img: "assets/img/cheese-fries.webp",
      en: "Cheese Fries", ar: "بطاطس بالجبنة",
      desc_en: "Fries drowned in molten cheddar with bacon bits.",
      desc_ar: "بطاطس غرقانة في شيدر سايح مع قطع بيكون." },
    { id: "mozzarella-sticks", cat: "appetizers", price: 85, img: "assets/img/mozzarella-sticks.webp",
      en: "Mozzarella Sticks", ar: "أصابع موزاريلا",
      desc_en: "Six golden sticks with a proper cheese pull.",
      desc_ar: "6 أصابع دهبية بجبنة بتسيح من جوه." },
    { id: "onion-rings", cat: "appetizers", price: 60, img: "assets/img/onion-rings.webp",
      en: "Onion Rings", ar: "حلقات بصل",
      desc_en: "Crunchy battered rings with a dip.",
      desc_ar: "حلقات بصل مقرمشة مع صوص." },
    { id: "coleslaw", cat: "appetizers", price: 35, img: "assets/img/coleslaw.webp",
      en: "Coleslaw", ar: "كول سلو",
      desc_en: "Fresh cabbage and carrot in a creamy dressing.",
      desc_ar: "كرنب وجزر طازة في صوص كريمي." },
    { id: "garlic-sauce", cat: "appetizers", price: 20, img: "assets/img/garlic-sauce.webp",
      en: "Garlic Sauce", ar: "ثومية",
      desc_en: "Our thick house toum, made fresh daily.",
      desc_ar: "الثومية التقيلة بتاعتنا، بتتعمل طازة كل يوم." },

    /* H. Drinks */
    { id: "pepsi", cat: "drinks", price: 25, img: "assets/img/pepsi.webp",
      en: "Pepsi", ar: "بيبسي",
      desc_en: "Ice-cold cola, 330ml.", desc_ar: "كولا ساقعة 330 مل." },
    { id: "7up", cat: "drinks", price: 25, img: "assets/img/7up.webp",
      en: "7UP", ar: "سفن أب",
      desc_en: "Lemon-lime soda, ice-cold, 330ml.", desc_ar: "سفن أب ساقعة 330 مل." },
    { id: "orange-juice", cat: "drinks", price: 45, badge: "new", img: "assets/img/orange-juice.webp",
      en: "Fresh Orange Juice", ar: "عصير برتقال",
      desc_en: "Squeezed to order, no sugar added.", desc_ar: "معصور في الطلب من غير سكر." },
    { id: "mango-juice", cat: "drinks", price: 50, img: "assets/img/mango-juice.webp",
      en: "Mango Juice", ar: "عصير مانجو",
      desc_en: "Thick fresh mango, served cold.", desc_ar: "مانجو فريش تقيل ومقدم ساقع." },
    { id: "lemon-mint", cat: "drinks", price: 45, img: "assets/img/lemon-mint.webp",
      en: "Lemon Mint", ar: "ليمون بالنعناع",
      desc_en: "Fresh lemon blended with mint and ice.", desc_ar: "ليمون طازة مضروب مع نعناع وتلج." },
    { id: "water", cat: "drinks", price: 15, img: "assets/img/water.webp",
      en: "Water", ar: "مياه",
      desc_en: "Chilled 600ml bottle.", desc_ar: "إزازة مياه ساقعة 600 مل." },

    /* I. Desserts */
    { id: "brownie", cat: "desserts", price: 65, img: "assets/img/brownie.webp",
      en: "Chocolate Brownie", ar: "براونيز",
      desc_en: "Warm brownie with a molten chocolate centre.",
      desc_ar: "براونيز سخن وجواه شوكولاتة سايحة." },
    { id: "lotus-cheesecake", cat: "desserts", price: 85, badge: "bestseller", img: "assets/img/lotus-cheesecake.webp",
      en: "Lotus Cheesecake", ar: "تشيز كيك لوتس",
      desc_en: "Creamy cheesecake with caramelised Lotus crumb.",
      desc_ar: "تشيز كيك كريمي مع لوتس مكرمل فوقه." },
    { id: "chocolate-waffle", cat: "desserts", price: 95, img: "assets/img/chocolate-waffle.webp",
      en: "Chocolate Waffle", ar: "وافل شوكولاتة",
      desc_en: "Belgian waffle under a river of melted chocolate.",
      desc_ar: "وافل بلجيكي وشوكولاتة سايحة فوقه." },
    { id: "molten-cake", cat: "desserts", price: 90, badge: "new", img: "assets/img/molten-cake.webp",
      en: "Molten Cake", ar: "مولتن كيك",
      desc_en: "Chocolate cake that pours when you cut it.",
      desc_ar: "كيك شوكولاتة بيسيح أول ما تقطعه." }
  ],

  /* ---------------------------------------------------------------- MEGA DEALS */
  deals: [
    { id: "deal-couple", price: 299, oldPrice: 360, img: "assets/img/deal-couple.webp", badge_en: "SAVE 61", badge_ar: "وفّر 61",
      en: "Couple Combo", ar: "كومبو الاتنين",
      desc_en: "2 burgers + large fries + 2 drinks", desc_ar: "2 برجر + بطاطس كبيرة + مشروبين" },
    { id: "deal-shawarma", price: 279, oldPrice: 330, img: "assets/img/deal-shawarma.webp", badge_en: "SAVE 51", badge_ar: "وفّر 51",
      en: "Shawarma Box", ar: "بوكس الشاورما",
      desc_en: "3 shawarma sandwiches + fries + 2 drinks", desc_ar: "3 سندوتشات شاورما + بطاطس + مشروبين" },
    { id: "deal-family", price: 599, oldPrice: 720, img: "assets/img/deal-family.webp", badge_en: "SAVE 121", badge_ar: "وفّر 121",
      en: "Family Feast", ar: "لمة العيلة",
      desc_en: "Half grilled chicken + mixed grill + rice + salad + drinks", desc_ar: "نص فرخة مشوية + مشويات مشكلة + رز + سلطة + مشروبات" },
    { id: "deal-crispy", price: 199, oldPrice: 240, img: "assets/img/deal-crispy.webp", badge_en: "SAVE 41", badge_ar: "وفّر 41",
      en: "Crispy Box", ar: "بوكس الكرسبي",
      desc_en: "4 crispy pieces + fries + sauce", desc_ar: "4 قطع كرسبي + بطاطس + صوص" },

    /* عرض النهاردة — featured:true يخليه يظهر في البوكس الكبير فوق المنيو بدل كروت العروض.
       TODAY'S OFFER — featured:true puts it in the big band above the menu instead of the deals grid. */
    { id: "deal-today", price: 120, oldPrice: 150, featured: true, enabled: true, endsAt: "2026-12-12T23:59", img: "assets/img/shawarma-box.webp", badge_en: "TODAY ONLY", badge_ar: "النهاردة بس",
      en: "Shawarma Combo", ar: "كومبو الشاورما",
      desc_en: "Chicken shawarma + fries + Pepsi", desc_ar: "شاورما فراخ + بطاطس + بيبسي" }
  ],

  /* ------------------------------------------------------------------ STATS
     بيانات تجريبية قابلة للتعديل — sample, editable content, not verified claims */
  stats: [
    { value: 45,  suffix: "+", en: "Menu Items",              ar: "صنف في المنيو" },
    { value: 100, suffix: "%", en: "Fresh Ingredients",       ar: "مكونات طازة" },
    { value: 100, suffix: "%", en: "Prepared Every Day",      ar: "بنحضّرها كل يوم" },
    { value: 0,   suffix: "",  en: "Customer Satisfaction",   ar: "رضا العملاء", display_en: "First", display_ar: "أول" }
  ],

  /* ---------------------------------------------------------------- REVIEWS
     تقييمات تجريبية (Sample reviews) — replace with real ones later */
  reviews: [
    { name_en: "Mostafa A.", name_ar: "مصطفى ع.", rating: 5, initials: "MA",
      order_en: "Mixed grill", order_ar: "مشويات مشكلة",
      en: "The mixed grill is like nothing else I have tried. The kofta is soft and you can smell the charcoal from the first bite. We order almost every Thursday now.",
      ar: "المشويات المشكلة مش زي أي حاجة جربتها. الكفتة طرية وريحة الفحم بتبان من أول لقمة. بقينا بنطلب منهم كل خميس تقريباً." },
    { name_en: "Sara M.", name_ar: "سارة م.", rating: 5, initials: "SM",
      order_en: "Crispy bucket", order_ar: "دلو كرسبي",
      en: "Ordered the crispy bucket for a family lunch on Friday. It arrived in half an hour and the chicken was still hot and crunchy. Clean packaging too, nothing leaked.",
      ar: "طلبت دلو الكرسبي لغدا العيلة يوم الجمعة. وصل في نص ساعة والفراخ لسه سخنة ومقرمشة. والتغليف نضيف ومفيش حاجة سيحت." },
    { name_en: "Ahmed Sh.", name_ar: "أحمد ش.", rating: 5, initials: "AS",
      order_en: "Super chicken shawarma", order_ar: "شاورما فراخ سوبر",
      en: "I order shawarma every week and this is my regular now. The garlic sauce is thick and the bread is soft, not dry like most places.",
      ar: "أنا بطلب شاورما كل أسبوع، وفليم هاوس بقت اختياري الثابت. الثومية تقيلة والعيش طري مش ناشف زي معظم الأماكن." },
    { name_en: "Dina A.", name_ar: "دينا ع.", rating: 4, initials: "DA",
      order_en: "Lotus cheesecake", order_ar: "تشيز كيك لوتس",
      en: "The Lotus cheesecake is the best thing I have had from a restaurant. One order came late and they called to apologise and took the delivery off the bill.",
      ar: "التشيز كيك اللوتس أحلى حاجة جربتها من مطعم. مرة الأوردر اتأخر فكلموني اعتذروا وشالوا التوصيل من الحساب." }
  ],

  /* ---------------------------------------------------------------- GALLERY */
  gallery: [
    { img: "assets/img/g-prep.webp",            size: "tall", en: "Shawarma carved to order", ar: "الشاورما بتتقطع في الطلب" },
    { img: "assets/img/shawarma-mixed.webp",    en: "Mixed shawarma",          ar: "شاورما ميكس" },
    { img: "assets/img/mixed-grill.webp",       en: "Mixed grill",             ar: "مشويات مشكلة" },
    { img: "assets/img/burger-flame-special.webp", en: "Flame House burger",  ar: "برجر فليم هاوس" },
    { img: "assets/img/crispy-bucket.webp",     en: "Crispy bucket",           ar: "دلو كرسبي" },
    { img: "assets/img/g-interior.webp",        size: "wide", en: "Inside the restaurant", ar: "جوه المطعم" },
    { img: "assets/img/lotus-cheesecake.webp",  en: "Lotus cheesecake",        ar: "تشيز كيك لوتس" },
    { img: "assets/img/lemon-mint.webp",        en: "Lemon mint",              ar: "ليمون بالنعناع" }
  ],

  /* ------------------------------------------------------------------ SEO
     بيانات بتقراها جوجل (schema.org): المدينة والدولة ونوع الأكل ومدى الأسعار.
     عدّل المدينة لو العنوان اتحدد. */
  seo: {
    url: "https://flame-house.surge.sh/",
    city_ar: "القاهرة", city_en: "Cairo",
    region_ar: "القاهرة", region_en: "Cairo",
    country: "EG",
    priceRange: "50–500 EGP",
    cuisine_en: "Shawarma, Burgers, Grilled Food, Middle Eastern",
    cuisine_ar: "شاورما، برجر، مشويات"
  },

  /* --------------------------------------------------------- RESERVATIONS
     حجز طاولة. الطلب بيوصل على واتساب دايمًا.
     لو عايز كمان يتسجل في Google Form: زوّد الخانات اللي تحت في الفورم بتاعك،
     انسخ entry.NNN لكل خانة، وحطها هنا وخلي enabled: true. */
  reserve: {
    enabled: true,
    maxParty: 12,
    /* مواعيد الحجز: العميل بيختار الوقت اللي هو عايزه بالدقيقة، مش نص ساعة.
       الأربع قيم دي هي حدود المواعيد بس — أي وقت جوه الحدود مقبول. */
    openFrom: "11:00",        // أول ميعاد للحجز (11 الصبح)
    openTo: "02:00",          // آخر ميعاد (2 بعد نص الليل)
    fridayFrom: "13:00",      // الجمعة بتفتح متأخر
    fridayTo: "03:00",
    note_ar: "بنأكد الحجز على واتساب في خلال دقايق. لو الترابيزة مش متاحة هنقترحلك أقرب وقت.",
    note_en: "We confirm on WhatsApp within minutes. If the table is taken we will suggest the nearest time.",
    form: {
      enabled: true,
      formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdA466qDDFBkyC6kHIkZA5q8fc6_KF-2oRATGery_2FMjLr5g/formResponse',
      /* خانات فورم الحجز بتاعه — الأسئلة الستة اللي في الفورم.
         seating سايبه فاضي لأن مفيش سؤال عنها في الفورم. */
      /* الأرقام دي هي أرقام الخانات (input ids) مش أرقام الأسئلة — الفورم بيبعت
         بـ entry.<input id>، والاتنين مختلفين في فورم جوجل. */
      fields: {
        name: 'entry.657875801',        // الاسم
        phone: 'entry.521867567',       // رقم الموبايل
        date: 'entry.1059982531',       // التاريخ (سؤال تاريخ)
        time: 'entry.1312840823',       // الوقت (سؤال وقت)
        guests: 'entry.751433400',      // عدد الأشخاص (اختيار من متعدد)
        seating: '',                    // مفيش سؤال عن مكان القعدة في الفورم
        notes: 'entry.167538521'        // ملاحظات
      },
      guestChoices: ['1', '2', '3', '4', '5'],   // الاختيارات اللي في الفورم
      guestOther: true                            // فوق 5 بيروح على «أخرى»
    }
  },

  /* ------------------------------------------------------------ LOYALTY
     كارت الولاء: ختم لكل أوردر، وكل 5 أوردرات بتفتح خصم على الأوردر اللي بعده.
     محفوظ على جهاز العميل. عدّل العدد والخصم من هنا أو من لوحة التحكم. */
  loyalty: {
    enabled: true,
    ordersPerReward: 5,
    rewardPercent: 10,
    note_ar: "كل 5 أوردرات بتاخد خصم 10% على الأوردر اللي بعده.",
    note_en: "Every 5 orders earns you 10% off the next one."
  },

  /* ------------------------------------------------------------- TABLES
     أوردر على الترابيزة: الرقم بييجي من كود QR في اللينك (?table=7).
     count = عدد الترابيزات اللي هيتعملها كروت. */
  tables: {
    enabled: true,
    count: 12
  }

};
