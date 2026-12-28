// إعدادات النسخة التجريبية — بيانات وهمية للعرض فقط، عدّل هذا الملف لبيانات العميل
// المقاسات/الإضافات ممكن تكون نصًا أو {label, delta} وdelta فرق سعر الاختيار عن السعر الأساسي.
// قسم plus: حد أدنى، مواعيد، فروع، مراحل حالة، وكود دخول اختياري (مقفول افتراضيًا).
window.STORE_CONFIG = {
  "shopName": "تك ستور للإلكترونيات (تجريبي)",
  "tagline": "نسخة تجريبية للعرض فقط — موبايلات وإكسسوارات وأجهزة، اطلب واتساب",
  "whatsapp": "201000000000",
  "currency": "جنيه",
  "colors": {
    "primary": "#14213d",
    "accent": "#f59e0b",
    "background": "#f4f6fb"
  },
  "freeShippingOver": 2000,
  "payment": {
    "vodafoneCash": "01xxxxxxxxx (رقم تجريبي — يُستبدل برقم المحل)",
    "instapay": "اسم مستخدم إنستاباي تجريبي — يُستبدل ببيانات المحل",
    "codLabel": "الدفع عند الاستلام بعد المعاينة",
    "codInfo": "هتدفع كاش بعد ما تعاين الجهاز عند الاستلام.",
    "note": "بيانات الدفع في النسخة التجريبية وهمية وتُستبدل ببيانات المحل عند التركيب."
  },
  "labels": {
    "item": "جهاز/منتج",
    "items": "منتجات",
    "cartEmpty": "السلة فارغة — اختار جهازك من المنتجات.",
    "remove": "حذف من السلة",
    "barSuffix": "منتج في السلة",
    "orderTitle": "طلب جديد من",
    "placeLabel": "المحافظة/الاستلام",
    "feeLabel": "الشحن",
    "qtyLabel": "الكمية",
    "singleTitle": "طلب من",
    "pickupAddress": "استلام من المحل — بدون عنوان توصيل",
    "reviewNote": "⚠️ الأسعار والإجمالي للمراجعة فقط — المحل يراجع السعر والخصم والشحن والضمان ويؤكد الإجمالي النهائي قبل تأكيد الطلب.",
    "demoNotice": "دي نسخة تجريبية للعرض: رقم واتساب المحل هنا رقم وهمي ومش هيفتح محادثة. عند تركيب القالب لمحلك بيتحط رقم واتساب محلك الحقيقي، والطلبات توصلك عليه بفاتورة كاملة.\n\nلو عايز تطلب القالب نفسه، دوس زر «اطلب قالبك الآن واتساب»."
  },
  "shipping": [
    {
      "name": "القاهرة",
      "cost": 50,
      "time": "1-2 يوم (تجريبي)",
      "etaDays": 2
    },
    {
      "name": "الجيزة",
      "cost": 60,
      "time": "1-2 يوم (تجريبي)",
      "etaDays": 2
    },
    {
      "name": "الإسكندرية",
      "cost": 80,
      "time": "2-3 أيام (تجريبي)",
      "etaDays": 3
    },
    {
      "name": "باقي المحافظات",
      "cost": 100,
      "time": "3-5 أيام (تجريبي)",
      "etaDays": 5
    },
    {
      "name": "استلام من المحل",
      "cost": 0,
      "time": "جاهز للاستلام بعد التأكيد",
      "pickup": true,
      "etaDays": 0
    },
    {
      "name": "منطقة أخرى — أكمل والمحل يأكد الرسوم والوقت",
      "cost": 0,
      "time": "الرسوم والوقت يُؤكدان واتساب",
      "etaMinutes": 0,
      "unknownZone": true
    }
  ],
  "coupons": {
    "DEMO10": {
      "type": "percent",
      "value": 10
    }
  },
  "plus": {
    "minOrder": 0,
    "prepMinutes": 0,
    "hours": {
      "open": "10:00",
      "close": "22:00",
      "note": "مواعيد تجريبية للعرض — تُضبط بمواعيد المحل الحقيقية عند التركيب (بتوقيت القاهرة)."
    },
    "branches": [
      {
        "name": "فرع القاهرة (تجريبي)",
        "area": "عنوان تجريبي — يُستبدل ببيانات المحل عند التركيب",
        "whatsapp": "201000000000",
        "feeDelta": 0,
        "etaDeltaMinutes": 0,
        "etaDeltaDays": 0,
        "hours": {
          "open": "10:00",
          "close": "22:00"
        }
      },
      {
        "name": "فرع الجيزة (تجريبي)",
        "area": "عنوان تجريبي — يُستبدل ببيانات المحل عند التركيب",
        "whatsapp": "201000000000",
        "feeDelta": 20,
        "etaDeltaMinutes": 0,
        "etaDeltaDays": 1,
        "hours": {
          "open": "11:00",
          "close": "21:00"
        }
      }
    ],
    "stages": [
      "وصل الطلب للمحل",
      "بيتجهز للشحن",
      "مع شركة الشحن",
      "تم التسليم"
    ],
    "reorderLabel": "اطلب نفس الجهاز تاني",
    "itemNotePlaceholder": "ملاحظة للمنتج ده بس: لون بديل، تركيب أو إعداد…",
    "hubNote": "بياناتك وطلباتك محفوظة على جهازك بس، والمحل بيأكد الضمان والسعر على واتساب قبل الشحن.",
    "access": {
      "enabled": false,
      "code": "DEMO-1234",
      "param": "k",
      "note": "كود تجريبي للعرض والقفل مقفول. عند التركيب يقدر صاحب المحل يفعّله ويغيّر الكود ويدوّره، وساعتها الروابط القديمة بتقف. حماية واجهة فقط وليست أمانًا حقيقيًا لأن الكود في كود الموقع."
    },
    "cutoff": {
      "deliveryMinutes": 60,
      "pickupMinutes": 30,
      "note": "حد قطع تجريبي: التوصيل/الاستلام بيقف قبل قفل الفرع بالمدة دي — تُضبط عند التركيب."
    }
  },
  "products": [
    {
      "id": 1,
      "name": "منتج تجريبي — سماعات لاسلكية",
      "category": "صوتيات",
      "price": 1299,
      "oldPrice": 1699,
      "sizes": [
        {
          "label": "عادية",
          "delta": 0
        },
        {
          "label": "بإلغاء ضوضاء",
          "delta": 500
        }
      ],
      "colors": [
        "أسود",
        "أبيض"
      ],
      "image": "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "سماعات لاسلكية بصوت نقي، عادية أو بإلغاء ضوضاء (وصف تجريبي)."
    },
    {
      "id": 2,
      "name": "منتج تجريبي — ساعة ذكية",
      "category": "أجهزة قابلة للارتداء",
      "price": 2499,
      "oldPrice": 3199,
      "sizes": [
        {
          "label": "40 مم",
          "delta": 0
        },
        {
          "label": "44 مم",
          "delta": 300
        }
      ],
      "colors": [
        "أسود",
        "فضي"
      ],
      "image": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "ساعة ذكية لمتابعة الإشعارات والنشاط، 40 أو 44 مم (وصف تجريبي)."
    },
    {
      "id": 3,
      "name": "منتج تجريبي — باور بانك 20000",
      "category": "إكسسوارات",
      "price": 799,
      "oldPrice": 999,
      "sizes": [
        "20000 مللي أمبير"
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=800&q=80",
      "description": "باور بانك 20000 مللي أمبير بشحن سريع (وصف تجريبي)."
    },
    {
      "id": 4,
      "name": "منتج تجريبي — شاحن سريع 65 وات",
      "category": "إكسسوارات",
      "price": 449,
      "oldPrice": 0,
      "sizes": [
        "65 وات"
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80",
      "description": "شاحن سريع 65 وات لأجهزة متعددة (وصف تجريبي)."
    },
    {
      "id": 5,
      "name": "منتج تجريبي — كيبورد ميكانيكي",
      "category": "كمبيوتر",
      "price": 1899,
      "oldPrice": 2299,
      "sizes": [
        "عربي/إنجليزي"
      ],
      "colors": [
        {
          "label": "RGB",
          "delta": 100
        },
        {
          "label": "إضاءة بيضاء",
          "delta": 0
        }
      ],
      "image": "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80",
      "description": "كيبورد ميكانيكي عربي/إنجليزي بإضاءة (وصف تجريبي)."
    },
    {
      "id": 6,
      "name": "منتج تجريبي — ماوس جيمنج",
      "category": "كمبيوتر",
      "price": 899,
      "oldPrice": 1199,
      "sizes": [
        {
          "label": "سلكي",
          "delta": 0
        },
        {
          "label": "لاسلكي",
          "delta": 200
        }
      ],
      "colors": [
        "أسود",
        "أبيض"
      ],
      "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "ماوس جيمنج سلكي أو لاسلكي بحساسية عالية (وصف تجريبي)."
    },
    {
      "id": 7,
      "name": "منتج تجريبي — مكبر صوت بلوتوث",
      "category": "صوتيات",
      "price": 1099,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "صغير",
          "delta": 0
        },
        {
          "label": "كبير",
          "delta": 350
        }
      ],
      "colors": [
        "أسود",
        "أزرق"
      ],
      "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
      "description": "مكبر صوت بلوتوث محمول بصوت قوي (وصف تجريبي)."
    },
    {
      "id": 8,
      "name": "منتج تجريبي — كاميرا مراقبة منزلية",
      "category": "منزل ذكي",
      "price": 1599,
      "oldPrice": 1999,
      "sizes": [
        {
          "label": "1080p",
          "delta": 0
        },
        {
          "label": "2K",
          "delta": 400
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1557862921-37829c790f19?auto=format&fit=crop&w=800&q=80",
      "description": "كاميرا مراقبة منزلية بدقة 1080p أو 2K (وصف تجريبي)."
    }
  ]
};
