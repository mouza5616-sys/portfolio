// إعدادات النسخة التجريبية — بيانات وهمية للعرض فقط، عدّل هذا الملف لبيانات العميل
// المقاسات/الإضافات ممكن تكون نصًا أو {label, delta} وdelta فرق سعر الاختيار عن السعر الأساسي.
// قسم plus: حد أدنى، مواعيد، فروع، مراحل حالة، وكود دخول اختياري (مقفول افتراضيًا).
window.STORE_CONFIG = {
  "shopName": "مخبز وحلويات الفرن (تجريبي)",
  "tagline": "نسخة تجريبية للعرض فقط — مخبوزات وحلويات طازجة، اطلب واتساب",
  "whatsapp": "201000000000",
  "currency": "جنيه",
  "colors": {
    "primary": "#8a4b12",
    "accent": "#e8a33d",
    "background": "#fdf6ec"
  },
  "freeShippingOver": 400,
  "payment": {
    "vodafoneCash": "01xxxxxxxxx (رقم تجريبي — يُستبدل برقم المحل)",
    "instapay": "اسم مستخدم إنستاباي تجريبي — يُستبدل ببيانات المحل",
    "codLabel": "الدفع عند الاستلام",
    "codInfo": "هتدفع كاش لما طلبك يوصلك أو عند الاستلام من المخبز.",
    "note": "بيانات الدفع في النسخة التجريبية وهمية وتُستبدل ببيانات المحل عند التركيب."
  },
  "labels": {
    "item": "صنف",
    "items": "أصناف",
    "cartEmpty": "السلة فارغة — اختار من المخبوزات والحلويات.",
    "remove": "حذف من السلة",
    "barSuffix": "صنف في السلة",
    "orderTitle": "طلب جديد من",
    "placeLabel": "منطقة التوصيل/الاستلام",
    "feeLabel": "التوصيل",
    "qtyLabel": "الكمية",
    "singleTitle": "طلب من",
    "pickupAddress": "استلام من المخبز — بدون عنوان توصيل",
    "reviewNote": "⚠️ الأسعار والإجمالي للمراجعة فقط — المخبز يراجع السعر والخصم والتوصيل ويؤكد الإجمالي وميعاد الاستلام قبل تأكيد الطلب.",
    "demoNotice": "دي نسخة تجريبية للعرض: رقم واتساب المخبز هنا رقم وهمي ومش هيفتح محادثة. عند تركيب القالب لمخبزك بيتحط رقم واتساب المخبز الحقيقي، والطلبات توصلك عليه بفاتورة كاملة.\n\nلو عايز تطلب القالب نفسه، دوس زر «اطلب قالبك الآن واتساب»."
  },
  "shipping": [
    {
      "name": "مدينتي",
      "cost": 20,
      "time": "30-45 دقيقة (تجريبي)",
      "etaMinutes": 45
    },
    {
      "name": "التجمع",
      "cost": 30,
      "time": "35-50 دقيقة (تجريبي)",
      "etaMinutes": 50
    },
    {
      "name": "الرحاب والشروق",
      "cost": 35,
      "time": "40-60 دقيقة (تجريبي)",
      "etaMinutes": 60
    },
    {
      "name": "استلام من المخبز",
      "cost": 0,
      "time": "جاهز للاستلام بعد التأكيد",
      "pickup": true,
      "etaMinutes": 20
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
    "minOrder": 60,
    "prepMinutes": 20,
    "hours": {
      "open": "07:00",
      "close": "23:00",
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
          "open": "07:00",
          "close": "23:00"
        }
      },
      {
        "name": "فرع الرحاب (تجريبي)",
        "area": "عنوان تجريبي — يُستبدل ببيانات المحل عند التركيب",
        "whatsapp": "201000000000",
        "feeDelta": 10,
        "etaDeltaMinutes": 15,
        "etaDeltaDays": 0,
        "hours": {
          "open": "08:00",
          "close": "22:00"
        }
      }
    ],
    "stages": [
      "وصل الطلب للمخبز",
      "بيتجهز في الفرن",
      "خرج مع التوصيل",
      "تم الاستلام"
    ],
    "reorderLabel": "كرّر طلب المخبوزات",
    "itemNotePlaceholder": "ملاحظة للصنف ده بس: نص كتابة التورتة، تحميص زيادة…",
    "hubNote": "بياناتك وطلباتك محفوظة على جهازك بس، والمخبز بيأكد السعر والميعاد على واتساب.",
    "access": {
      "enabled": false,
      "code": "DEMO-1234",
      "param": "k",
      "note": "كود تجريبي للعرض والقفل مقفول. عند التركيب يقدر صاحب المحل يفعّله ويغيّر الكود ويدوّره، وساعتها الروابط القديمة بتقف. حماية واجهة فقط وليست أمانًا حقيقيًا لأن الكود في كود الموقع."
    },
    "cutoff": {
      "deliveryMinutes": 45,
      "pickupMinutes": 20,
      "note": "حد قطع تجريبي: التوصيل/الاستلام بيقف قبل قفل الفرع بالمدة دي — تُضبط عند التركيب."
    }
  },
  "products": [
    {
      "id": 1,
      "name": "صنف تجريبي — كرواسون زبدة",
      "category": "مخبوزات",
      "price": 45,
      "oldPrice": 55,
      "sizes": [
        {
          "label": "قطعة",
          "delta": 0
        },
        {
          "label": "علبة 6",
          "delta": 215
        }
      ],
      "colors": [
        {
          "label": "سادة",
          "delta": 0
        },
        {
          "label": "شوكولاتة",
          "delta": 10
        },
        {
          "label": "جبنة",
          "delta": 10
        }
      ],
      "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "كرواسون زبدة هش، سادة أو شوكولاتة أو جبنة (وصف تجريبي)."
    },
    {
      "id": 2,
      "name": "صنف تجريبي — عيش بلدي",
      "category": "مخبوزات",
      "price": 20,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "5 أرغفة",
          "delta": 0
        },
        {
          "label": "10 أرغفة",
          "delta": 18
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      "description": "عيش بلدي طازج من الفرن يوميًا (وصف تجريبي)."
    },
    {
      "id": 3,
      "name": "صنف تجريبي — تورتة شوكولاتة",
      "category": "تورت وحلويات",
      "price": 450,
      "oldPrice": 550,
      "sizes": [
        {
          "label": "صغيرة 6 أفراد",
          "delta": 0
        },
        {
          "label": "وسط 10 أفراد",
          "delta": 200
        },
        {
          "label": "كبيرة 16 فرد",
          "delta": 450
        }
      ],
      "colors": [
        {
          "label": "كتابة على التورتة",
          "delta": 30
        },
        {
          "label": "بدون كتابة",
          "delta": 0
        }
      ],
      "image": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "تورتة شوكولاتة بأحجام للمناسبات، مع كتابة أو بدون (وصف تجريبي)."
    },
    {
      "id": 4,
      "name": "صنف تجريبي — كنافة نابلسية",
      "category": "حلويات شرقية",
      "price": 220,
      "oldPrice": 260,
      "sizes": [
        {
          "label": "نص كيلو",
          "delta": 0
        },
        {
          "label": "كيلو",
          "delta": 200
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80",
      "description": "كنافة نابلسية بالجبنة والقطر (وصف تجريبي)."
    },
    {
      "id": 5,
      "name": "صنف تجريبي — بقلاوة مشكلة",
      "category": "حلويات شرقية",
      "price": 320,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "نص كيلو",
          "delta": 0
        },
        {
          "label": "كيلو",
          "delta": 300
        }
      ],
      "colors": [
        {
          "label": "بالمكسرات",
          "delta": 40
        },
        {
          "label": "بالقشطة",
          "delta": 0
        }
      ],
      "image": "https://images.unsplash.com/photo-1598110750624-207050c4f28c?auto=format&fit=crop&w=800&q=80",
      "description": "بقلاوة مشكلة بالمكسرات أو القشطة (وصف تجريبي)."
    },
    {
      "id": 6,
      "name": "صنف تجريبي — دوناتس",
      "category": "حلويات غربية",
      "price": 35,
      "oldPrice": 45,
      "sizes": [
        {
          "label": "قطعة",
          "delta": 0
        },
        {
          "label": "علبة 6",
          "delta": 160
        }
      ],
      "colors": [
        {
          "label": "شوكولاتة",
          "delta": 5
        },
        {
          "label": "فراولة",
          "delta": 0
        },
        {
          "label": "سكر",
          "delta": 0
        }
      ],
      "image": "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "دوناتس طري بتغطيات مختلفة (وصف تجريبي)."
    },
    {
      "id": 7,
      "name": "صنف تجريبي — كوكيز شوكولاتة شيبس",
      "category": "حلويات غربية",
      "price": 90,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "علبة 6",
          "delta": 0
        },
        {
          "label": "علبة 12",
          "delta": 80
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=80",
      "description": "كوكيز بشوكولاتة شيبس، علبة 6 أو 12 (وصف تجريبي)."
    },
    {
      "id": 8,
      "name": "صنف تجريبي — فطير مشلتت",
      "category": "مخبوزات",
      "price": 120,
      "oldPrice": 150,
      "sizes": [
        {
          "label": "وسط",
          "delta": 0
        },
        {
          "label": "كبير",
          "delta": 50
        }
      ],
      "colors": [
        {
          "label": "بالعسل",
          "delta": 25
        },
        {
          "label": "بالجبنة",
          "delta": 30
        },
        {
          "label": "سادة",
          "delta": 0
        }
      ],
      "image": "https://images.unsplash.com/photo-1568254183919-78a4f43a2877?auto=format&fit=crop&w=800&q=80",
      "description": "فطير مشلتت بالعسل أو الجبنة أو سادة (وصف تجريبي)."
    }
  ]
};
