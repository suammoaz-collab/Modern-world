// قاعدة بيانات الحقب والدول والقيود (الدفعة الأولى)
const ERAS_DATA = {
  modern: {
    titleAr: "خريطة العصر الحديث — فلسطين والشرق الأوسط والعالم",
    titleEn: "Modern Era Map — Palestine & World",
    countries: [
      // الشرق الأوسط وشمال أفريقيا
      { id: "egypt", nameAr: "مصر", nameEn: "Egypt", owner: "p1", pop: 112, army: 55, income: 340, provinces: ["القاهرة", "الإسكندرية"], restrictionAr: "لا قيود — حرية كاملة في التوسع والدبلوماسية.", restrictionEn: "No restrictions — full expansion freedom." },
      { id: "palestine", nameAr: "فلسطين (حدود كاملة)", nameEn: "Palestine (Full Borders)", owner: "p1", pop: 14, army: 32, income: 220, provinces: ["القدس", "غزة والضفة"], restrictionAr: "دولة مستقلة بحدودها الكاملة مع دعم إقليمي.", restrictionEn: "Independent state with full borders." },
      { id: "saudi", nameAr: "السعودية", nameEn: "Saudi Arabia", owner: "ai", pop: 37, army: 48, income: 470, provinces: ["الرياض", "الحجاز"], restrictionAr: "اقتصاد قوي وتميل للتوازن الإقليمي قبل الحرب.", restrictionEn: "Strong economy; favors regional balance." },
      { id: "turkey", nameAr: "تركيا", nameEn: "Turkey", owner: "ai", pop: 86, army: 60, income: 380, provinces: ["أنقرة", "إسطنبول"], restrictionAr: "قيد حدودي: تركز أولاً على تأمين حدودها.", restrictionEn: "Border rule: secures borders first." },
      { id: "iraq", nameAr: "العراق", nameEn: "Iraq", owner: "ai", pop: 45, army: 42, income: 290, provinces: ["بغداد", "البصرة"], restrictionAr: "موارد نفطية جيدة وتحتاج لتعزيز الاستقرار الداخلي.", restrictionEn: "Good oil resources; needs internal stability." },
      { id: "syria", nameAr: "سوريا", nameEn: "Syria", owner: "ai", pop: 23, army: 30, income: 160, provinces: ["دمشق", "حلب"], restrictionAr: "إعادة إعمار وتنمية تدريجية.", restrictionEn: "Gradual reconstruction and growth." },
      { id: "jordan", nameAr: "الأردن", nameEn: "Jordan", owner: "ai", pop: 11, army: 25, income: 170, provinces: ["عمان"], restrictionAr: "دفاع حدودي منظم ومحدودية في الموارد.", restrictionEn: "Organized border defense; limited resources." },
      { id: "lebanon", nameAr: "لبنان", nameEn: "Lebanon", owner: "ai", pop: 6, army: 18, income: 140, provinces: ["بيروت"], restrictionAr: "قيد اقتصادي ومالي يؤثر على سرعة التجنيد.", restrictionEn: "Economic limit affecting recruitment speed." },
      { id: "uae", nameAr: "الإمارات", nameEn: "UAE", owner: "ai", pop: 10, army: 35, income: 520, provinces: ["أبوظبي", "دبي"], restrictionAr: "دخل مرتفع جداً واستثمارات قوية.", restrictionEn: "Very high income and strong investments." },
      { id: "qatar", nameAr: "قطر", nameEn: "Qatar", owner: "ai", pop: 3, army: 20, income: 440, provinces: ["الدوحة"], restrictionAr: "ثروة اقتصادية عالية وعدد سكان صغير.", restrictionEn: "High wealth with small population." },
      { id: "kuwait", nameAr: "الكويت", nameEn: "Kuwait", owner: "ai", pop: 4, army: 22, income: 390, provinces: ["الكويت"], restrictionAr: "دخل نفطي مرتفع وحماية حدودية.", restrictionEn: "High oil income and border protection." },
      { id: "oman", nameAr: "عُمان", nameEn: "Oman", owner: "ai", pop: 5, army: 24, income: 260, provinces: ["مسقط"], restrictionAr: "استقرار إقليمي وموقع بحري مهم.", restrictionEn: "Regional stability and key sea route." },
      { id: "yemen", nameAr: "اليمن", nameEn: "Yemen", owner: "ai", pop: 34, army: 28, income: 150, provinces: ["صنعاء", "عدن"], restrictionAr: "تضاريس وعرة ترفع تكلفة الهجوم البري.", restrictionEn: "Rugged terrain raises ground attack cost." },
      { id: "iran", nameAr: "إيران", nameEn: "Iran", owner: "ai", pop: 89, army: 54, income: 275, provinces: ["طهران", "أصفهان"], restrictionAr: "قيد اقتصادي: دخل أقل لكن دفاعات قوية.", restrictionEn: "Economic limit; strong defenses." },
      { id: "libya", nameAr: "ليبيا", nameEn: "Libya", owner: "ai", pop: 7, army: 25, income: 250, provinces: ["طرابلس", "بنغازي"], restrictionAr: "مساحة واسعة ونفط يحتاج لتوحيد الإدارة.", restrictionEn: "Wide land and oil needing unified rule." },
      { id: "tunisia", nameAr: "تونس", nameEn: "Tunisia", owner: "ai", pop: 12, army: 22, income: 190, provinces: ["تونس"], restrictionAr: "اقتصاد متوسط وتركيز على التنمية.", restrictionEn: "Moderate economy focused on development." },
      { id: "algeria", nameAr: "الجزائر", nameEn: "Algeria", owner: "ai", pop: 46, army: 52, income: 330, provinces: ["الجزائر", "وهران"], restrictionAr: "مساحة كبيرة وجيش دفاعي قوي.", restrictionEn: "Large territory and strong defense." },
      { id: "morocco", nameAr: "المغرب", nameEn: "Morocco", owner: "ai", pop: 38, army: 44, income: 280, provinces: ["الرباط", "الدار البيضاء"], restrictionAr: "قوة إقليمية متوازنة في شمال غرب أفريقيا.", restrictionEn: "Balanced regional power in NW Africa." },
      { id: "sudan", nameAr: "السودان", nameEn: "Sudan", owner: "ai", pop: 48, army: 33, income: 170, provinces: ["الخرطوم"], restrictionAr: "موارد زراعية واسعة وتحتاج استقراراً.", restrictionEn: "Wide farm potential needing stability." },

      // أفريقيا
      { id: "ethiopia", nameAr: "إثيوبيا", nameEn: "Ethiopia", owner: "ai", pop: 126, army: 45, income: 210, provinces: ["أديس أبابا"], restrictionAr: "سكان كثر ومرتفعات دفاعية.", restrictionEn: "Large population and highland defense." },
      { id: "nigeria", nameAr: "نيجيريا", nameEn: "Nigeria", owner: "ai", pop: 224, army: 46, income: 300, provinces: ["أبوجا", "لاغوس"], restrictionAr: "أكبر سكان في أفريقيا مع تحديات بنية تحتية.", restrictionEn: "Largest African population; infra limits." },
      { id: "south_africa", nameAr: "جنوب أفريقيا", nameEn: "South Africa", owner: "ai", pop: 60, army: 38, income: 320, provinces: ["بريتوريا", "كيب تاون"], restrictionAr: "اقتصاد صناعي جيد في جنوب القارة.", restrictionEn: "Solid industrial economy in southern Africa." },
      { id: "kenya", nameAr: "كينيا", nameEn: "Kenya", owner: "ai", pop: 55, army: 27, income: 215, provinces: ["نيروبي"], restrictionAr: "نمو اقتصادي تدريجي في شرق أفريقيا.", restrictionEn: "Steady growth in East Africa." },
      { id: "ghana", nameAr: "غانا", nameEn: "Ghana", owner: "ai", pop: 34, army: 20, income: 185, provinces: ["أكرا"], restrictionAr: "موارد طبيعية واستقرار نسبي.", restrictionEn: "Natural resources and relative stability." },

      // أوروبا
      { id: "usa", nameAr: "الولايات المتحدة", nameEn: "United States", owner: "ai", pop: 336, army: 95, income: 760, provinces: ["واشنطن", "تكساس", "كاليفورنيا"], restrictionAr: "قيد كبرى الدول: إرسال القوات للخارج مكلف ويحتاج تحالفات.", restrictionEn: "Superpower rule: overseas war is costly." },
      { id: "russia", nameAr: "روسيا", nameEn: "Russia", owner: "ai", pop: 144, army: 82, income: 420, provinces: ["موسكو", "سيبيريا"], restrictionAr: "قيد استنزاف: هجوم قوي واستنزاف مرتفع في الأدوار الطويلة.", restrictionEn: "Attrition rule: strong offense, higher drain." },
      { id: "germany", nameAr: "ألمانيا", nameEn: "Germany", owner: "ai", pop: 84, army: 32, income: 520, provinces: ["برلين", "بافاريا"], restrictionAr: "قيد عسكري: التجنيد محدود في الدور الواحد رغم الاقتصاد القوي.", restrictionEn: "Military rule: capped recruitment per turn." },
      { id: "france", nameAr: "فرنسا", nameEn: "France", owner: "ai", pop: 68, army: 46, income: 450, provinces: ["باريس", "ليون"], restrictionAr: "قيد دبلوماسي: تفضل التحالفات قبل الصدام المباشر.", restrictionEn: "Diplomatic rule: favors alliances first." },
      { id: "uk", nameAr: "بريطانيا", nameEn: "United Kingdom", owner: "ai", pop: 68, army: 43, income: 440, provinces: ["لندن", "إسكتلندا"], restrictionAr: "قيد بحري: تركيز على الممرات والبحار.", restrictionEn: "Naval rule: focuses on sea routes." },
      { id: "italy", nameAr: "إيطاليا", nameEn: "Italy", owner: "ai", pop: 59, army: 37, income: 390, provinces: ["روما", "ميلانو"], restrictionAr: "اقتصاد أوروبي متوسط ودفاع ساحلي.", restrictionEn: "Moderate EU economy and coastal defense." },
      { id: "spain", nameAr: "إسبانيا", nameEn: "Spain", owner: "ai", pop: 48, army: 34, income: 350, provinces: ["مدريد", "برشلونة"], restrictionAr: "توازن اقتصادي ودفاعي في غرب المتوسط.", restrictionEn: "Balanced economy in western Mediterranean." },
      { id: "ukraine", nameAr: "أوكرانيا", nameEn: "Ukraine", owner: "ai", pop: 37, army: 50, income: 210, provinces: ["كييف"], restrictionAr: "حالة استنفار دفاعي عالٍ.", restrictionEn: "High defensive readiness." },
      { id: "poland", nameAr: "بولندا", nameEn: "Poland", owner: "ai", pop: 38, army: 44, income: 310, provinces: ["وارسو"], restrictionAr: "تعزيز عسكري سريع في وسط أوروبا.", restrictionEn: "Rapid military buildup in central Europe." },

      // آسيا
      { id: "china", nameAr: "الصين", nameEn: "China", owner: "ai", pop: 1410, army: 90, income: 700, provinces: ["بكين", "شنغهاي", "قوانغدونغ"], restrictionAr: "قيد التوازن: إنتاج ضخم وتجنب الحروب المبكرة المباشرة.", restrictionEn: "Balance rule: huge industry, avoids early wars." },
      { id: "india", nameAr: "الهند", nameEn: "India", owner: "ai", pop: 1428, army: 76, income: 510, provinces: ["نيودلهي", "مومباي"], restrictionAr: "قوة بشرية هائلة وتنمية اقتصادية متصاعدة.", restrictionEn: "Massive population and rising economy." },
      { id: "pakistan", nameAr: "باكستان", nameEn: "Pakistan", owner: "ai", pop: 240, army: 53, income: 220, provinces: ["إسلام آباد", "البنجاب"], restrictionAr: "جيش كبير مقارنة بالميزانية المتاحة.", restrictionEn: "Large military relative to budget." },
      { id: "indonesia", nameAr: "إندونيسيا", nameEn: "Indonesia", owner: "ai", pop: 277, army: 45, income: 340, provinces: ["جاكرتا", "سومطرة"], restrictionAr: "أرخبيل واسع يتطلب إدارة بحرية وتنموية.", restrictionEn: "Wide archipelago needing maritime management." },
      { id: "japan", nameAr: "اليابان", nameEn: "Japan", owner: "ai", pop: 124, army: 35, income: 560, provinces: ["طوكيو", "أوساكا"], restrictionAr: "قيد عسكري: تكنولوجيا واقتصاد عالٍ مع قيود عسكرية.", restrictionEn: "Military rule: high tech/economy, capped army." },
      { id: "south_korea", nameAr: "كوريا الجنوبية", nameEn: "South Korea", owner: "ai", pop: 52, army: 47, income: 460, provinces: ["سول"], restrictionAr: "تقدم صناعي ودفاعي متطور.", restrictionEn: "Advanced industry and defense." },
      { id: "malaysia", nameAr: "ماليزيا", nameEn: "Malaysia", owner: "ai", pop: 34, army: 26, income: 270, provinces: ["كوالالمبور"], restrictionAr: "اقتصاد تجاري نشط في جنوب شرق آسيا.", restrictionEn: "Active trade economy in SE Asia." },

      // الأمريكتين وأوقيانوسيا
      { id: "brazil", nameAr: "البرازيل", nameEn: "Brazil", owner: "ai", pop: 216, army: 40, income: 320, provinces: ["برازيليا", "ساو باولو"], restrictionAr: "قيد جغرافي: مساحة واسعة تحتاج استثماراً.", restrictionEn: "Geographic rule: vast land needing investment." },
      { id: "canada", nameAr: "كندا", nameEn: "Canada", owner: "ai", pop: 40, army: 28, income: 420, provinces: ["أوتاوا", "تورونتو"], restrictionAr: "موارد طبيعية واقتصاد مستقر.", restrictionEn: "Natural resources and stable economy." },
      { id: "mexico", nameAr: "المكسيك", nameEn: "Mexico", owner: "ai", pop: 129, army: 35, income: 300, provinces: ["مكسيكو سيتي"], restrictionAr: "سكان كثر واقتصاد إقليمي مهم.", restrictionEn: "Large population and key regional economy." },
      { id: "argentina", nameAr: "الأرجنتين", nameEn: "Argentina", owner: "ai", pop: 46, army: 27, income: 230, provinces: ["بوينس آيرس"], restrictionAr: "موارد زراعية وتحديات تضخم اقتصادي.", restrictionEn: "Agri wealth with economic inflation limits." },
      { id: "australia", nameAr: "أستراليا", nameEn: "Australia", owner: "ai", pop: 26, army: 31, income: 410, provinces: ["كانبرا", "سيدني"], restrictionAr: "عزل جغرافي بحري واقتصاد قوي.", restrictionEn: "Maritime isolation and strong economy." }
    ]
  },

  "1914": {
    titleAr: "خريطة 1914 — الإمبراطوريات وبداية القرن العشرين",
    titleEn: "1914 Era Map — Empires & Early 20th Century",
    countries: [
      { id: "ottoman_1914", nameAr: "الدولة العثمانية", nameEn: "Ottoman Empire", owner: "p1", pop: 25, army: 52, income: 270, provinces: ["الأناضول", "الشام وفلسطين", "الحجاز"], restrictionAr: "إمبراطورية ممتدة؛ تحتاج لتقسيم المقاطعات وضبط الإدارة.", restrictionEn: "Wide empire; needs province splits for stability." },
      { id: "egypt_1914", nameAr: "مصر (1914)", nameEn: "Egypt (1914)", owner: "ai", pop: 12, army: 24, income: 185, provinces: ["الدلتا", "الصعيد"], restrictionAr: "قيد السيادة: مقيدة خارجياً وتحتاج تنمية تدريجية.", restrictionEn: "Sovereignty limit: gradual internal growth." },
      { id: "german_1914", nameAr: "الإمبراطورية الألمانية", nameEn: "German Empire", owner: "ai", pop: 67, army: 78, income: 480, provinces: ["برلين", "الراين"], restrictionAr: "جيش قوي وضغط جبهات متعددة في أوروبا.", restrictionEn: "Strong army; multi-front European pressure." },
      { id: "russian_1914", nameAr: "الإمبراطورية الروسية", nameEn: "Russian Empire", owner: "ai", pop: 170, army: 82, income: 350, provinces: ["بتروغراد", "موسكو", "أوكرانيا"], restrictionAr: "عدد سكان كبير لكن التحديث الاقتصادي أبطأ.", restrictionEn: "Huge manpower; slower modernization." },
      { id: "british_1914", nameAr: "الإمبراطورية البريطانية", nameEn: "British Empire", owner: "ai", pop: 410, army: 85, income: 680, provinces: ["لندن", "الهند", "مصر والسودان"], restrictionAr: "قيد التوسع العالمي: مستعمرات تتطلب حماية مستمرة.", restrictionEn: "Global reach rule: many territories to guard." },
      { id: "french_1914", nameAr: "فرنسا (1914)", nameEn: "France (1914)", owner: "ai", pop: 40, army: 66, income: 390, provinces: ["باريس", "الشمال الشرقي"], restrictionAr: "دفاع حصين وتركيز على الحدود الأوروبية.", restrictionEn: "Strong defense on European borders." },
      { id: "austria_1914", nameAr: "الإمبراطورية النمساوية المجرية", nameEn: "Austria-Hungary", owner: "ai", pop: 52, army: 60, income: 330, provinces: ["فيينا", "بودابست"], restrictionAr: "تنوع قوميات يتطلب إدارة متوازنة للمقاطعات.", restrictionEn: "Diverse regions requiring balanced rule." },
      { id: "usa_1914", nameAr: "الولايات المتحدة (1914)", nameEn: "USA (1914)", owner: "ai", pop: 98, army: 45, income: 540, provinces: ["واشنطن", "نيويورك"], restrictionAr: "قيد العزلة: تميل للحياد في بداية الحرب.", restrictionEn: "Isolation rule: favors neutrality early on." },
      { id: "japan_1914", nameAr: "إمبراطورية اليابان (1914)", nameEn: "Empire of Japan (1914)", owner: "ai", pop: 53, army: 48, income: 290, provinces: ["طوكيو", "كوريا"], restrictionAr: "توسع بحري وإقليمي في شرق آسيا.", restrictionEn: "Naval and regional expansion in East Asia." }
    ]
  },

  "1939": {
    titleAr: "خريطة 1939 — عشية الحرب العالمية الثانية",
    titleEn: "1939 Era Map — Eve of WWII",
    countries: [
      { id: "egypt_1939", nameAr: "المملكة المصرية (1939)", nameEn: "Kingdom of Egypt (1939)", owner: "p1", pop: 16, army: 30, income: 220, provinces: ["القاهرة", "الإسكندرية"], restrictionAr: "موقع استراتيجي مهم وتحتاج لتقوية الدفاع.", restrictionEn: "Strategic location needing stronger defense." },
      { id: "palestine_1939", nameAr: "فلسطين (1939)", nameEn: "Palestine (1939)", owner: "ai", pop: 2, army: 22, income: 160, provinces: ["القدس", "يافا وحيفا"], restrictionAr: "منطقة محورية في شرق المتوسط.", restrictionEn: "Key eastern Mediterranean territory." },
      { id: "germany_1939", nameAr: "ألمانيا (1939)", nameEn: "Germany (1939)", owner: "ai", pop: 79, army: 88, income: 560, provinces: ["برلين", "ميونخ"], restrictionAr: "تعبئة عسكرية عالية وهجوم سريع لكن مواردها محدودة في الحرب الطويلة.", restrictionEn: "High mobilization; limited long-war resources." },
      { id: "ussr_1939", nameAr: "الاتحاد السوفيتي (1939)", nameEn: "Soviet Union (1939)", owner: "ai", pop: 170, army: 90, income: 470, provinces: ["موسكو", "لينينغراد", "كييف"], restrictionAr: "عمق جغرافي ضخم وقوة صناعية وعسكرية كبيرة.", restrictionEn: "Vast depth and major industrial/military power." },
      { id: "uk_1939", nameAr: "بريطانيا (1939)", nameEn: "United Kingdom (1939)", owner: "ai", pop: 48, army: 62, income: 520, provinces: ["لندن", "الهند"], restrictionAr: "قوة بحرية وجوية وتحتاج حماية خطوط الإمداد.", restrictionEn: "Naval/air power needing supply line defense." },
      { id: "usa_1939", nameAr: "الولايات المتحدة (1939)", nameEn: "USA (1939)", owner: "ai", pop: 131, army: 55, income: 670, provinces: ["واشنطن", "كاليفورنيا"], restrictionAr: "إنتاج صناعي هائل يتصاعد تدريجياً مع الزمن.", restrictionEn: "Massive industrial output scaling over time." }
    ]
  }
};
      // دفعة ثانية من الدول (أوروبا وآسيا وأفريقيا والأمريكتين)
      { id: "netherlands", nameAr: "هولندا", nameEn: "Netherlands", owner: "ai", pop: 18, army: 26, income: 410, provinces: ["أمستردام"], restrictionAr: "اقتصاد تجاري وميناء بحري رئيسي.", restrictionEn: "Trade economy and major sea port." },
      { id: "belgium", nameAr: "بلجيكا", nameEn: "Belgium", owner: "ai", pop: 12, army: 20, income: 340, provinces: ["بروكسل"], restrictionAr: "موقع مركزي في أوروبا وميزانية متوازنة.", restrictionEn: "Central EU location and balanced budget." },
      { id: "switzerland", nameAr: "سويسرا", nameEn: "Switzerland", owner: "ai", pop: 9, army: 28, income: 470, provinces: ["برن", "زيورخ"], restrictionAr: "قيد الحياد: تميل للدفاع والحياد ما لم تُستفز.", restrictionEn: "Neutrality rule: favors defense unless provoked." },
      { id: "austria", nameAr: "النمسا", nameEn: "Austria", owner: "ai", pop: 9, army: 19, income: 330, provinces: ["فيينا"], restrictionAr: "استقرار اقتصادي وتضاريس جبلية.", restrictionEn: "Economic stability and alpine terrain." },
      { id: "sweden", nameAr: "السويد", nameEn: "Sweden", owner: "ai", pop: 11, army: 29, income: 380, provinces: ["ستوكهولم"], restrictionAr: "صناعة متطورة ودفاع شمالي منظم.", restrictionEn: "Advanced industry and organized defense." },
      { id: "norway", nameAr: "النرويج", nameEn: "Norway", owner: "ai", pop: 6, army: 22, income: 420, provinces: ["أوسلو"], restrictionAr: "موارد طاقة عالية وسواحل طويلة.", restrictionEn: "High energy wealth and long coastline." },
      { id: "finland", nameAr: "فنلندا", nameEn: "Finland", owner: "ai", pop: 6, army: 31, income: 310, provinces: ["هلسنكي"], restrictionAr: "دفاع حدودي قوي وشتاء قاسٍ.", restrictionEn: "Strong border defense and harsh winter." },
      { id: "denmark", nameAr: "الدنمارك", nameEn: "Denmark", owner: "ai", pop: 6, army: 18, income: 350, provinces: ["كوبنهاغن"], restrictionAr: "اقتصاد بحري وتجاري مستقر.", restrictionEn: "Stable maritime trade economy." },
      { id: "greece", nameAr: "اليونان", nameEn: "Greece", owner: "ai", pop: 10, army: 33, income: 240, provinces: ["أثينا"], restrictionAr: "جزر وممرات بحرية في شرق المتوسط.", restrictionEn: "Islands and sea lanes in East Med." },
      { id: "portugal", nameAr: "البرتغال", nameEn: "Portugal", owner: "ai", pop: 10, army: 21, income: 250, provinces: ["لشبونة"], restrictionAr: "موقع أطلسي واقتصاد متوسط.", restrictionEn: "Atlantic position and moderate economy." },
      { id: "romania", nameAr: "رومانيا", nameEn: "Romania", owner: "ai", pop: 19, army: 30, income: 230, provinces: ["بوخارست"], restrictionAr: "زراعة وطاقة وموقع في شرق أوروبا.", restrictionEn: "Agriculture, energy, and East EU position." },
      { id: "czechia", nameAr: "التشيك", nameEn: "Czechia", owner: "ai", pop: 11, army: 22, income: 270, provinces: ["براغ"], restrictionAr: "صناعة خفيفة وهندسية جيدة.", restrictionEn: "Solid engineering and light industry." },
      { id: "hungary", nameAr: "المجر", nameEn: "Hungary", owner: "ai", pop: 10, army: 21, income: 215, provinces: ["بودابست"], restrictionAr: "اقتصاد متوسط وموقع وسط أوروبا.", restrictionEn: "Moderate economy in Central Europe." },
      { id: "serbia", nameAr: "صربيا", nameEn: "Serbia", owner: "ai", pop: 7, army: 24, income: 185, provinces: ["بلغراد"], restrictionAr: "توازن إقليمي في البلقان.", restrictionEn: "Regional balance in the Balkans." },
      { id: "belarus", nameAr: "بيلاروسيا", nameEn: "Belarus", owner: "ai", pop: 9, army: 27, income: 175, provinces: ["مينسك"], restrictionAr: "ارتباط إقليمي قوي ودفاع بري.", restrictionEn: "Strong regional ties and land defense." },

      { id: "thailand", nameAr: "تايلاند", nameEn: "Thailand", owner: "ai", pop: 72, army: 37, income: 310, provinces: ["بانكوك"], restrictionAr: "مركز تجاري وسياحي في جنوب شرق آسيا.", restrictionEn: "Trade and tourism hub in SE Asia." },
      { id: "vietnam", nameAr: "فيتنام", nameEn: "Vietnam", owner: "ai", pop: 100, army: 46, income: 280, provinces: ["هانوي", "هو تشي منه"], restrictionAr: "قوة بشرية شابة ونمو صناعي سريع.", restrictionEn: "Young workforce and fast industrial growth." },
      { id: "philippines", nameAr: "الفلبين", nameEn: "Philippines", owner: "ai", pop: 117, army: 29, income: 250, provinces: ["مانيلا"], restrictionAr: "أرخبيل جزر يتطلب تأميناً بحرياً.", restrictionEn: "Island nation needing maritime security." },
      { id: "bangladesh", nameAr: "بنغلاديش", nameEn: "Bangladesh", owner: "ai", pop: 173, army: 32, income: 210, provinces: ["دكا"], restrictionAr: "كثافة سكانية عالية جداً وصناعة نسيج.", restrictionEn: "Very high density and textile industry." },
      { id: "kazakhstan", nameAr: "كازاخستان", nameEn: "Kazakhstan", owner: "ai", pop: 20, army: 28, income: 260, provinces: ["أستانا", "ألماتي"], restrictionAr: "مساحة شاسعة وموارد طاقة ومعادن.", restrictionEn: "Vast area with energy and mineral wealth." },
      { id: "uzbekistan", nameAr: "أوزبكستان", nameEn: "Uzbekistan", owner: "ai", pop: 36, army: 26, income: 190, provinces: ["طشقند"], restrictionAr: "أكبر سكان في آسيا الوسطى.", restrictionEn: "Largest population in Central Asia." },
      { id: "afghanistan", nameAr: "أفغانستان", nameEn: "Afghanistan", owner: "ai", pop: 42, army: 34, income: 120, provinces: ["كابول"], restrictionAr: "جبال وعرة تجعل الغزو البري صعباً جداً.", restrictionEn: "Rugged mountains make invasion very hard." },
      { id: "sri_lanka", nameAr: "سريلانكا", nameEn: "Sri Lanka", owner: "ai", pop: 22, army: 19, income: 155, provinces: ["كولومبو"], restrictionAr: "جزيرة في المحيط الهندي وممر ملاحي.", restrictionEn: "Indian Ocean island and sea lane." },
      { id: "myanmar", nameAr: "ميانمار", nameEn: "Myanmar", owner: "ai", pop: 55, army: 35, income: 165, provinces: ["نايبيداو", "يانغون"], restrictionAr: "موارد طبيعية وتحديات إدارة داخلية.", restrictionEn: "Natural resources; internal rule limits." },
      { id: "nepal", nameAr: "نيبال", nameEn: "Nepal", owner: "ai", pop: 31, army: 18, income: 135, provinces: ["كاتماندو"], restrictionAr: "مرتفعات جبلية عالية بين دولتين كبيرتين.", restrictionEn: "High mountains between two major powers." },

      { id: "dr_congo", nameAr: "الكونغو الديمقراطية", nameEn: "DR Congo", owner: "ai", pop: 105, army: 26, income: 175, provinces: ["كينشاسا"], restrictionAr: "معادن نادرة وغابات كثيفة.", restrictionEn: "Rare minerals and dense forests." },
      { id: "tanzania", nameAr: "تنزانيا", nameEn: "Tanzania", owner: "ai", pop: 67, army: 24, income: 180, provinces: ["دودوما", "دار السلام"], restrictionAr: "استقرار نسبي وموارد طبيعية وسياحية.", restrictionEn: "Relative stability and natural wealth." },
      { id: "uganda", nameAr: "أوغندا", nameEn: "Uganda", owner: "ai", pop: 49, army: 22, income: 160, provinces: ["كمبالا"], restrictionAr: "نمو سكاني سريع وزراعة خصبة.", restrictionEn: "Fast population growth and fertile land." },
      { id: "angola", nameAr: "أنغولا", nameEn: "Angola", owner: "ai", pop: 37, army: 27, income: 225, provinces: ["لواندا"], restrictionAr: "إنتاج نفطي جيد في جنوب غرب أفريقيا.", restrictionEn: "Solid oil output in SW Africa." },
      { id: "mozambique", nameAr: "موزمبيق", nameEn: "Mozambique", owner: "ai", pop: 34, army: 19, income: 150, provinces: ["مابوتو"], restrictionAr: "ساحل طويل وموارد غاز طبيعي.", restrictionEn: "Long coast and natural gas resources." },
      { id: "cameroon", nameAr: "الكاميرون", nameEn: "Cameroon", owner: "ai", pop: 29, army: 21, income: 170, provinces: ["ياوندي", "دوال
      // دفعة ثالثة: إكمال القائمة لتتجاوز 130 دولة
      { id: "ireland", nameAr: "أيرلندا", nameEn: "Ireland", owner: "ai", pop: 5, army: 17, income: 430, provinces: ["دبلن"], restrictionAr: "اقتصاد متقدم وموقع أطلسي غربي.", restrictionEn: "Advanced economy and western Atlantic spot." },
      { id: "slovakia", nameAr: "سلوفاكيا", nameEn: "Slovakia", owner: "ai", pop: 5, army: 18, income: 220, provinces: ["براتيسلافا"], restrictionAr: "صناعة سيارات وهندسة في وسط أوروبا.", restrictionEn: "Auto and engineering industry in Central EU." },
      { id: "croatia", nameAr: "كرواتيا", nameEn: "Croatia", owner: "ai", pop: 4, army: 19, income: 235, provinces: ["زغرب"], restrictionAr: "ساحل أدرياتيكي وسياحة وتنمية إقليمية.", restrictionEn: "Adriatic coast, tourism, and regional growth." },
      { id: "bulgaria", nameAr: "بلغاريا", nameEn: "Bulgaria", owner: "ai", pop: 7, army: 21, income: 205, provinces: ["صوفيا"], restrictionAr: "موقع على البحر الأسود واقتصاد متوسط.", restrictionEn: "Black Sea position and moderate economy." },
      { id: "lithuania", nameAr: "ليتوانيا", nameEn: "Lithuania", owner: "ai", pop: 3, army: 18, income: 215, provinces: ["فيلنيوس"], restrictionAr: "دولة بلطيقية بتركيز دفاعي وأمني.", restrictionEn: "Baltic state with security focus." },
      { id: "latvia", nameAr: "لاتفيا", nameEn: "Latvia", owner: "ai", pop: 2, army: 16, income: 190, provinces: ["ريغا"], restrictionAr: "ميناء بلطيقي واقتصاد أوروبي صغير.", restrictionEn: "Baltic port and small EU economy." },
      { id: "estonia", nameAr: "إستونيا", nameEn: "Estonia", owner: "ai", pop: 1, army: 17, income: 210, provinces: ["تالين"], restrictionAr: "رقمنة متقدمة ودفاع حدودي شمالي.", restrictionEn: "High digitalization and northern defense." },
      { id: "slovenia", nameAr: "سلوفينيا", nameEn: "Slovenia", owner: "ai", pop: 2, army: 16, income: 230, provinces: ["ليوبليانا"], restrictionAr: "جبال الألب واستقرار اقتصادي مرتفع.", restrictionEn: "Alpine terrain and high stability." },
      { id: "moldova", nameAr: "مولدوفا", nameEn: "Moldova", owner: "ai", pop: 3, army: 14, income: 145, provinces: ["كيشيناو"], restrictionAr: "زراعة وموارد محدودة في شرق أوروبا.", restrictionEn: "Agriculture and limited resources in East EU." },
      { id: "albania", nameAr: "ألبانيا", nameEn: "Albania", owner: "ai", pop: 3, army: 16, income: 160, provinces: ["تيرانا"], restrictionAr: "ساحل أدرياتيكي وموارد معدنية وسياحية.", restrictionEn: "Adriatic coast; mining and tourism." },

      { id: "georgia", nameAr: "جورجيا", nameEn: "Georgia", owner: "ai", pop: 4, army: 20, income: 185, provinces: ["تبليسي"], restrictionAr: "ممر بين القوقاز والبحر الأسود وتضاريس جبلية.", restrictionEn: "Caucasus/Black Sea corridor; mountain terrain." },
      { id: "armenia", nameAr: "أرمينيا", nameEn: "Armenia", owner: "ai", pop: 3, army: 21, income: 165, provinces: ["يريفان"], restrictionAr: "مرتفعات في القوقاز وحساسيات حدودية.", restrictionEn: "Caucasus highlands and border sensitivity." },
      { id: "azerbaijan", nameAr: "أذربيجان", nameEn: "Azerbaijan", owner: "ai", pop: 10, army: 32, income: 275, provinces: ["باكو"], restrictionAr: "موارد نفط وغاز على بحر قزوين.", restrictionEn: "Oil and gas wealth on the Caspian Sea." },
      { id: "kyrgyzstan", nameAr: "قيرغيزستان", nameEn: "Kyrgyzstan", owner: "ai", pop: 7, army: 17, income: 140, provinces: ["بيشكيك"], restrictionAr: "سلاسل جبلية وموارد مائية وطاقة.", restrictionEn: "Mountain ranges and water/energy resources." },
      { id: "tajikistan", nameAr: "طاجيكستان", nameEn: "Tajikistan", owner: "ai", pop: 10, army: 18, income: 135, provinces: ["دوشنبه"], restrictionAr: "تضاريس جبلية عالية وطاقة كهرومائية.", restrictionEn: "High mountains and hydro power." },
      { id: "turkmenistan", nameAr: "تركمانستان", nameEn: "Turkmenistan", owner: "ai", pop: 6, army: 22, income: 240, provinces: ["عشق آباد"], restrictionAr: "احتياطيات غاز طبيعي كبيرة.", restrictionEn: "Large natural gas reserves." },
      { id: "mongolia", nameAr: "منغوليا", nameEn: "Mongolia", owner: "ai", pop: 3, army: 19, income: 175, provinces: ["أولان باتور"], restrictionAr: "سهوب شاسعة وتعدين بين قوتين كبيرتين.", restrictionEn: "Vast steppes and mining between giants." },
      { id: "cambodia", nameAr: "كمبوديا", nameEn: "Cambodia", owner: "ai", pop: 17, army: 22, income: 165, provinces: ["بنوم بنه"], restrictionAr: "زراعة ونمو اقتصادي في جنوب شرق آسيا.", restrictionEn: "Agriculture and growth in SE Asia." },
      { id: "laos", nameAr: "لاوس", nameEn: "Laos", owner: "ai", pop: 8, army: 18, income: 150, provinces: ["فيينتيان"], restrictionAr: "طاقة كهرومائية وغابات ودولة حبيسة.", restrictionEn: "Hydro power, forests, landlocked." },
      { id: "brunei", nameAr: "بروناي", nameEn: "Brunei", owner: "ai", pop: 1, army: 15, income: 260, provinces: ["بندر سري بيغاوان"], restrictionAr: "دخل نفطي مرتفع ومساحة صغيرة.", restrictionEn: "High oil income and small size." },

      { id: "mauritania", nameAr: "موريتانيا", nameEn: "Mauritania", owner: "ai", pop: 5, army: 19, income: 160, provinces: ["نواكشوط"], restrictionAr: "تعدين الحديد وساحل أطلسي وصحراء واسعة.", restrictionEn: "Iron mining, Atlantic coast, wide desert." },
      { id: "mali", nameAr: "مالي", nameEn: "Mali", owner: "ai", pop: 23, army: 22, income: 145, provinces: ["باماكو"], restrictionAr: "موارد ذهبية ومساحة واسعة في غرب أفريقيا.", restrictionEn: "Gold resources and wide West Africa land." },
      { id: "niger", nameAr: "النيجر", nameEn: "Niger", owner: "ai", pop: 27, army: 20, income: 140, provinces: ["نيامي"], restrictionAr: "موارد طبيعية وتحديات جغرافية ومناخية.", restrictionEn: "Natural resources; climate and land limits." },
      { id: "chad", nameAr: "تشاد", nameEn: "Chad", owner: "ai", pop: 18, army: 23, income: 145, provinces: ["نجامينا"], restrictionAr: "موقع وسط أفريقيا وموارد نفطية وزراعية.", restrictionEn: "Central Africa spot; oil and agriculture." },
      { id: "burkina_faso", nameAr: "بوركينا فاسو", nameEn: "Burkina Faso", owner: "ai", pop: 23, army: 19, income: 140, provinces: ["واغادوغو"], restrictionAr: "تعدين الذهب والزراعة في غرب أفريقيا.", restrictionEn: "Gold mining and farming in West Africa." },
      { id: "guinea", nameAr: "غينيا", nameEn: "Guinea", owner: "ai", pop: 14, army: 18, income: 155, provinces: ["كوناكري"], restrictionAr: "احتياطيات كبيرة من البوكسيت والمعادن.", restrictionEn: "Large bauxite and mineral reserves." },
      { id: "sierra_leone", nameAr: "سيراليون", nameEn: "Sierra Leone", owner: "ai", pop: 9, army: 15, income: 130, provinces: ["فريتاون"], restrictionAr: "ساحل غربي وموارد معدنية وزراعية.", restrictionEn: "West coast with mineral and farm wealth." },
      { id: "liberia", nameAr: "ليبيريا", nameEn: "Liberia", owner: "ai", pop: 5, army: 14, income: 130, provinces: ["مونروفيا"], restrictionAr: "موارد غابية وبحرية في غرب أفريقيا.", restrictionEn: "Forest and maritime resources in West Africa." },
      { id: "togo", nameAr: "توغو", nameEn: "Togo", owner: "ai", pop: 9, army: 15, income: 135, provinces: ["لومي"], restrictionAr: "ميناء بحري صغير ونشاط تجاري إقليمي.", restrictionEn: "Small sea port and regional trade." },
      { id: "benin", nameAr: "بنين", nameEn: "Benin", owner: "ai", pop: 14, army: 16, income: 145, provinces: ["بورتو نوفو", "كوتونو"], restrictionAr: "زراعة وممر تجاري في خليج غينيا.", restrictionEn: "Agriculture and Gulf of Guinea trade route." },

      { id: "cameroon_2", nameAr: "الكونغو", nameEn: "Republic of the Congo", owner: "ai", pop: 6, army: 17, income: 175, provinces: ["برازافيل"], restrictionAr: "نفط وغابات استوائية في وسط أفريقيا.", restrictionEn: "Oil and rainforests in Central Africa." },
      { id: "gabon", nameAr: "الغابون", nameEn: "Gabon", owner: "ai", pop: 2, army: 16, income: 210, provinces: ["ليبرفيل"], restrictionAr: "دخل جيد نسبياً من النفط والأخشاب.", restrictionEn: "Decent income from oil and timber." },
      { id: "namibia", nameAr: "ناميبيا", nameEn: "Namibia", owner: "ai", pop: 3, army: 18, income: 205, provinces: ["ويندهوك"], restrictionAr: "تعدين ومعادن وساحل أطلسي جنوبي.", restrictionEn: "Mining, minerals, and SW Atlantic coast." },
      { id: "botswana", nameAr: "بوتسوانا", nameEn: "Botswana", owner: "ai", pop: 3, army: 17, income: 230, provinces: ["غابورون"], restrictionAr: "استقرار اقتصادي وتعدين الماس.", restrictionEn: "Economic stability and diamond mining." },
      { id: "madagascar", nameAr: "مدغشقر", nameEn: "Madagascar", owner: "ai", pop: 30, army: 19, income: 150, provinces: ["أنتاناناريفو"], restrictionAr: "جزيرة كبيرة في المحيط الهندي وتنوع بيئي.", restrictionEn: "Large Indian Ocean island with rich ecology." },
      { id: "mauritius", nameAr: "موريشيوس", nameEn: "Mauritius", owner: "ai", pop: 1, army: 13, income: 220, provinces: ["بورت لويس"], restrictionAr: "اقتصاد خدمات وسياحة جزري.", restrictionEn: "Island services and tourism economy." },

      { id: "panama", nameAr: "بنما", nameEn: "Panama", owner: "ai", pop: 4, army: 16, income: 280, provinces: ["بنما سيتي"], restrictionAr: "ممر ملاحي عالمي حساس واستراتيجي.", restrictionEn: "Sensitive, strategic global canal route." },
      { id: "costa_rica", nameAr: "كوستاريكا", nameEn: "Costa Rica", owner: "ai", pop: 5, army: 14, income: 235, provinces: ["سان خوسيه"], restrictionAr: "استقرار بيئي وسياحي في أمريكا الوسطى.", restrictionEn: "Eco and tourism stability in Central America." },
      { id: "dominican_rep", nameAr: "جمهورية الدومينيكان", nameEn: "Dominican Republic", owner: "ai", pop: 11, army: 21, income: 215, provinces: ["سانتو دومينغو"], restrictionAr: "سياحة وزراعة ونمو اقتصادي في الكاريبي.", restrictionEn: "Caribbean tourism, farming, and growth." },
      { id: "jamaica", nameAr: "جامايكا", nameEn: "Jamaica", owner: "ai", pop: 3, army: 14, income: 170, provinces: ["كينغستون"], restrictionAr: "جزيرة كاريبية وسياحة وموارد معدنية.", restrictionEn: "Caribbean island with tourism and minerals." }
