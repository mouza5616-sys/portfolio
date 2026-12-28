// إعدادات النسخة التجريبية — بيانات وهمية للعرض فقط، عدّل هذا الملف لبيانات العميل
// المقاسات/الإضافات ممكن تكون نصًا أو {label, delta} وdelta فرق سعر الاختيار عن السعر الأساسي.
// قسم plus: حد أدنى، مواعيد، فروع، مراحل حالة، وكود دخول اختياري (مقفول افتراضيًا).
window.STORE_CONFIG = {
  "shopName": "كافيه مزاج (تجريبي)",
  "tagline": "منيو تجريبي للعرض فقط — قهوة ومشروبات وحلويات، اطلب واتساب",
  "whatsapp": "201000000000",
  "currency": "جنيه",
  "colors": {
    "primary": "#3b2a20",
    "accent": "#c89b6d",
    "background": "#faf5ef"
  },
  "freeShippingOver": 300,
  "payment": {
    "vodafoneCash": "01xxxxxxxxx (رقم تجريبي — يُستبدل برقم المحل)",
    "instapay": "اسم مستخدم إنستاباي تجريبي — يُستبدل ببيانات المحل",
    "codLabel": "الدفع عند الاستلام",
    "codInfo": "هتدفع كاش لما طلبك يوصلك أو عند الاستلام من الكافيه.",
    "note": "بيانات الدفع في النسخة التجريبية وهمية وتُستبدل ببيانات المحل عند التركيب."
  },
  "labels": {
    "item": "مشروب/صنف",
    "items": "أصناف",
    "cartEmpty": "السلة فارغة — اختار مشروبك من المنيو.",
    "remove": "حذف من السلة",
    "barSuffix": "صنف في السلة",
    "orderTitle": "طلب جديد من",
    "placeLabel": "منطقة التوصيل/الاستلام",
    "feeLabel": "التوصيل",
    "qtyLabel": "الكمية",
    "singleTitle": "طلب من",
    "pickupAddress": "استلام من الكافيه — بدون عنوان توصيل",
    "reviewNote": "⚠️ الأسعار والإجمالي للمراجعة فقط — الكافيه يراجع السعر والخصم والتوصيل ويؤكد الإجمالي والميعاد قبل التحضير.",
    "demoNotice": "دي نسخة تجريبية للعرض: رقم واتساب الكافيه هنا رقم وهمي ومش هيفتح محادثة. عند تركيب القالب لكافيهك بيتحط رقم واتساب الكافيه الحقيقي، والطلبات توصلك عليه بفاتورة كاملة.\n\nلو عايز تطلب القالب نفسه، دوس زر «اطلب قالبك الآن واتساب»."
  },
  "shipping": [
    {
      "name": "مدينتي",
      "cost": 15,
      "time": "20-35 دقيقة (تجريبي)",
      "etaMinutes": 35
    },
    {
      "name": "التجمع",
      "cost": 25,
      "time": "25-40 دقيقة (تجريبي)",
      "etaMinutes": 40
    },
    {
      "name": "الرحاب والشروق",
      "cost": 30,
      "time": "30-45 دقيقة (تجريبي)",
      "etaMinutes": 45
    },
    {
      "name": "استلام من الكافيه",
      "cost": 0,
      "time": "جاهز للاستلام بعد التأكيد",
      "pickup": true,
      "etaMinutes": 10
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
    "minOrder": 80,
    "prepMinutes": 10,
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
        "etaDeltaMinutes": 10,
        "etaDeltaDays": 0,
        "hours": {
          "open": "09:00",
          "close": "23:00"
        }
      }
    ],
    "stages": [
      "وصل الطلب للكافيه",
      "المشروب بيتحضّر",
      "خرج مع التوصيل",
      "تم الاستلام"
    ],
    "reorderLabel": "كرّر مشروبك المعتاد",
    "itemNotePlaceholder": "ملاحظة للمشروب ده بس: سكر أقل، لبن شوفان…",
    "hubNote": "بياناتك وطلباتك محفوظة على جهازك بس، والكافيه بيأكد الطلب على واتساب.",
    "access": {
      "enabled": false,
      "code": "DEMO-1234",
      "param": "k",
      "note": "كود تجريبي للعرض والقفل مقفول. عند التركيب يقدر صاحب المحل يفعّله ويغيّر الكود ويدوّره، وساعتها الروابط القديمة بتقف. حماية واجهة فقط وليست أمانًا حقيقيًا لأن الكود في كود الموقع."
    },
    "cutoff": {
      "deliveryMinutes": 30,
      "pickupMinutes": 15,
      "note": "حد قطع تجريبي: التوصيل/الاستلام بيقف قبل قفل الفرع بالمدة دي — تُضبط عند التركيب."
    }
  },
  "products": [
    {
      "id": 1,
      "name": "مشروب تجريبي — إسبريسو",
      "category": "قهوة ساخنة",
      "price": 45,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "سنجل",
          "delta": 0
        },
        {
          "label": "دبل",
          "delta": 20
        }
      ],
      "colors": [
        "بدون سكر",
        "سكر خفيف"
      ],
      "image": "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "شوت إسبريسو مركز من بن محمص طازج (وصف تجريبي)."
    },
    {
      "id": 2,
      "name": "مشروب تجريبي — كابتشينو",
      "category": "قهوة ساخنة",
      "price": 70,
      "oldPrice": 85,
      "sizes": [
        {
          "label": "وسط",
          "delta": 0
        },
        {
          "label": "كبير",
          "delta": 15
        }
      ],
      "colors": [
        {
          "label": "لبن عادي",
          "delta": 0
        },
        {
          "label": "لبن شوفان",
          "delta": 20
        }
      ],
      "image": "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "إسبريسو مع لبن مبخر ورغوة خفيفة (وصف تجريبي)."
    },
    {
      "id": 3,
      "name": "مشروب تجريبي — لاتيه كراميل",
      "category": "قهوة ساخنة",
      "price": 80,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "وسط",
          "delta": 0
        },
        {
          "label": "كبير",
          "delta": 15
        }
      ],
      "colors": [
        {
          "label": "لبن عادي",
          "delta": 0
        },
        {
          "label": "لبن لوز",
          "delta": 20
        }
      ],
      "image": "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80",
      "description": "لاتيه بصوص كراميل ولبن مبخر (وصف تجريبي)."
    },
    {
      "id": 4,
      "name": "مشروب تجريبي — آيس لاتيه",
      "category": "مشروبات باردة",
      "price": 75,
      "oldPrice": 90,
      "sizes": [
        {
          "label": "وسط",
          "delta": 0
        },
        {
          "label": "كبير",
          "delta": 15
        }
      ],
      "colors": [
        "سكر عادي",
        "بدون سكر"
      ],
      "image": "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?auto=format&fit=crop&w=800&q=80",
      "featured": true,
      "description": "لاتيه مثلج على تلج، اختار نوع اللبن (وصف تجريبي)."
    },
    {
      "id": 5,
      "name": "مشروب تجريبي — موهيتو ليمون ونعناع",
      "category": "مشروبات باردة",
      "price": 65,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "وسط",
          "delta": 0
        },
        {
          "label": "كبير",
          "delta": 15
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=800&q=80",
      "description": "ليمون ونعناع وصودا، منعش وبدون كحول (وصف تجريبي)."
    },
    {
      "id": 6,
      "name": "مشروب تجريبي — شوكولاتة ساخنة",
      "category": "قهوة ساخنة",
      "price": 70,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "وسط",
          "delta": 0
        },
        {
          "label": "كبير",
          "delta": 15
        }
      ],
      "colors": [
        {
          "label": "بكريمة",
          "delta": 15
        },
        {
          "label": "بدون كريمة",
          "delta": 0
        }
      ],
      "image": "https://images.unsplash.com/photo-1542990253-a781e04c0082?auto=format&fit=crop&w=800&q=80",
      "description": "شوكولاتة ساخنة باللبن، بكريمة أو بدون (وصف تجريبي)."
    },
    {
      "id": 7,
      "name": "حلو تجريبي — كرواسون زبدة",
      "category": "مخبوزات وحلويات",
      "price": 55,
      "oldPrice": 65,
      "sizes": [],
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
      "description": "كرواسون زبدة سادة أو شوكولاتة أو جبنة (وصف تجريبي)."
    },
    {
      "id": 8,
      "name": "حلو تجريبي — براونيز",
      "category": "مخبوزات وحلويات",
      "price": 60,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "قطعة",
          "delta": 0
        },
        {
          "label": "علبة 4 قطع",
          "delta": 180
        }
      ],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
      "description": "براونيز شوكولاتة غني، قطعة أو علبة 4 قطع (وصف تجريبي)."
    }
  ]
};
