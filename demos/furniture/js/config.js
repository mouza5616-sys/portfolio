// إعدادات النسخة التجريبية — بيانات وهمية للعرض فقط، عدّل هذا الملف لبيانات العميل
// المقاسات/الإضافات ممكن تكون نصًا أو {label, delta} وdelta فرق سعر الاختيار عن السعر الأساسي.
// قسم plus: حد أدنى، مواعيد، فروع، مراحل حالة، وكود دخول اختياري (مقفول افتراضيًا).
window.STORE_CONFIG = {
  "shopName": "بيت النور للمفروشات (تجريبي)",
  "tagline": "تشكيلة تجريبية للعرض فقط — ملايات وبطاطين وستائر ومفارش وكوفرتات، توصيل لكل المحافظات",
  "whatsapp": "201000000000",
  "currency": "جنيه",
  "colors": {
    "primary": "#0c2340",
    "accent": "#d4af37",
    "background": "#fafaf8"
  },
  "freeShippingOver": 1500,
  "payment": {
    "vodafoneCash": "01xxxxxxxxx (رقم تجريبي — يُستبدل برقم المحل)",
    "instapay": "اسم مستخدم إنستاباي تجريبي — يُستبدل ببيانات المحل",
    "note": "الدفع عند الاستلام بعد المعاينة، أو تحويل فودافون كاش / إنستاباي. بيانات الدفع في النسخة التجريبية وهمية."
  },
  "shipping": [
    {
      "name": "القاهرة",
      "cost": 35,
      "time": "1-2 يوم",
      "etaDays": 2
    },
    {
      "name": "الجيزة",
      "cost": 35,
      "time": "1-2 يوم",
      "etaDays": 2
    },
    {
      "name": "الإسكندرية",
      "cost": 55,
      "time": "2-3 أيام",
      "etaDays": 3
    },
    {
      "name": "باقي المحافظات",
      "cost": 75,
      "time": "3-5 أيام",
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
        "name": "معرض القاهرة (تجريبي)",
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
        "name": "معرض الجيزة (تجريبي)",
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
      "وصل الطلب للمعرض",
      "بيتجهز للشحن",
      "مع شركة الشحن",
      "تم التسليم"
    ],
    "reorderLabel": "اطلب نفس المنتج تاني",
    "itemNotePlaceholder": "ملاحظة للمنتج ده بس: لون بديل، دور مرتفع بدون أسانسير…",
    "hubNote": "بياناتك وطلباتك محفوظة على جهازك بس، والمعرض بيأكد السعر والشحن على واتساب قبل التنفيذ.",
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
      "name": "منتج تجريبي — طقم ملايات قطن",
      "material": "قطن مصري (تجريبي)",
      "description": "ملايات ناعمة ثابتة اللون بعد الغسيل المتكرر. (وصف تجريبي)",
      "category": "ملايات",
      "price": 850,
      "oldPrice": 1100,
      "sizes": [
        {
          "label": "سرير كبير",
          "delta": 0
        },
        {
          "label": "سرير أطفال",
          "delta": -250
        }
      ],
      "colors": [
        "أبيض",
        "بيج"
      ],
      "image": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80",
      "featured": true
    },
    {
      "id": 2,
      "name": "منتج تجريبي — بطانية شتوية",
      "material": "أكريليك ثقيل (تجريبي)",
      "description": "بطانية دافية للشتاء بخامة تقيلة وتدفئة عالية. (وصف تجريبي)",
      "category": "بطاطين",
      "price": 1200,
      "oldPrice": 1500,
      "sizes": [
        {
          "label": "دبل",
          "delta": 0
        },
        {
          "label": "سنجل",
          "delta": -350
        }
      ],
      "colors": [
        "رمادي",
        "كحلي"
      ],
      "image": "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      "featured": true
    },
    {
      "id": 3,
      "name": "منتج تجريبي — حافظة سجاد",
      "material": "مخمل مضاد للانزلاق (تجريبي)",
      "description": "حافظة تحمي السجاد وتتجدد بيها شكل الأوضة. (وصف تجريبي)",
      "category": "حافظات",
      "price": 650,
      "oldPrice": 0,
      "sizes": [
        {
          "label": "2×3",
          "delta": 0
        },
        {
          "label": "1.6×2.2",
          "delta": -120
        }
      ],
      "colors": [
        "بيج"
      ],
      "image": "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=800&q=80"
    },
    {
      "id": 4,
      "name": "منتج تجريبي — طقم فوط",
      "material": "قطن 100% (تجريبي)",
      "description": "فوط امتصاص عالي ونعومة على البشرة. (وصف تجريبي)",
      "category": "فوط",
      "price": 420,
      "oldPrice": 550,
      "sizes": [],
      "colors": [
        "أبيض",
        "وردي"
      ],
      "image": "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&q=80"
    },
    {
      "id": 5,
      "name": "منتج تجريبي — مخدة طبية",
      "material": "فوم طبي (تجريبي)",
      "description": "مخدة تدعم الرقبة لنوم مريح. (وصف تجريبي)",
      "category": "مخدات",
      "price": 380,
      "oldPrice": 0,
      "sizes": [],
      "colors": [],
      "image": "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=800&q=80"
    },
    {
      "id": 6,
      "name": "منتج تجريبي — لحاف تركي",
      "material": "مايكروفايبر (تجريبي)",
      "description": "لحاف خفيف ودافي بتصميم تركي. (وصف تجريبي)",
      "category": "ألحفة",
      "price": 1450,
      "oldPrice": 1800,
      "sizes": [
        {
          "label": "كينج",
          "delta": 0
        },
        {
          "label": "كوين",
          "delta": -200
        }
      ],
      "colors": [
        "أزرق"
      ],
      "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80",
      "featured": true
    },
    {
      "id": 7,
      "name": "منتج تجريبي — ستارة جاهزة",
      "material": "بلاك أوت (تجريبي)",
      "description": "ستارة تحجب الضوء وتدي خصوصية. (وصف تجريبي)",
      "category": "ستائر",
      "price": 550,
      "oldPrice": 700,
      "sizes": [
        {
          "label": "140×260",
          "delta": 0
        },
        {
          "label": "200×260",
          "delta": 180
        }
      ],
      "colors": [
        "رمادي",
        "بيج",
        "أبيض"
      ],
      "image": "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=800&q=80"
    },
    {
      "id": 8,
      "name": "منتج تجريبي — كوفرتة صيفية خفيفة",
      "material": "قطن خفيف (تجريبي)",
      "description": "كوفرتة خفيفة للصيف والتكييف، سهلة الغسيل وثابتة اللون. (وصف تجريبي)",
      "category": "كوفرتات",
      "price": 680,
      "oldPrice": 850,
      "sizes": [
        {
          "label": "سرير كبير",
          "delta": 0
        },
        {
          "label": "سرير أطفال",
          "delta": -180
        }
      ],
      "colors": [
        "أبيض",
        "سماوي",
        "بيج"
      ],
      "image": "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=80"
    },
    {
      "id": 9,
      "name": "منتج تجريبي — مفرش سرير مطرز",
      "material": "ستان مطرز (تجريبي)",
      "description": "مفرش سرير أنيق بتطريز هادي يليق بغرف النوم. (وصف تجريبي)",
      "category": "مفارش",
      "price": 1150,
      "oldPrice": 1400,
      "sizes": [
        {
          "label": "كينج",
          "delta": 0
        },
        {
          "label": "كوين",
          "delta": -150
        }
      ],
      "colors": [
        "أوف وايت",
        "رمادي"
      ],
      "image": "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=800&q=80",
      "featured": true
    },
    {
      "id": 10,
      "name": "منتج تجريبي — طقم ملايات أطفال",
      "material": "قطن ناعم (تجريبي)",
      "description": "طقم ملايات أطفال برسومات لطيفة وخامة ناعمة على البشرة. (وصف تجريبي)",
      "category": "ملايات",
      "price": 520,
      "oldPrice": 650,
      "sizes": [
        "سرير أطفال"
      ],
      "colors": [
        "أزرق",
        "وردي"
      ],
      "image": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=800&q=80"
    }
  ]
};
