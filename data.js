// قاعدة بيانات الحقب والدول والقيود
const ERAS_DATA = {
  modern: {
    titleAr: "خريطة العصر الحديث — فلسطين والشرق الأوسط والعالم",
    titleEn: "Modern Era Map — Palestine & World",
    countries: [
      {
        id: "egypt",
        nameAr: "مصر",
        nameEn: "Egypt",
        owner: "p1", // p1 = اللاعب الأول، p2 = اللاعب الثاني، ai = ذكاء اصطناعي
        pop: 112,
        army: 55,
        income: 340,
        provinces: ["القاهرة", "الإسكندرية"],
        restrictionAr: "لا توجد قيود — حرية كاملة في التوسع والدبلوماسية.",
        restrictionEn: "No restrictions — full freedom in expansion."
      },
      {
        id: "palestine",
        nameAr: "فلسطين (حدود كاملة)",
        nameEn: "Palestine (Full Borders)",
        owner: "p1",
        pop: 14,
        army: 30,
        income: 210,
        provinces: ["القدس", "غزة والضفة"],
        restrictionAr: "دولة مستقلة بحدودها الكاملة، مع دعم إقليمي تدريجي.",
        restrictionEn: "Independent state with full borders."
      },
      {
        id: "saudi",
        nameAr: "السعودية",
        nameEn: "Saudi Arabia",
        owner: "ai",
        pop: 37,
        army: 48,
        income: 460,
        provinces: ["الرياض", "الحجاز"],
        restrictionAr: "قوة اقتصادية عالية؛ تميل للتوازن الإقليمي قبل الحرب.",
        restrictionEn: "High economy; favors regional balance."
      },
      {
        id: "turkey",
        nameAr: "تركيا",
        nameEn: "Turkey",
        owner: "ai",
        pop: 86,
        army: 60,
        income: 380,
        provinces: ["أنقرة", "إسطنبول"],
        restrictionAr: "قيد حدودي: تركز أولاً على تأمين حدودها الشمالية والجنوبية.",
        restrictionEn: "Border constraint: focuses on northern/southern borders first."
      },
      {
        id: "usa",
        nameAr: "الولايات المتحدة",
        nameEn: "United States",
        owner: "ai",
        pop: 336,
        army: 95,
        income: 750,
        provinces: ["واشنطن", "تكساس", "كاليفورنيا"],
        restrictionAr: "قيد كبرى الدول: تكلفة إرسال القوات للخارج مرتفعة جداً وتحتاج تحالفات.",
        restrictionEn: "Superpower limit: overseas deployments cost extra and need alliances."
      },
      {
        id: "russia",
        nameAr: "روسيا",
        nameEn: "Russia",
        owner: "ai",
        pop: 144,
        army: 80,
        income: 420,
        provinces: ["موسكو", "سيبيريا"],
        restrictionAr: "قيد شتاء واستنزاف: هجماتها قوية لكن استنزاف الموارد يرتفع في الأدوار الطويلة.",
        restrictionEn: "Attrition limit: strong attacks, higher resource drain over long turns."
      },
      {
        id: "germany",
        nameAr: "ألمانيا",
        nameEn: "Germany",
        owner: "ai",
        pop: 84,
        army: 32,
        income: 510,
        provinces: ["برلين", "بافاريا"],
        restrictionAr: "قيد عسكري: قدرة التجنيد في الدور الواحد محدودة رغم قوة الاقتصاد.",
        restrictionEn: "Military limit: capped recruitment per turn despite strong economy."
      },
      {
        id: "china",
        nameAr: "الصين",
        nameEn: "China",
        owner: "ai",
        pop: 1410,
        army: 88,
        income: 690,
        provinces: ["بكين", "شنغهاي", "قوانغدونغ"],
        restrictionAr: "قيد التوازن: كثافة سكانية وإنتاج ضخم، لكنها تتجنب الحروب المباشرة مبكراً.",
        restrictionEn: "Balance limit: huge population/industry, avoids early direct wars."
      },
      {
        id: "iran",
        nameAr: "إيران",
        nameEn: "Iran",
        owner: "ai",
        pop: 89,
        army: 52,
        income: 270,
        provinces: ["طهران", "أصفهان"],
        restrictionAr: "قيد اقتصادي: دخل أقل بسبب القيود، لكن دفاعاتها قوية.",
        restrictionEn: "Economic limit: lower income, strong defenses."
      },
      {
        id: "france",
        nameAr: "فرنسا",
        nameEn: "France",
        owner: "ai",
        pop: 68,
        army: 45,
        income: 440,
        provinces: ["باريس", "ليون"],
        restrictionAr: "قيد دبلوماسي: تفضل التحالفات الأوروبية قبل الدخول في صدام مباشر.",
        restrictionEn: "Diplomatic limit: prefers European alliances before direct conflict."
      },
      {
        id: "uk",
        nameAr: "بريطانيا",
        nameEn: "United Kingdom",
        owner: "ai",
        pop: 68,
        army: 42,
        income: 430,
        provinces: ["لندن", "إسكتلندا"],
        restrictionAr: "قيد بحري: قوة دفاعية جيدة مع تركيز على الممرات والبحار.",
        restrictionEn: "Naval limit: strong defense focused on maritime routes."
      },
      {
        id: "brazil",
        nameAr: "البرازيل",
        nameEn: "Brazil",
        owner: "ai",
        pop: 216,
        army: 38,
        income: 310,
        provinces: ["برازيليا", "ساو باولو"],
        restrictionAr: "قيد جغرافي: مساحة واسعة وتحتاج استثماراً لتطوير البنية التحتية.",
        restrictionEn: "Geographic limit: vast land requiring infrastructure investment."
      }
    ]
  },

  "1914": {
    titleAr: "خريطة 1914 — الإمبراطوريات وبداية القرن العشرين",
    titleEn: "1914 Era Map — Empires & Early 20th Century",
    countries: [
      {
        id: "ottoman",
        nameAr: "الدولة العثمانية",
        nameEn: "Ottoman Empire",
        owner: "p1",
        pop: 25,
        army: 50,
        income: 260,
        provinces: ["الأناضول", "الشام وفلسطين", "الحجاز"],
        restrictionAr: "إمبراطورية ممتدة؛ تحتاج لتقوية الإدارة وتقسيم المقاطعات لتفادي التمرد.",
        restrictionEn: "Wide empire; needs province management to stay stable."
      },
      {
        id: "egypt_1914",
        nameAr: "مصر (1914)",
        nameEn: "Egypt (1914)",
        owner: "ai",
        pop: 12,
        army: 24,
        income: 180,
        provinces: ["الدلتا", "الصعيد"],
        restrictionAr: "قيد السيادة: مقيدة خارجياً وتحتاج لتنمية داخلية تدريجية.",
        restrictionEn: "Sovereignty limit: external pressure, gradual internal growth."
      },
      {
        id: "german_empire",
        nameAr: "الإمبراطورية الألمانية",
        nameEn: "German Empire",
        owner: "ai",
        pop: 67,
        army: 78,
        income: 480,
        provinces: ["برلين", "الراين"],
        restrictionAr: "جيش قوي جداً لكنها تواجه ضغط جبهات متعددة في أوروبا.",
        restrictionEn: "Strong army, faces multi-front pressure in Europe."
      },
      {
        id: "russian_empire",
        nameAr: "الإمبراطورية الروسية",
        nameEn: "Russian Empire",
        owner: "ai",
        pop: 170,
        army: 82,
        income: 350,
        provinces: ["بتروغراد", "موسكو", "أوكرانيا"],
        restrictionAr: "عدد سكان كبير وجيش ضخم لكن التحديث الاقتصادي أبطأ.",
        restrictionEn: "Huge manpower, slower economic modernization."
      },
      {
        id: "british_empire",
        nameAr: "الإمبراطورية البريطانية",
        nameEn: "British Empire",
        owner: "ai",
        pop: 410,
        army: 85,
        income: 680,
        provinces: ["لندن", "الهند", "مصر والسودان"],
        restrictionAr: "قيد التوسع العالمي: مستعمرات كثيرة تتطلب حماية مستمرة.",
        restrictionEn: "Global reach limit: many territories require protection."
      },
      {
        id: "french_third",
        nameAr: "فرنسا (1914)",
        nameEn: "France (1914)",
        owner: "ai",
        pop: 40,
        army: 66,
        income: 390,
        provinces: ["باريس", "الشمال الشرقي"],
        restrictionAr: "دفاع حصين وتركيز عسكري على الحدود الأوروبية.",
        restrictionEn: "Strong defense focused on European borders."
      }
    ]
  }
};
