// إعدادات النسخة التجريبية — بيانات وهمية للعرض فقط، عدّل هذا الملف لبيانات العميل
// المقاسات/الإضافات ممكن تكون نصًا أو {label, delta} وdelta فرق سعر الاختيار عن السعر الأساسي.
// قسم plus: حد أدنى، مواعيد، فروع، مراحل حالة، وكود دخول اختياري (مقفول افتراضيًا).
window.STORE_CONFIG = {
  "shopName": "ورد وهدايا (تجريبي)",
  "tagline": "نسخة تجريبية للعرض فقط — بوكيهات وبوكسات هدايا، اطلب واتساب",
  "whatsapp": "201000000000",
  "currency": "جنيه",
  "colors": {
    "primary": "#7b2d4e",
    "accent": "#e58bb1",
    "background": "#fdf3f7"
  },
  "freeShippingOver": 800,
  "payment": {
    "vodafoneCash": "01xxxxxxxxx (رقم تجريبي — يُستبدل برقم المحل)",
    "instapay": "اسم مستخدم إنستاباي تجريبي — يُستبدل ببيانات المحل",
    "codLabel": "الدفع عند الاستلام",
    "codInfo": "هتدفع كاش لما الهدية توصلك أو عند الاستلام من المحل.",
    "note": "بيانات الدفع في النسخة التجريبية وهمية وتُستبدل ببيانات المحل عند التركيب."
  },
  "labels": {
    "item": "هدية",
    "items": "هدايا",
    "cartEmpty": "السلة فارغة — اختار هديتك.",
    "remove": "حذف من السلة",
    "barSuffix": "هدية في السلة",
    "orderTitle": "طلب جديد من",
    "placeLabel": "منطقة التوصيل/الاستلام",
    "feeLabel": "التوصيل",
    "qtyLabel": "الكمية",
    "singleTitle": "طلب من",
    "pickupAddress": "استلام من المحل — بدون عنوان توصيل",
    "reviewNote": "⚠️ الأسعار والإجمالي للمراجعة فقط — المحل يراجع السعر والخصم والتوصيل ويؤكد الإجمالي وميعاد التوصيل قبل تأكيد الطلب.",
    "demoNotice": "دي نسخة تجريبية للعرض: رقم واتساب المحل هنا رقم وهمي ومش هيفتح محادثة. عند تركيب القالب لمحلك بيتحط رقم واتساب محلك الحقيقي، والطلبات توصلك عليه بفاتورة كاملة.\n\nلو عايز تطلب القالب نفسه، دوس زر «اطلب قالبك الآن واتساب»."
  },
  "shipping": [
    {
      "name": "مدينتي",
      "cost": 20,
      "time": "في نفس اليوم بعد التأكيد (تجريبي)",
      "etaMinutes": 240
    },
    {
      "name": "التجمع",
      "cost": 30,
      "time": "في نفس اليوم بعد التأكيد (تجريبي)",
      "etaMinutes": 240
    },
    {
      "name": "الرحاب والشروق",
      "cost": 35,
      "time": "في نفس اليوم بعد التأكيد (تجريبي)",
      "etaMinutes": 300
    },
    {
      "name": "استلام من المحل",
      "cost": 0,
      "time": "جاهز للاستلام بعد التأكيد",
      "pickup": true,
      "etaMinutes": 60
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
    "minOrder": 150,
    "prepMinutes": 60,
    "hours": {
      "open": "09:00",
      "close": "22:00",
      "note": "مواعيد تجريبية للعرض — تُضبط بمواعيد المحل الحقيقية عند التركيب (بتوقيت القاهرة)."
    },
    "branches": [
      {
        "name": "فرع مدينتي (تجريبي)",
        "area": "عنوان تجريبي — يُستبدل ببيانات المحل عند التركيب",
        "whatsapp": "201000000000",
        "feeDelta": 0,
        "etaDeltaMinutes": 0,
        "etaDeltaDays": 0,
        "hours": {
          "open": "09:00",
          "close": "22:00"
        }
      },
      {
        "name": "فرع التجمع (تجريبي)",
        "area": "عنوان تجريبي — يُستبدل ببيانات المحل عند التركيب",
        "whatsapp": "201000000000",
        "feeDelta": 15,
        "etaDeltaMinutes": 30,
        "etaDeltaDays": 0,
        "hours": {
          "open": "10:00",
          "close": "21:00"
        }
      }
    ],
    "stages": [
      "وصل الطلب للمحل",
      "الهدية بتتجهز",
      "خرجت مع التوصيل",
      "تم التسليم"
    ],
    "reorderLabel": "كرّر هدية آخر مرة",
    "itemNotePlaceholder": "ملاحظة للهدية دي بس: نص كارت الإهداء، ميعاد التسليم…",
    "hubNote": "بياناتك وطلباتك محفوظة على جهازك بس، والمحل بيأكد ميعاد التسليم على واتساب. عنوان المُهدى إليه اكتبه في ملاحظات الطلب.",
    "access": {
      "enabled": false,
      "code": "DEMO-1234",
      "param": "k",
      "note": "كود تجريبي للعرض والقفل مقفول. عند التركيب يقدر صاحب المحل يفعّله ويغيّر الكود ويدوّره، وساعتها الروابط القديمة بتقف. حماية واجهة فقط وليست أمانًا حقيقيًا لأن الكود في كود الموقع."
    },
    "cutoff": {
      "deliveryMinutes": 120,
      "pickupMinutes": 60,
      "note": "حد قطع تجريبي: التوصيل/الاستلام بيقف قبل قفل الفرع بالمدة دي — تُضبط عند التركيب."
    }
  },
  "products": [
    {
      "id": 1,
      "name": "منتج تجريبي — بوكيه ورد أحمر",
      "category": "بوكيهات",
      "price": 650,
      "oldPrice": 800,
      "sizes": [
        {
          "label": "12 وردة",
          "delta": 0
        },
        {
          "label": "24 وردة",
          "delta": 550
        }
      ],
      "colors": [
        {
          "label": "مع كارت إهداء",
          "delta": 40
        },
        {
          "label": "بدون كارت",
          "delta": 0
        }
      ],
      "image": "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "بوكيه ورد أحمر طازج، 12 أو 24 وردة، مع كارت إهداء أو بدون (وصف تجريبي)."
    },
    {
      "id": 2,
      "name": "منتج تجريبي — بوكيه توليب",
      "category": "بوكيهات",
      "price": 550,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "10 وردات",
          "delta": 0
        },
        {
          "label": "20 وردة",
          "delta": 450
        }
      ],
      "colors": [
        "وردي",
        "أصفر",
        "أبيض"
      ],
      "image": "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=800&q=80",
      "description": "بوكيه توليب بألوان هادية (وصف تجريبي)."
    },
    {
      "id": 3,
      "name": "منتج تجريبي — بوكس هدايا شوكولاتة",
      "category": "بوكسات هدايا",
      "price": 900,
      "oldPrice": 1100,
      "sizes": [
        {
          "label": "وسط",
          "delta": 0
        },
        {
          "label": "كبير",
          "delta": 350
        }
      ],
      "colors": [
        {
          "label": "مع ورد",
          "delta": 180
        },
        {
          "label": "بدون ورد",
          "delta": 0
        }
      ],
      "image": "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "بوكس شوكولاتة مشكلة بتغليف هدايا، مع ورد أو بدون (وصف تجريبي)."
    },
    {
      "id": 4,
      "name": "منتج تجريبي — بوكس عيد ميلاد",
      "category": "بوكسات هدايا",
      "price": 750,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "وسط",
          "delta": 0
        },
        {
          "label": "كبير",
          "delta": 300
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=800&q=80",
      "description": "بوكس عيد ميلاد جاهز للإهداء (وصف تجريبي)."
    },
    {
      "id": 5,
      "name": "منتج تجريبي — نبتة داخلية في قصيص",
      "category": "نباتات",
      "price": 350,
      "oldPrice": 450,
      "sizes": [
        {
          "label": "صغيرة",
          "delta": 0
        },
        {
          "label": "متوسطة",
          "delta": 150
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80",
      "description": "نبتة داخلية سهلة العناية في قصيص (وصف تجريبي)."
    },
    {
      "id": 6,
      "name": "منتج تجريبي — دبدوب كبير",
      "category": "هدايا",
      "price": 480,
      "oldPrice": 600,
      "sizes": [
        {
          "label": "60 سم",
          "delta": 0
        },
        {
          "label": "100 سم",
          "delta": 320
        }
      ],
      "colors": [
        "بني",
        "أبيض"
      ],
      "image": "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "دبدوب كبير ناعم، 60 أو 100 سم (وصف تجريبي)."
    },
    {
      "id": 7,
      "name": "منتج تجريبي — سلة فواكه هدية",
      "category": "سلال",
      "price": 700,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "وسط",
          "delta": 0
        },
        {
          "label": "كبيرة",
          "delta": 300
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=800&q=80",
      "description": "سلة فواكه طازجة مشكلة للإهداء (وصف تجريبي)."
    },
    {
      "id": 8,
      "name": "منتج تجريبي — شمعة معطرة",
      "category": "هدايا",
      "price": 220,
      "oldPrice": 280,
      "sizes": [
        {
          "label": "صغيرة",
          "delta": 0
        },
        {
          "label": "كبيرة",
          "delta": 130
        }
      ],
      "colors": [
        "فانيليا",
        "لافندر"
      ],
      "image": "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=800&q=80",
      "description": "شمعة معطرة فانيليا أو لافندر (وصف تجريبي)."
    }
  ]
};
