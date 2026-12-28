// إعدادات النسخة التجريبية — بيانات وهمية للعرض فقط، عدّل هذا الملف لبيانات العميل
// المقاسات/الإضافات ممكن تكون نصًا أو {label, delta} وdelta فرق سعر الاختيار عن السعر الأساسي.
// قسم plus: حد أدنى، مواعيد، فروع، مراحل حالة، وكود دخول اختياري (مقفول افتراضيًا).
window.STORE_CONFIG = {
  "shopName": "بوتيك الأناقة (تجريبي)",
  "tagline": "تشكيلة تجريبية للعرض فقط — ملابس عصرية، توصيل لكل المحافظات",
  "whatsapp": "201000000000",
  "currency": "جنيه",
  "colors": {
    "primary": "#1d1d2b",
    "accent": "#e05a7a",
    "background": "#fbf7f8"
  },
  "freeShippingOver": 1200,
  "payment": {
    "vodafoneCash": "01xxxxxxxxx (رقم تجريبي — يُستبدل برقم المحل)",
    "instapay": "اسم مستخدم إنستاباي تجريبي — يُستبدل ببيانات المحل",
    "codLabel": "الدفع عند الاستلام بعد المعاينة",
    "codInfo": "هتدفع كاش بعد ما تعاين القطعة عند الاستلام.",
    "note": "بيانات الدفع في النسخة التجريبية وهمية وتُستبدل ببيانات المحل عند التركيب."
  },
  "labels": {
    "item": "قطعة",
    "items": "قطع",
    "cartEmpty": "السلة فارغة — اختار قطعتك من التشكيلة.",
    "remove": "حذف من السلة",
    "barSuffix": "قطعة في السلة",
    "orderTitle": "طلب جديد من",
    "placeLabel": "المحافظة",
    "feeLabel": "الشحن",
    "qtyLabel": "الكمية",
    "singleTitle": "طلب من",
    "pickupAddress": "استلام من المحل — بدون عنوان توصيل",
    "reviewNote": "⚠️ الأسعار والإجمالي للمراجعة فقط — المحل يراجع السعر والخصم والشحن ويؤكد الإجمالي النهائي قبل تأكيد الطلب.",
    "demoNotice": "دي نسخة تجريبية للعرض: رقم واتساب المحل هنا رقم وهمي ومش هيفتح محادثة. عند تركيب القالب لمحلك بيتحط رقم واتساب محلك الحقيقي، والطلبات توصلك عليه بفاتورة كاملة.\n\nلو عايز تطلب القالب نفسه، دوس زر «اطلب قالبك الآن واتساب»."
  },
  "shipping": [
    {
      "name": "القاهرة",
      "cost": 40,
      "time": "1-2 يوم (تجريبي)",
      "etaDays": 2
    },
    {
      "name": "الجيزة",
      "cost": 40,
      "time": "1-2 يوم (تجريبي)",
      "etaDays": 2
    },
    {
      "name": "الإسكندرية",
      "cost": 60,
      "time": "2-3 أيام (تجريبي)",
      "etaDays": 3
    },
    {
      "name": "باقي المحافظات",
      "cost": 80,
      "time": "3-5 أيام (تجريبي)",
      "etaDays": 5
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
    },
    "WELCOME50": {
      "type": "fixed",
      "value": 50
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
        "name": "فرع الإسكندرية (تجريبي)",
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
    "reorderLabel": "اطلب نفس القطعة تاني",
    "itemNotePlaceholder": "ملاحظة للقطعة دي بس: لون بديل لو خلص، تغليف هدية…",
    "hubNote": "بياناتك وطلباتك محفوظة على جهازك بس، والمحل بيأكد المقاس والسعر على واتساب قبل الشحن.",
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
      "name": "منتج تجريبي — تيشرت قطن أساسي",
      "category": "تيشرتات",
      "price": 350,
      "oldPrice": 450,
      "sizes": [
        {
          "label": "S",
          "delta": 0
        },
        {
          "label": "M",
          "delta": 0
        },
        {
          "label": "L",
          "delta": 0
        },
        {
          "label": "XL",
          "delta": 0
        },
        {
          "label": "XXL",
          "delta": 30
        }
      ],
      "colors": [
        "أبيض",
        "أسود",
        "زيتي"
      ],
      "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "تيشرت قطن أساسي خفيف ومناسب كل يوم (وصف تجريبي)."
    },
    {
      "id": 2,
      "name": "منتج تجريبي — قميص كتان",
      "category": "قمصان",
      "price": 650,
      "oldPrice": 800,
      "sizes": [
        "M",
        "L",
        "XL"
      ],
      "colors": [
        "بيج",
        "سماوي"
      ],
      "image": "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "قميص كتان صيفي بأكمام طويلة (وصف تجريبي)."
    },
    {
      "id": 3,
      "name": "منتج تجريبي — بنطلون جينز",
      "category": "بنطلونات",
      "price": 750,
      "oldPrice": 0,
      "sizes": [
        "30",
        "32",
        "34",
        "36"
      ],
      "colors": [
        "أزرق غامق",
        "أسود"
      ],
      "image": "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
      "description": "بنطلون جينز بقصة مستقيمة وخامة متينة (وصف تجريبي)."
    },
    {
      "id": 4,
      "name": "منتج تجريبي — هودي شتوي",
      "category": "شتوي",
      "price": 700,
      "oldPrice": 900,
      "sizes": [
        {
          "label": "M",
          "delta": 0
        },
        {
          "label": "L",
          "delta": 0
        },
        {
          "label": "XL",
          "delta": 0
        },
        {
          "label": "XXL",
          "delta": 40
        }
      ],
      "colors": [
        "رمادي",
        "كحلي",
        "أسود"
      ],
      "image": "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "هودي شتوي مبطن بجيب أمامي وكابيشون (وصف تجريبي)."
    },
    {
      "id": 5,
      "name": "منتج تجريبي — فستان صيفي",
      "category": "فساتين",
      "price": 850,
      "oldPrice": 1100,
      "sizes": [
        "S",
        "M",
        "L"
      ],
      "colors": [
        "وردي",
        "أخضر"
      ],
      "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
      "description": "فستان صيفي خفيف بألوان هادية (وصف تجريبي)."
    },
    {
      "id": 6,
      "name": "منتج تجريبي — جاكيت جينز",
      "category": "شتوي",
      "price": 1100,
      "oldPrice": 0,
      "sizes": [
        "M",
        "L",
        "XL"
      ],
      "colors": [
        "أزرق"
      ],
      "image": "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=800&q=80",
      "description": "جاكيت جينز كلاسيك يتلبس على كل حاجة (وصف تجريبي)."
    },
    {
      "id": 7,
      "name": "منتج تجريبي — كوتشي رياضي",
      "category": "أحذية",
      "price": 1300,
      "oldPrice": 1600,
      "sizes": [
        {
          "label": "41",
          "delta": 0
        },
        {
          "label": "42",
          "delta": 0
        },
        {
          "label": "43",
          "delta": 0
        },
        {
          "label": "44",
          "delta": 0
        },
        {
          "label": "45",
          "delta": 50
        }
      ],
      "colors": [
        "أبيض",
        "أسود"
      ],
      "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "كوتشي رياضي مريح للمشي والجري الخفيف (وصف تجريبي)."
    },
    {
      "id": 8,
      "name": "منتج تجريبي — شنطة يد",
      "category": "إكسسوارات",
      "price": 600,
      "oldPrice": 750,
      "sizes": [],
      "colors": [
        "بني",
        "أسود",
        "بيج"
      ],
      "image": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
      "description": "شنطة يد عملية بحجم مناسب لليومي (وصف تجريبي)."
    }
  ]
};
