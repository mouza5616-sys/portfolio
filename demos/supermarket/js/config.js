// إعدادات النسخة التجريبية — بيانات وهمية للعرض فقط، عدّل هذا الملف لبيانات العميل
// المقاسات/الإضافات ممكن تكون نصًا أو {label, delta} وdelta فرق سعر الاختيار عن السعر الأساسي.
// قسم plus: حد أدنى، مواعيد، فروع، مراحل حالة، وكود دخول اختياري (مقفول افتراضيًا).
window.STORE_CONFIG = {
  "shopName": "سوبر ماركت الخير (تجريبي)",
  "tagline": "نسخة تجريبية للعرض فقط — بقالة ومنتجات يومية، اطلب واتساب",
  "whatsapp": "201000000000",
  "currency": "جنيه",
  "colors": {
    "primary": "#166534",
    "accent": "#84cc16",
    "background": "#f4fbf0"
  },
  "freeShippingOver": 500,
  "payment": {
    "vodafoneCash": "01xxxxxxxxx (رقم تجريبي — يُستبدل برقم المحل)",
    "instapay": "اسم مستخدم إنستاباي تجريبي — يُستبدل ببيانات المحل",
    "codLabel": "الدفع عند الاستلام",
    "codInfo": "هتدفع كاش لما طلبك يوصلك أو عند الاستلام من السوبر ماركت.",
    "note": "بيانات الدفع في النسخة التجريبية وهمية وتُستبدل ببيانات المحل عند التركيب."
  },
  "labels": {
    "item": "منتج",
    "items": "منتجات",
    "cartEmpty": "السلة فارغة — اختار طلبات بيتك.",
    "remove": "حذف من السلة",
    "barSuffix": "منتج في السلة",
    "orderTitle": "طلب جديد من",
    "placeLabel": "منطقة التوصيل/الاستلام",
    "feeLabel": "التوصيل",
    "qtyLabel": "الكمية",
    "singleTitle": "طلب من",
    "pickupAddress": "استلام من السوبر ماركت — بدون عنوان توصيل",
    "reviewNote": "⚠️ الأسعار والإجمالي للمراجعة فقط — السوبر ماركت يراجع السعر والخصم والتوصيل وتوفر الأصناف ويؤكد الإجمالي النهائي قبل تأكيد الطلب.",
    "demoNotice": "دي نسخة تجريبية للعرض: رقم واتساب السوبر ماركت هنا رقم وهمي ومش هيفتح محادثة. عند تركيب القالب لسوبر ماركتك بيتحط رقم الواتساب الحقيقي، والطلبات توصلك عليه بفاتورة كاملة.\n\nلو عايز تطلب القالب نفسه، دوس زر «اطلب قالبك الآن واتساب»."
  },
  "shipping": [
    {
      "name": "مدينتي",
      "cost": 20,
      "time": "30-60 دقيقة (تجريبي)",
      "etaMinutes": 60
    },
    {
      "name": "التجمع",
      "cost": 30,
      "time": "45-75 دقيقة (تجريبي)",
      "etaMinutes": 75
    },
    {
      "name": "الرحاب والشروق",
      "cost": 35,
      "time": "60-90 دقيقة (تجريبي)",
      "etaMinutes": 90
    },
    {
      "name": "استلام من السوبر ماركت",
      "cost": 0,
      "time": "جاهز للاستلام بعد التأكيد",
      "pickup": true,
      "etaMinutes": 30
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
    "prepMinutes": 30,
    "hours": {
      "open": "08:00",
      "close": "23:59",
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
          "open": "08:00",
          "close": "23:59"
        }
      },
      {
        "name": "فرع التجمع (تجريبي)",
        "area": "عنوان تجريبي — يُستبدل ببيانات المحل عند التركيب",
        "whatsapp": "201000000000",
        "feeDelta": 10,
        "etaDeltaMinutes": 15,
        "etaDeltaDays": 0,
        "hours": {
          "open": "09:00",
          "close": "23:00"
        }
      }
    ],
    "stages": [
      "وصل الطلب للسوبر ماركت",
      "الطلب بيتجمّع",
      "خرج مع التوصيل",
      "تم الاستلام"
    ],
    "reorderLabel": "كرّر طلب البقالة الأسبوعي",
    "itemNotePlaceholder": "ملاحظة للصنف ده بس: بديل لو خلص، تاريخ صلاحية بعيد…",
    "hubNote": "بياناتك وطلباتك محفوظة على جهازك بس، والسوبر ماركت بيأكد الأصناف والبدائل على واتساب.",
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
      "name": "منتج تجريبي — أرز مصري",
      "category": "بقالة",
      "price": 38,
      "oldPrice": 45,
      "sizes": [
        {
          "label": "1 كيلو",
          "delta": 0
        },
        {
          "label": "5 كيلو",
          "delta": 140
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "أرز مصري حبة متوسطة، 1 أو 5 كيلو (وصف تجريبي)."
    },
    {
      "id": 2,
      "name": "منتج تجريبي — زيت عباد الشمس",
      "category": "بقالة",
      "price": 95,
      "oldPrice": 115,
      "sizes": [
        {
          "label": "1 لتر",
          "delta": 0
        },
        {
          "label": "3 لتر",
          "delta": 175
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80",
      "description": "زيت عباد الشمس للطبخ والقلي (وصف تجريبي)."
    },
    {
      "id": 3,
      "name": "منتج تجريبي — لبن كامل الدسم",
      "category": "ألبان وأجبان",
      "price": 42,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "1 لتر",
          "delta": 0
        },
        {
          "label": "1.5 لتر",
          "delta": 18
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "لبن كامل الدسم طازج (وصف تجريبي)."
    },
    {
      "id": 4,
      "name": "منتج تجريبي — جبنة بيضاء",
      "category": "ألبان وأجبان",
      "price": 85,
      "oldPrice": 100,
      "sizes": [
        {
          "label": "نص كيلو",
          "delta": 0
        },
        {
          "label": "كيلو",
          "delta": 80
        }
      ],
      "colors": [
        "ملح خفيف",
        "عادية"
      ],
      "image": "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=800&q=80",
      "description": "جبنة بيضاء ملح خفيف أو عادية (وصف تجريبي)."
    },
    {
      "id": 5,
      "name": "منتج تجريبي — بيض أحمر",
      "category": "ألبان وأجبان",
      "price": 155,
      "oldPrice": 180,
      "sizes": [
        "كرتونة 30"
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=800&q=80",
      "description": "بيض أحمر كرتونة 30 بيضة (وصف تجريبي)."
    },
    {
      "id": 6,
      "name": "منتج تجريبي — قهوة مطحونة",
      "category": "مشروبات",
      "price": 180,
      "oldPrice": 220,
      "sizes": [
        "250 جم",
        "500 جم"
      ],
      "colors": [
        "سادة",
        "محوجة"
      ],
      "image": "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "قهوة مطحونة سادة أو محوجة (وصف تجريبي)."
    },
    {
      "id": 7,
      "name": "منتج تجريبي — منظف غسيل",
      "category": "منظفات",
      "price": 210,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "3 كيلو",
          "delta": 0
        },
        {
          "label": "6 كيلو",
          "delta": 190
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=800&q=80",
      "description": "منظف غسيل للملابس، 3 أو 6 كيلو (وصف تجريبي)."
    },
    {
      "id": 8,
      "name": "منتج تجريبي — شوكولاتة بالبندق",
      "category": "حلويات وسناكس",
      "price": 65,
      "oldPrice": 80,
      "sizes": [
        {
          "label": "قطعة",
          "delta": 0
        },
        {
          "label": "علبة 6",
          "delta": 320
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=800&q=80",
      "description": "شوكولاتة بالبندق، قطعة أو علبة 6 (وصف تجريبي)."
    }
  ]
};
