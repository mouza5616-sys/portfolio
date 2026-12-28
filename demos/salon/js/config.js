// إعدادات النسخة التجريبية — بيانات وهمية للعرض فقط، عدّل هذا الملف لبيانات العميل
// المقاسات/الإضافات ممكن تكون نصًا أو {label, delta} وdelta فرق سعر الاختيار عن السعر الأساسي.
// قسم plus: حد أدنى، مواعيد، فروع، مراحل حالة، وكود دخول اختياري (مقفول افتراضيًا).
window.STORE_CONFIG = {
  "shopName": "صالون الأناقة (تجريبي)",
  "tagline": "نسخة تجريبية للعرض فقط — خدمات وحجز مواعيد واتساب",
  "whatsapp": "201000000000",
  "currency": "جنيه",
  "colors": {
    "primary": "#2d1b3d",
    "accent": "#c9a227",
    "background": "#faf7fc"
  },
  "freeShippingOver": 0,
  "payment": {
    "vodafoneCash": "01xxxxxxxxx (رقم تجريبي — يُستبدل برقم المحل)",
    "instapay": "اسم مستخدم إنستاباي تجريبي — يُستبدل ببيانات المحل",
    "codLabel": "الدفع في الصالون / عند تقديم الخدمة",
    "codInfo": "هتدفع كاش في الصالون أو عند تقديم الخدمة المنزلية.",
    "note": "بيانات الدفع في النسخة التجريبية وهمية وتُستبدل ببيانات المحل عند التركيب."
  },
  "labels": {
    "item": "خدمة",
    "items": "خدمات",
    "cartEmpty": "لسه مفيش خدمات في الحجز — اختار خدمتك.",
    "remove": "حذف من الحجز",
    "barSuffix": "خدمة في الحجز",
    "orderTitle": "طلب حجز جديد من",
    "placeLabel": "مكان الخدمة",
    "feeLabel": "رسوم الخدمة المنزلية",
    "qtyLabel": "عدد الأشخاص",
    "singleTitle": "طلب حجز من",
    "pickupAddress": "الحجز في الصالون — بدون عنوان",
    "reviewNote": "⚠️ الأسعار والإجمالي للمراجعة فقط — الصالون يؤكد السعر والخصم والميعاد النهائي قبل تأكيد الحجز.",
    "demoNotice": "دي نسخة تجريبية للعرض: رقم واتساب الصالون هنا رقم وهمي ومش هيفتح محادثة. عند تركيب القالب لصالونك بيتحط رقم واتساب الصالون الحقيقي، والحجوزات توصلك عليه بفاتورة كاملة.\n\nلو عايز تطلب القالب نفسه، دوس زر «اطلب قالبك الآن واتساب»."
  },
  "mode": "booking",
  "shipping": [
    {
      "name": "حجز في الصالون",
      "cost": 0,
      "time": "الميعاد يُؤكد واتساب",
      "pickup": true,
      "etaMinutes": 0
    },
    {
      "name": "خدمة منزلية — مدينتي",
      "cost": 100,
      "time": "الميعاد يُؤكد واتساب",
      "etaMinutes": 0
    },
    {
      "name": "خدمة منزلية — التجمع",
      "cost": 150,
      "time": "الميعاد يُؤكد واتساب",
      "etaMinutes": 0
    },
    {
      "name": "مكان آخر — أكمل والصالون يأكد الرسوم والميعاد",
      "cost": 0,
      "time": "الرسوم والميعاد يُؤكدان واتساب",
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
      "open": "11:00",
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
          "open": "11:00",
          "close": "22:00"
        }
      },
      {
        "name": "فرع التجمع (تجريبي)",
        "area": "عنوان تجريبي — يُستبدل ببيانات المحل عند التركيب",
        "whatsapp": "201000000000",
        "feeDelta": 50,
        "etaDeltaMinutes": 0,
        "etaDeltaDays": 0,
        "hours": {
          "open": "12:00",
          "close": "21:00"
        }
      }
    ],
    "stages": [
      "وصل طلب الحجز",
      "الصالون بيأكد الميعاد",
      "قرب ميعادك",
      "تمت الخدمة"
    ],
    "reorderLabel": "احجز نفس الخدمة تاني",
    "itemNotePlaceholder": "ملاحظة للخدمة دي بس: حساسية صبغة، متخصصة مفضلة…",
    "hubNote": "حجوزاتك وبياناتك محفوظة على جهازك بس، والميعاد النهائي بيأكده الصالون على واتساب.",
    "access": {
      "enabled": false,
      "code": "DEMO-1234",
      "param": "k",
      "note": "كود تجريبي للعرض والقفل مقفول. عند التركيب يقدر صاحب المحل يفعّله ويغيّر الكود ويدوّره، وساعتها الروابط القديمة بتقف. حماية واجهة فقط وليست أمانًا حقيقيًا لأن الكود في كود الموقع."
    },
    "cutoff": {
      "deliveryMinutes": 60,
      "pickupMinutes": 60,
      "note": "حد قطع تجريبي: التوصيل/الاستلام بيقف قبل قفل الفرع بالمدة دي — تُضبط عند التركيب."
    }
  },
  "products": [
    {
      "id": 1,
      "name": "خدمة تجريبية — قص شعر",
      "category": "شعر",
      "price": 250,
      "oldPrice": 300,
      "sizes": [
        "45 دقيقة"
      ],
      "colors": [
        {
          "label": "قص فقط",
          "delta": 0
        },
        {
          "label": "قص وسيشوار",
          "delta": 100
        }
      ],
      "image": "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "قص شعر بمدة تقريبية 45 دقيقة، قص فقط أو قص وسيشوار (وصف تجريبي)."
    },
    {
      "id": 2,
      "name": "خدمة تجريبية — صبغة شعر",
      "category": "شعر",
      "price": 900,
      "oldPrice": 1100,
      "sizes": [
        "ساعتين"
      ],
      "colors": [
        {
          "label": "لون واحد",
          "delta": 0
        },
        {
          "label": "هايلايت",
          "delta": 300
        }
      ],
      "image": "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "صبغة شعر لون واحد أو هايلايت، المدة حسب طول الشعر (وصف تجريبي)."
    },
    {
      "id": 3,
      "name": "خدمة تجريبية — بروتين وكيراتين",
      "category": "شعر",
      "price": 1800,
      "oldPrice": 2200,
      "sizes": [
        "3 ساعات"
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=800&q=80",
      "description": "بروتين وكيراتين لتنعيم الشعر، جلسة طويلة حوالي 3 ساعات (وصف تجريبي)."
    },
    {
      "id": 4,
      "name": "خدمة تجريبية — مانيكير وباديكير",
      "category": "عناية",
      "price": 350,
      "oldPrice": 0,
      "sizes": [
        "ساعة"
      ],
      "colors": [
        {
          "label": "عادي",
          "delta": 0
        },
        {
          "label": "جيل",
          "delta": 120
        }
      ],
      "image": "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80",
      "description": "مانيكير وباديكير عادي أو جيل (وصف تجريبي)."
    },
    {
      "id": 5,
      "name": "خدمة تجريبية — تنظيف بشرة",
      "category": "عناية",
      "price": 500,
      "oldPrice": 650,
      "sizes": [
        "ساعة"
      ],
      "colors": [
        {
          "label": "عادي",
          "delta": 0
        },
        {
          "label": "هيدرافيشيال",
          "delta": 200
        }
      ],
      "image": "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "تنظيف بشرة عادي أو هيدرافيشيال (وصف تجريبي)."
    },
    {
      "id": 6,
      "name": "خدمة تجريبية — ميك أب سواريه",
      "category": "ميك أب",
      "price": 1200,
      "oldPrice": 1500,
      "sizes": [
        "ساعة ونص"
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
      "description": "ميك أب سواريه للمناسبات (وصف تجريبي)."
    },
    {
      "id": 7,
      "name": "خدمة تجريبية — ميك أب عروسة",
      "category": "ميك أب",
      "price": 3500,
      "oldPrice": 0,
      "sizes": [
        "3 ساعات"
      ],
      "colors": [
        {
          "label": "مع تجربة",
          "delta": 400
        },
        {
          "label": "بدون تجربة",
          "delta": 0
        }
      ],
      "image": "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?auto=format&fit=crop&w=800&q=80",
      "description": "ميك أب عروسة مع تجربة أو بدون، حجز مبكر (وصف تجريبي)."
    },
    {
      "id": 8,
      "name": "خدمة تجريبية — حلاقة وتحديد دقن",
      "category": "رجالي",
      "price": 150,
      "oldPrice": 200,
      "sizes": [
        "30 دقيقة"
      ],
      "colors": [
        {
          "label": "حلاقة فقط",
          "delta": 0
        },
        {
          "label": "حلاقة وبخار",
          "delta": 60
        }
      ],
      "image": "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80",
      "description": "حلاقة وتحديد دقن، حلاقة فقط أو حلاقة وبخار (وصف تجريبي)."
    }
  ]
};
