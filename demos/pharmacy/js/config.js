// إعدادات النسخة التجريبية — بيانات وهمية للعرض فقط، عدّل هذا الملف لبيانات العميل
// المقاسات/الإضافات ممكن تكون نصًا أو {label, delta} وdelta فرق سعر الاختيار عن السعر الأساسي.
// قسم plus: حد أدنى، مواعيد، فروع، مراحل حالة، وكود دخول اختياري (مقفول افتراضيًا).
window.STORE_CONFIG = {
  "shopName": "صيدلية الشفاء (تجريبي)",
  "tagline": "نسخة تجريبية للعرض فقط — عناية ومستحضرات وفيتامينات، اطلب واتساب",
  "whatsapp": "201000000000",
  "currency": "جنيه",
  "colors": {
    "primary": "#0e6b5c",
    "accent": "#22b8a6",
    "background": "#f2faf8"
  },
  "freeShippingOver": 500,
  "payment": {
    "vodafoneCash": "01xxxxxxxxx (رقم تجريبي — يُستبدل برقم المحل)",
    "instapay": "اسم مستخدم إنستاباي تجريبي — يُستبدل ببيانات المحل",
    "codLabel": "الدفع عند الاستلام",
    "codInfo": "هتدفع كاش لما طلبك يوصلك أو عند الاستلام من الصيدلية.",
    "note": "بيانات الدفع في النسخة التجريبية وهمية وتُستبدل ببيانات المحل عند التركيب."
  },
  "labels": {
    "item": "منتج",
    "items": "منتجات",
    "cartEmpty": "السلة فارغة — اختار منتج عناية.",
    "remove": "حذف من السلة",
    "barSuffix": "منتج في السلة",
    "orderTitle": "طلب جديد من",
    "placeLabel": "منطقة التوصيل/الاستلام",
    "feeLabel": "التوصيل",
    "qtyLabel": "الكمية",
    "singleTitle": "طلب من",
    "pickupAddress": "استلام من الصيدلية — بدون عنوان توصيل",
    "reviewNote": "⚠️ الأسعار والإجمالي للمراجعة فقط — الصيدلية تراجع السعر والخصم والتوصيل وتؤكد الإجمالي النهائي قبل تأكيد الطلب. لا يتم بيع أدوية بروشتة أونلاين.",
    "demoNotice": "دي نسخة تجريبية للعرض: رقم واتساب الصيدلية هنا رقم وهمي ومش هيفتح محادثة. عند تركيب القالب لصيدليتك بيتحط رقم واتساب الصيدلية الحقيقي، والطلبات توصلك عليه بفاتورة كاملة.\n\nلو عايز تطلب القالب نفسه، دوس زر «اطلب قالبك الآن واتساب»."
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
      "name": "استلام من الصيدلية",
      "cost": 0,
      "time": "جاهز للاستلام بعد التأكيد",
      "pickup": true,
      "etaMinutes": 15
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
    "minOrder": 100,
    "prepMinutes": 15,
    "hours": {
      "open": "09:00",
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
          "open": "09:00",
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
          "open": "10:00",
          "close": "23:00"
        }
      }
    ],
    "stages": [
      "وصل الطلب للصيدلية",
      "بيتجهز للتوصيل",
      "خرج مع التوصيل",
      "تم الاستلام"
    ],
    "reorderLabel": "أعد طلب منتجات العناية",
    "itemNotePlaceholder": "ملاحظة للمنتج ده بس: نوع بشرة، بديل لو خلص…",
    "hubNote": "المعروض منتجات عناية ومستحضرات فقط — أدوية الروشتة لا تُطلب من هنا، والصيدلية بتأكد الطلب على واتساب. بياناتك محفوظة على جهازك بس.",
    "access": {
      "enabled": false,
      "code": "DEMO-1234",
      "param": "k",
      "note": "كود تجريبي للعرض والقفل مقفول. عند التركيب يقدر صاحب المحل يفعّله ويغيّر الكود ويدوّره، وساعتها الروابط القديمة بتقف. حماية واجهة فقط وليست أمانًا حقيقيًا لأن الكود في كود الموقع."
    },
    "cutoff": {
      "deliveryMinutes": 45,
      "pickupMinutes": 15,
      "note": "حد قطع تجريبي: التوصيل/الاستلام بيقف قبل قفل الفرع بالمدة دي — تُضبط عند التركيب."
    }
  },
  "products": [
    {
      "id": 1,
      "name": "منتج تجريبي — كريم مرطب للوجه",
      "category": "عناية بالبشرة",
      "price": 320,
      "oldPrice": 400,
      "sizes": [
        {
          "label": "50 مل",
          "delta": 0
        },
        {
          "label": "100 مل",
          "delta": 220
        }
      ],
      "colors": [
        "للبشرة الجافة",
        "للبشرة الدهنية"
      ],
      "image": "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "كريم مرطب يومي للوجه، اختار نوع بشرتك (وصف تجريبي)."
    },
    {
      "id": 2,
      "name": "منتج تجريبي — سيروم فيتامين C",
      "category": "عناية بالبشرة",
      "price": 450,
      "oldPrice": 0,
      "sizes": [
        "30 مل"
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1631730359585-38a4935cbec4?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "سيروم فيتامين C لإشراقة البشرة (وصف تجريبي)."
    },
    {
      "id": 3,
      "name": "منتج تجريبي — شامبو طبيعي",
      "category": "عناية بالشعر",
      "price": 180,
      "oldPrice": 220,
      "sizes": [
        {
          "label": "250 مل",
          "delta": 0
        },
        {
          "label": "500 مل",
          "delta": 140
        }
      ],
      "colors": [
        {
          "label": "بالأرجان",
          "delta": 0
        },
        {
          "label": "بجوز الهند",
          "delta": 20
        }
      ],
      "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80",
      "description": "شامبو بمكونات طبيعية، بالأرجان أو جوز الهند (وصف تجريبي)."
    },
    {
      "id": 4,
      "name": "منتج تجريبي — واقي شمس SPF50",
      "category": "عناية بالبشرة",
      "price": 380,
      "oldPrice": 450,
      "sizes": [
        "50 مل"
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "واقي شمس SPF50 للاستخدام اليومي (وصف تجريبي)."
    },
    {
      "id": 5,
      "name": "منتج تجريبي — فيتامينات متعددة",
      "category": "فيتامينات ومكملات",
      "price": 260,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "30 كبسولة",
          "delta": 0
        },
        {
          "label": "60 كبسولة",
          "delta": 210
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=800&q=80",
      "description": "فيتامينات متعددة — مكمل غذائي مش بديل عن العلاج (وصف تجريبي)."
    },
    {
      "id": 6,
      "name": "منتج تجريبي — معجون أسنان طبي",
      "category": "عناية شخصية",
      "price": 95,
      "oldPrice": 120,
      "sizes": [
        {
          "label": "75 مل",
          "delta": 0
        },
        {
          "label": "100 مل",
          "delta": 25
        }
      ],
      "colors": [
        {
          "label": "نعناع",
          "delta": 0
        },
        {
          "label": "تبييض",
          "delta": 10
        }
      ],
      "image": "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=800&q=80",
      "description": "معجون أسنان طبي، نعناع أو تبييض (وصف تجريبي)."
    },
    {
      "id": 7,
      "name": "منتج تجريبي — عطر شرقي",
      "category": "عطور",
      "price": 650,
      "oldPrice": 800,
      "sizes": [
        {
          "label": "50 مل",
          "delta": 0
        },
        {
          "label": "100 مل",
          "delta": 450
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
      "description": "عطر شرقي ثابت برائحة دافية (وصف تجريبي)."
    },
    {
      "id": 8,
      "name": "منتج تجريبي — كريم يدين",
      "category": "عناية شخصية",
      "price": 110,
      "oldPrice": 0,
      "sizes": [
        "75 مل"
      ],
      "colors": [
        {
          "label": "بالعسل",
          "delta": 0
        },
        {
          "label": "بالألوفيرا",
          "delta": 15
        }
      ],
      "image": "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80",
      "description": "كريم يدين مرطب بالعسل أو الألوفيرا (وصف تجريبي)."
    }
  ]
};
