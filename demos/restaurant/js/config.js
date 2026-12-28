// إعدادات النسخة التجريبية — بيانات وهمية للعرض فقط، عدّل هذا الملف لبيانات العميل
// المقاسات/الإضافات ممكن تكون نصًا أو {label, delta} وdelta فرق سعر الاختيار عن السعر الأساسي.
// قسم plus: حد أدنى، مواعيد، فروع، مراحل حالة، وكود دخول اختياري (مقفول افتراضيًا).
window.STORE_CONFIG = {
  "shopName": "مطعم المذاق (تجريبي)",
  "tagline": "منيو تجريبي للعرض فقط — أكلات شرقية وغربية، اطلب واتساب ويوصلك سخن",
  "whatsapp": "201000000000",
  "currency": "جنيه",
  "colors": {
    "primary": "#7a1f1f",
    "accent": "#e8a33d",
    "background": "#fff8f0"
  },
  "freeShippingOver": 500,
  "payment": {
    "vodafoneCash": "01xxxxxxxxx (رقم تجريبي — يُستبدل برقم المحل)",
    "instapay": "اسم مستخدم إنستاباي تجريبي — يُستبدل ببيانات المحل",
    "codLabel": "الدفع عند الاستلام",
    "codInfo": "هتدفع كاش لما طلبك يوصلك أو عند الاستلام من المطعم.",
    "note": "بيانات الدفع في النسخة التجريبية وهمية وتُستبدل ببيانات المحل عند التركيب."
  },
  "labels": {
    "item": "صنف",
    "items": "أصناف",
    "cartEmpty": "السلة فارغة — اختار أكلك من المنيو.",
    "remove": "حذف من السلة",
    "barSuffix": "صنف في السلة",
    "orderTitle": "طلب جديد من",
    "placeLabel": "منطقة التوصيل/الاستلام",
    "feeLabel": "التوصيل",
    "qtyLabel": "الكمية",
    "singleTitle": "طلب من",
    "pickupAddress": "استلام من المطعم — بدون عنوان توصيل",
    "reviewNote": "⚠️ الأسعار والإجمالي للمراجعة فقط — المطعم يراجع السعر والخصم والتوصيل ويؤكد الإجمالي والميعاد قبل التحضير.",
    "demoNotice": "دي نسخة تجريبية للعرض: رقم واتساب المطعم هنا رقم وهمي ومش هيفتح محادثة. عند تركيب القالب لمطعمك بيتحط رقم واتساب مطعمك الحقيقي، والطلبات توصلك عليه بفاتورة كاملة.\n\nلو عايز تطلب القالب نفسه، دوس زر «اطلب قالبك الآن واتساب»."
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
      "name": "استلام من المطعم",
      "cost": 0,
      "time": "جاهز للاستلام بعد التأكيد",
      "pickup": true,
      "etaMinutes": 25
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
    "minOrder": 120,
    "prepMinutes": 25,
    "hours": {
      "open": "10:00",
      "close": "02:00",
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
          "open": "10:00",
          "close": "02:00"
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
          "open": "11:00",
          "close": "01:00"
        }
      }
    ],
    "stages": [
      "وصل الطلب للمطعم",
      "الأكل بيتحضّر",
      "خرج مع التوصيل",
      "تم الاستلام"
    ],
    "reorderLabel": "كرّر أكلة آخر مرة",
    "itemNotePlaceholder": "ملاحظة للصنف ده بس: بدون بصل، شطة خفيفة…",
    "hubNote": "بياناتك وطلباتك محفوظة على جهازك بس، والمطعم بيأكد السعر والميعاد على واتساب قبل التحضير.",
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
      "name": "طبق تجريبي — فراخ مشوية على الفحم",
      "category": "مشويات",
      "price": 220,
      "oldPrice": 260,
      "sizes": [
        {
          "label": "ربع فرخة",
          "delta": 0
        },
        {
          "label": "نصف فرخة",
          "delta": 110
        },
        {
          "label": "فرخة كاملة",
          "delta": 300
        }
      ],
      "colors": [
        {
          "label": "بدون إضافات",
          "delta": 0
        },
        {
          "label": "بطاطس إضافية",
          "delta": 35
        },
        {
          "label": "سلطة إضافية",
          "delta": 25
        }
      ],
      "image": "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "فراخ متبلة ومشوية على الفحم، تتقدم مع عيش وسلطة وطحينة (وصف تجريبي)."
    },
    {
      "id": 2,
      "name": "طبق تجريبي — كفتة مشوية",
      "category": "مشويات",
      "price": 240,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "ربع كيلو",
          "delta": 0
        },
        {
          "label": "نصف كيلو",
          "delta": 220
        },
        {
          "label": "كيلو",
          "delta": 640
        }
      ],
      "colors": [
        {
          "label": "بدون إضافات",
          "delta": 0
        },
        {
          "label": "طحينة إضافية",
          "delta": 15
        }
      ],
      "image": "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "كفتة لحم مشوية على الفحم مع بصل وبقدونس وطحينة (وصف تجريبي)."
    },
    {
      "id": 3,
      "name": "طبق تجريبي — مكرونة بشاميل",
      "category": "أطباق رئيسية",
      "price": 130,
      "oldPrice": 150,
      "sizes": [
        {
          "label": "صغير",
          "delta": 0
        },
        {
          "label": "وسط",
          "delta": 45
        },
        {
          "label": "عائلي",
          "delta": 170
        }
      ],
      "colors": [
        {
          "label": "بدون إضافات",
          "delta": 0
        },
        {
          "label": "جبنة إضافية",
          "delta": 30
        }
      ],
      "image": "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80",
      "description": "مكرونة باللحم المفروم والبشاميل، تتخبز في الفرن وتتقدم سخنة (وصف تجريبي)."
    },
    {
      "id": 4,
      "name": "طبق تجريبي — بيتزا مارجريتا",
      "category": "بيتزا",
      "price": 160,
      "oldPrice": 190,
      "sizes": [
        {
          "label": "وسط",
          "delta": 0
        },
        {
          "label": "كبيرة",
          "delta": 60
        },
        {
          "label": "عائلية",
          "delta": 140
        }
      ],
      "colors": [
        {
          "label": "بدون إضافات",
          "delta": 0
        },
        {
          "label": "جبنة إضافية",
          "delta": 35
        },
        {
          "label": "خضار إضافي",
          "delta": 25
        }
      ],
      "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "بيتزا بصوص طماطم وجبنة موزاريلا وريحان (وصف تجريبي)."
    },
    {
      "id": 5,
      "name": "طبق تجريبي — سلطة سيزر",
      "category": "سلطات",
      "price": 95,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "عادية",
          "delta": 0
        },
        {
          "label": "بالفراخ",
          "delta": 40
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&q=80",
      "description": "خس وفراخ مشوية وبارميزان وصوص سيزر (وصف تجريبي)."
    },
    {
      "id": 6,
      "name": "طبق تجريبي — بطاطس مقلية",
      "category": "مقبلات",
      "price": 55,
      "oldPrice": 70,
      "sizes": [
        {
          "label": "صغير",
          "delta": 0
        },
        {
          "label": "كبير",
          "delta": 25
        }
      ],
      "colors": [
        {
          "label": "كاتشب",
          "delta": 0
        },
        {
          "label": "مايونيز",
          "delta": 0
        },
        {
          "label": "صوص جبنة",
          "delta": 15
        }
      ],
      "image": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
      "description": "بطاطس مقلية مقرمشة، اختار الصوص اللي يعجبك (وصف تجريبي)."
    },
    {
      "id": 7,
      "name": "مشروب تجريبي — عصير برتقال فريش",
      "category": "مشروبات",
      "price": 60,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "وسط",
          "delta": 0
        },
        {
          "label": "كبير",
          "delta": 20
        }
      ],
      "colors": [
        "بسكر",
        "بدون سكر"
      ],
      "image": "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=80",
      "description": "عصير برتقال فريش يتعصر على الطلب (وصف تجريبي)."
    },
    {
      "id": 8,
      "name": "حلو تجريبي — تشيز كيك",
      "category": "حلويات",
      "price": 85,
      "oldPrice": 100,
      "sizes": [
        {
          "label": "قطعة",
          "delta": 0
        },
        {
          "label": "كاملة",
          "delta": 420
        }
      ],
      "colors": [
        "فراولة",
        "شوكولاتة"
      ],
      "image": "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
      "description": "تشيز كيك كريمي بصوص فراولة أو شوكولاتة (وصف تجريبي)."
    }
  ]
};
