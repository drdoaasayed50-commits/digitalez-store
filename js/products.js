window.STRIPE_PAYMENT_LINKS = {
  // ضع هنا رابط الدفع الموحد من Stripe لكل فئة سعرية
  // وفي إعدادات Stripe (After payment -> Redirect to) ضع: https://digitalez.uk/success.html?paid=1
  singleProduct: "https://buy.stripe.com/fZu00kg1G5Ci8AD9Ez5Vu1L", // أي منتج فردي ($7)
  nicheBundle: "https://buy.stripe.com/9B6aEYcPu7Kq18b5oj5Vu1M",   // أي باقة تخصص 6 في 1 ($19)
  masterBundle: "https://buy.stripe.com/3cI8wQ16MaWCeZ11835Vu1N"   // الباقة الماسية الشاملة ($45)
};

// 24 High-Demand Digital Products (6 per Niche) + 5 High-Value Bundles
// Affordable impulse-buy pricing ($5 - $11) + Massive Bundle Savings (55% - 75% OFF)

window.STORE_PRODUCTS = [
  // ==========================================
  // NICHE 1: AI & AUTOMATION (6 PRODUCTS)
  // ==========================================
  {
    id: "ai-prompt-vault-pro",
    category: "ai",
    badge: { ar: "الأكثر مبيعاً • PDF", en: "Bestseller • PDF" },
    title: {
      ar: "خزنة أوامر الذكاء الاصطناعي: +200 برومبت احترافي للأعمال والتسويق",
      en: "The AI Prompt Vault: 200+ Battle-Tested Prompts for Business & Marketing"
    },
    hook: {
      ar: "توقف عن إضاعة ساعات في تجربة أوامر عشوائية — انسخ الأوامر التي يستخدمها المحترفون واحصل على نتائج دقيقة من أول محاولة.",
      en: "Stop guessing what to type. Copy-paste proven frameworks that turn AI into your fastest team member."
    },
    description: {
      ar: "دليل عملي شامل يضم أكثر من 200 برومبت مصنفة بدقة لكتابة الإعلانات، تحليل المنافسين، بناء خطط الإطلاق، وتلخيص الاجتماعات باستخدام أطر CO-STAR و RACE.",
      en: "A comprehensive prompt engineering vault with 200+ categorized prompts for ad copy, competitor teardown, launch roadmaps, and executive summaries using CO-STAR & RACE."
    },
    features: {
      ar: [
        "+200 أمر جاهز للنسخ واللصق (ChatGPT / Claude / Gemini)",
        "شرح عملي لإطاري CO-STAR و RACE بالخطوات",
        "قوالب أوامر متخصصة للمبيعات، المحتوى، وخدمة العملاء",
        "نسخة عربية وإنجليزية بصيغة PDF عالية الجودة"
      ],
      en: [
        "200+ copy-paste prompts (ChatGPT / Claude / Gemini)",
        "Step-by-step CO-STAR & RACE prompt frameworks",
        "Dedicated prompt packs for sales, content & support",
        "Bilingual AR & EN high-resolution PDF editions"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 214,
    image: "assets/images/covers/ai-prompt-vault-pro.png",
    downloads: { ar: "downloads/ai-prompt-vault-pro-ar.pdf", en: "downloads/ai-prompt-vault-pro-en.pdf" }
  },
  {
    id: "ai-automation-workflows",
    category: "ai",
    badge: { ar: "أتمتة ذكية • PDF", en: "Automation • PDF" },
    title: {
      ar: "دليل أتمتة الأعمال بدون كود: 15 تدفق عمل جاهز عبر Make و n8n",
      en: "No-Code AI Automation Blueprint: 15 Ready Workflows for Make & n8n"
    },
    hook: {
      ar: "وفّر 12 ساعة أسبوعياً عبر ربط نماذج الذكاء الاصطناعي ببريدك، متجرك، وجداولك تلقائياً بدون كتابة سطر كود واحد.",
      en: "Save 12+ hours every week by connecting AI to your inbox, CRM, and store—zero coding required."
    },
    description: {
      ar: "مخططات تفصيلية لـ 15 أتمتة عملية: الرد التلقائي على العملاء، تلخيص الفواتير، نشر المحتوى المجدول، وتنبيهات المبيعات الفورية.",
      en: "Step-by-step blueprints for 15 high-ROI automations: smart lead replies, invoice extraction, content scheduling, and instant sales alerts."
    },
    features: {
      ar: [
        "15 مخطط أتمتة مشروح خطوة بخطوة",
        "ربط Google Sheets و Gmail و Stripe مع الذكاء الاصطناعي",
        "قوالب هيكلة Webhook و JSON جاهزة للتعديل",
        "حساب العائد الزمني (ROI) لكل أتمتة"
      ],
      en: [
        "15 step-by-step no-code automation blueprints",
        "Connect Gmail, Sheets, Stripe & AI models",
        "Ready-to-adapt JSON & Webhook structures",
        "Time-saved ROI calculator framework"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 142,
    image: "assets/images/covers/ai-automation-workflows.png",
    downloads: { ar: "downloads/ai-automation-workflows-ar.pdf", en: "downloads/ai-automation-workflows-en.pdf" }
  },
  {
    id: "ai-content-factory",
    category: "ai",
    badge: { ar: "صناعة المحتوى • PDF", en: "Content AI • PDF" },
    title: {
      ar: "مصنع المحتوى بالذكاء الاصطناعي: نظام إنتاج 30 منشوراً وفيديو في ساعة",
      en: "The AI Content Factory: Produce 30 Days of Viral Posts & Scripts in 60 Minutes"
    },
    hook: {
      ar: "حول فكرة واحدة إلى 30 قطعة محتوى متوافقة مع خوارزميات إنستغرام، تيك توك، ولينكدإن بنبرة صوتك الخاصة.",
      en: "Turn one core idea into 30 platform-native posts, carousels, and Reels scripts in your exact brand voice."
    },
    description: {
      ar: "نظام متكامل لتدريب الذكاء الاصطناعي على أسلوبك في الكتابة وتوليد سكريبتات ريلز، ثريدات X، ومنشورات Carousel عالية التفاعل.",
      en: "A repeatable workflow to train AI on your tone of voice and batch-generate Reels scripts, X threads, and high-retention carousels."
    },
    features: {
      ar: [
        "قالب تدريب الذكاء الاصطناعي على نبرة العلامة التجارية",
        "30 أمراً جاهزاً لتوليد سكريبتات الفيديو القصير",
        "نظام إعادة تدوير المقال الواحد إلى 10 منصات",
        "قائمة فحص لجعل النص يبدو بشرياً 100%"
      ],
      en: [
        "Brand Voice Calibration prompt template",
        "30 short-form video & Reels script generators",
        "1-to-10 content repurposing matrix",
        "Humanizer editing checklist"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.8",
    reviewsCount: 118,
    image: "assets/images/covers/ai-content-factory.png",
    downloads: { ar: "downloads/ai-content-factory-ar.pdf", en: "downloads/ai-content-factory-en.pdf" }
  },
  {
    id: "ai-ecommerce-assistant",
    category: "ai",
    badge: { ar: "التجارة الإلكترونية • PDF", en: "E-Commerce AI • PDF" },
    title: {
      ar: "مساعد المتاجر الإلكترونية بالـ AI: وصف منتجات، إعلانات، وخدمة عملاء",
      en: "AI E-Commerce Accelerator: Product Copy, Ads & Support Automation"
    },
    hook: {
      ar: "ارفع معدل تحويل متجرك عبر كتابة أوصاف منتجات مقنعة وإجابات خدمة عملاء احترافية خلال ثوانٍ.",
      en: "Boost store conversion rates with persuasive product descriptions and instant customer support macros."
    },
    description: {
      ar: "حزمة أوامر وقوالب مخصصة لأصحاب المتاجر الرقمية والتقليدية لصياغة عناوين SEO، نقاط بيع نفسية، والرد على الاعتراضات.",
      en: "Tailored prompt toolkit for online store owners: SEO product titles, benefit-driven bullets, abandoned cart emails, and objection handling."
    },
    features: {
      ar: [
        "قوالب كتابة أوصاف المنتجات عالية التحويل",
        "20 سيناريو للرد على اعتراضات العملاء واسترجاع السلات",
        "أوامر تحسين ظهور المنتجات في محركات البحث (SEO)",
        "نماذج رسائل بريد ما بعد الشراء لرفع المبيعات المتكررة"
      ],
      en: [
        "High-converting product page copy formulas",
        "20 customer objection & cart recovery scripts",
        "E-commerce SEO keyword & meta prompts",
        "Post-purchase upsell email templates"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 95,
    image: "assets/images/covers/ai-ecommerce-assistant.png",
    downloads: { ar: "downloads/ai-ecommerce-assistant-ar.pdf", en: "downloads/ai-ecommerce-assistant-en.pdf" }
  },
  {
    id: "ai-image-prompts-studio",
    category: "ai",
    badge: { ar: "توليد الصور • PDF", en: "AI Visuals • PDF" },
    title: {
      ar: "موسوعة أوامر توليد الصور الإعلانية الاحترافية (Midjourney & Gemini)",
      en: "Commercial AI Visuals Guide: 120+ Prompts for Mockups & Brand Shots"
    },
    hook: {
      ar: "صمم صوراً إعلانية وموكاب منتجات بجودة الاستوديوهات العالمية بدون مصور أو معدات باهظة.",
      en: "Generate studio-grade product mockups, hero visuals, and ad creatives without a photoshoot."
    },
    description: {
      ar: "دليل مرجعي لمصطلحات الإضاءة، العدسات، الزوايا، والخامات مع 120+ أمراً جاهزاً لتصميم أغلفة المنتجات الرقمية وصور الإعلانات.",
      en: "Complete visual prompt dictionary covering lighting, camera lenses, materials, and 120+ ready formulas for product mockups & ads."
    },
    features: {
      ar: [
        "120+ أمراً جاهزاً للمنتجات، الأغلفة، والإعلانات",
        "قاموس مصطلحات الإضاءة والزوايا السينمائية",
        "قوالب أوامر بدون نصوص مشوهة لواجهات المتاجر",
        "نصائح ضبط الأبعاد والنسب (16:9 / 4:5 / 1:1)"
      ],
      en: [
        "120+ studio mockup & ad creative prompts",
        "Lighting, lens & material keyword glossary",
        "Clean no-text prompt templates for storefronts",
        "Aspect ratio guide (16:9 / 4:5 / 1:1)"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.8",
    reviewsCount: 109,
    image: "assets/images/covers/ai-image-prompts-studio.png",
    downloads: { ar: "downloads/ai-image-prompts-studio-ar.pdf", en: "downloads/ai-image-prompts-studio-en.pdf" }
  },
  {
    id: "ai-freelancer-sop-kit",
    category: "ai",
    badge: { ar: "إنتاجية • PDF", en: "Productivity • PDF" },
    title: {
      ar: "نظام إدارة العمل الفردي بالذكاء الاصطناعي: تقارير، عقود، وإدارة وقت",
      en: "Solo Founder AI OS: Automated SOPs, Client Briefs & Daily Workflows"
    },
    hook: {
      ar: "أنجز مهام فريق كامل بمفردك عبر تحويل ملاحظاتك السريعة إلى مستندات وخطط عمل جاهزة.",
      en: "Operate like a 5-person agency by turning rough voice notes into polished SOPs, briefs, and reports."
    },
    description: {
      ar: "مجموعة أطر عمل وأوامر مخصصة للمستقلين ورواد الأعمال لإعداد التقارير الأسبوعية، تلخيص المكالمات، وبناء إجراءات التشغيل القياسية.",
      en: "Actionable AI toolkit for freelancers and solo founders: meeting-to-action-plan prompts, SOP builders, and client status report templates."
    },
    features: {
      ar: [
        "أوامر تحويل الاجتماعات إلى خطط تنفيذية",
        "قوالب بناء إجراءات التشغيل القياسية (SOPs)",
        "نظام ترتيب الأولويات اليومي باستخدام AI",
        "نماذج تقارير أداء جاهزة للإرسال للعملاء"
      ],
      en: [
        "Meeting-to-action-plan prompt workflows",
        "Standard Operating Procedure (SOP) generators",
        "AI daily prioritization & time-blocking system",
        "Client-ready weekly progress report templates"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 87,
    image: "assets/images/covers/ai-freelancer-sop-kit.png",
    downloads: { ar: "downloads/ai-freelancer-sop-kit-ar.pdf", en: "downloads/ai-freelancer-sop-kit-en.pdf" }
  },

  // ==========================================
  // NICHE 2: DIGITAL MARKETING (6 PRODUCTS)
  // ==========================================
  {
    id: "marketing-90day-playbook",
    category: "marketing",
    badge: { ar: "الأعلى تحويلاً • PDF", en: "Top Rated • PDF" },
    title: {
      ar: "خطة التسويق الرقمي الشاملة وتقويم المحتوى لـ 90 يوماً — نظام جذب العملاء",
      en: "90-Day Growth & Content Marketing Playbook + Conversion Funnel System"
    },
    hook: {
      ar: "نظام عملي متكامل يغنيك عن التشتت، من تحديد الجمهور المستهدف حتى تحويل المتابعين إلى عملاء فعليين.",
      en: "Turn inconsistent posting into a predictable customer acquisition machine in under 2 hours of setup."
    },
    description: {
      ar: "دليل تنفيذي خطوة بخطوة لبناء قمع مبيعات رقمي (TOFU / MOFU / BOFU)، مع 25 صيغة هوك إعلاني ومصفوفة نشر أسبوعية ومؤشرات الأداء.",
      en: "Step-by-step execution playbook for full-funnel digital marketing, including 25 ad hook formulas, weekly content cadence, and KPI benchmarks."
    },
    features: {
      ar: [
        "هيكلة قمع التسويق الكامل بنسبة 40/40/20",
        "25 صيغة جاهزة لهوكات عالية التحويل",
        "جدول تنفيذ أسبوعي جاهز للتطبيق الفوري",
        "دليل قياس العائد ومؤشرات (CTR / CR / CAC)"
      ],
      en: [
        "Full-funnel 40/40/20 content architecture",
        "25 proven high-CTR hook & headline templates",
        "Weekly execution calendar ready to deploy",
        "Conversion KPI benchmarks (CTR, CR, ROAS)"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 168,
    image: "assets/images/covers/marketing-90day-playbook.png",
    downloads: { ar: "downloads/marketing-90day-playbook-ar.pdf", en: "downloads/marketing-90day-playbook-en.pdf" }
  },
  {
    id: "marketing-viral-hooks-vault",
    category: "marketing",
    badge: { ar: "هوكات إعلانية • PDF", en: "Ad Hooks • PDF" },
    title: {
      ar: "بنك الهوكات الإعلانية: +100 خطاف بصري ونصي لرفع النقر والمبيعات",
      en: "The Viral Hook Bank: 100+ Scroll-Stopping Openers for Ads & Reels"
    },
    hook: {
      ar: "الثواني الثلاث الأولى تحدد نجاح إعلانك — استخدم صيغاً مجربة توقف التمرير وترفع نسبة النقر فوراً.",
      en: "The first 3 seconds decide your ROI. Use proven psychological openers that stop the scroll and drive clicks."
    },
    description: {
      ar: "مكتبة مصنفة من الهوكات النفسية (الفضول، التناقض، الأرقام، حل المشكلة) جاهزة للتعديل في الإعلانات الممولة والفيديوهات القصيرة.",
      en: "Categorized library of psychological hooks (Curiosity, Contrarian, Data-backed, Pain-point) ready for paid ads, Reels, and landing pages."
    },
    features: {
      ar: [
        "+100 هوك مصنف حسب الهدف (وعي، ثقة، بيع مباشر)",
        "هوكات مخصصة لإعلانات Meta و TikTok و Google",
        "أمثلة تطبيقية قبل وبعد التعديل",
        "صيغ دعوة لاتخاذ إجراء (CTAs) ترفع التحويل"
      ],
      en: [
        "100+ hooks sorted by Awareness, Trust & Sales",
        "Tailored openers for Meta, TikTok & YouTube Shorts",
        "Before & after rewrite examples",
        "High-converting Call-To-Action (CTA) templates"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 154,
    image: "assets/images/covers/marketing-viral-hooks-vault.png",
    downloads: { ar: "downloads/marketing-viral-hooks-vault-ar.pdf", en: "downloads/marketing-viral-hooks-vault-en.pdf" }
  },
  {
    id: "marketing-meta-tiktok-ads",
    category: "marketing",
    badge: { ar: "إعلانات ممولة • PDF", en: "Paid Ads • PDF" },
    title: {
      ar: "دليل إطلاق الحملات الممولة المربحة على Meta و TikTok بميزانيات ذكية",
      en: "Profitable Meta & TikTok Ads Blueprint: Testing, Scaling & ROAS"
    },
    hook: {
      ar: "توقف عن حرق ميزانيتك الإعلانية — تعلّم هيكلة اختبار الإعلانات ومضاعفة الحملات الرابحة بأقل تكلفة.",
      en: "Stop burning ad budget. Learn the exact creative testing structure to find winners and scale profitably."
    },
    description: {
      ar: "منهجية عملية لهيكلة الحملات (CBO مقابل ABO)، اختبار 3×3 للكرييتف، قراءة الأرقام وتشخيص ضعف التحويل خطوة بخطوة.",
      en: "Practical paid media guide covering CBO vs ABO setup, 3x3 creative testing matrix, pixel troubleshooting, and scaling rules."
    },
    features: {
      ar: [
        "هيكلة اختبار الإعلانات بميزانية صغيرة",
        "شجرة قرارات: متى توقف الإعلان ومتى تضاعف الميزانية؟",
        "قائمة فحص صفحة الهبوط لرفع معدل التحويل",
        "جدول متابعة تكلفة النقرة والاكتساب (CPC / CPA)"
      ],
      en: [
        "Low-budget creative testing architecture",
        "Kill vs. Scale decision tree framework",
        "Landing page conversion optimization checklist",
        "CPC, CTR & ROAS diagnostic scorecard"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.8",
    reviewsCount: 92,
    image: "assets/images/covers/marketing-meta-tiktok-ads.png",
    downloads: { ar: "downloads/marketing-meta-tiktok-ads-ar.pdf", en: "downloads/marketing-meta-tiktok-ads-en.pdf" }
  },
  {
    id: "marketing-email-sequences",
    category: "marketing",
    badge: { ar: "بريد إلكتروني • PDF", en: "Email Marketing • PDF" },
    title: {
      ar: "حزمة سلاسل البريد الإلكتروني الآلية: ترحيب، إقناع، واسترجاع المبيعات",
      en: "Automated Email Sequences Pack: Welcome, Launch & Cart Recovery"
    },
    hook: {
      ar: "حوّل المشتركين الجدد إلى مشترين تلقائياً عبر 12 قالب بريد إلكتروني مكتوب بعناية وجاهز للنسخ.",
      en: "Turn new subscribers into paying customers on autopilot with 12 ready-to-send email templates."
    },
    description: {
      ar: "12 رسالة بريد إلكتروني احترافية تغطي سلسلة الترحيب، إطلاق منتج جديد، استرجاع السلات المتروكة، وتنشيط العملاء الخاملين.",
      en: "12 proven email copy templates covering Welcome sequences, 5-day product launches, abandoned cart recovery, and win-back flows."
    },
    features: {
      ar: [
        "12 قالب بريد إلكتروني جاهز للتعبئة والإرسال",
        "عناوين بريد (Subject Lines) بنسبة فتح تتجاوز 40%",
        "توقيت الإرسال المثالي لكل سلسلة آلية",
        "نصوص مخصصة لبيع المنتجات الرقمية والخدمات"
      ],
      en: [
        "12 fill-in-the-blank email templates",
        "High-open-rate Subject Line swipe file",
        "Exact automation timing & delay map",
        "Tailored for digital products & SaaS"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 83,
    image: "assets/images/covers/marketing-email-sequences.png",
    downloads: { ar: "downloads/marketing-email-sequences-ar.pdf", en: "downloads/marketing-email-sequences-en.pdf" }
  },
  {
    id: "marketing-seo-traffic-kit",
    category: "marketing",
    badge: { ar: "زيارات مجانية • PDF", en: "SEO Growth • PDF" },
    title: {
      ar: "دليل تصدر نتائج البحث (SEO) وجذب زيارات مجانية مستدامة لمتجرك",
      en: "Modern SEO & Organic Traffic Checklist for Digital Stores"
    },
    hook: {
      ar: "اجعل عملاءك يجدون منتجاتك على جوجل مجاناً كل يوم بدون الاعتماد الكلي على الإعلانات الممولة.",
      en: "Get consistent, free buyer-intent traffic from Google without relying 100% on paid ads."
    },
    description: {
      ar: "خطة عملية للبحث عن الكلمات المفتاحية الشرائية، تحسين صفحات المنتجات، بناء الروابط الداخلية، وتسريع الأرشفة.",
      en: "Actionable SEO playbook: buyer-intent keyword research, product page optimization, internal linking, and Core Web Vitals."
    },
    features: {
      ar: [
        "طريقة اقتناص الكلمات المفتاحية ذات المنافسة المنخفضة",
        "قائمة فحص SEO لصفحات المنتجات والمقالات",
        "قوالب كتابة العناوين والأوصاف (Meta Tags)",
        "خطة محتوى أسبوعية لجلب زيارات مستهدفة"
      ],
      en: [
        "Low-competition buyer keyword discovery method",
        "On-page SEO audit checklist for product pages",
        "High-CTR Meta Title & Description templates",
        "Weekly organic traffic content roadmap"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.8",
    reviewsCount: 74,
    image: "assets/images/covers/marketing-seo-traffic-kit.png",
    downloads: { ar: "downloads/marketing-seo-traffic-kit-ar.pdf", en: "downloads/marketing-seo-traffic-kit-en.pdf" }
  },
  {
    id: "marketing-landing-page-cro",
    category: "marketing",
    badge: { ar: "تحسين التحويل • PDF", en: "CRO Blueprint • PDF" },
    title: {
      ar: "تشريح صفحة الهبوط عالية التحويل: 9 أقسام تضاعف مبيعاتك فوراً",
      en: "High-Converting Landing Page Anatomy: 9 Sections That Sell"
    },
    hook: {
      ar: "اعرف لماذا يغادر الزوار صفحتك بدون شراء — وأصلح العناصر الـ 9 التي ترفع المبيعات خلال ساعة.",
      en: "Discover why visitors bounce without buying—and fix the 9 conversion blocks in under an hour."
    },
    description: {
      ar: "دليل بصري وهيكلي لبناء صفحات الهبوط وصفحات المنتجات الرقمية، من الهوك العلوي حتى قسم الأسئلة الشائعة وضمان الشراء.",
      en: "Visual & copywriting wireframe for digital product landing pages: Above-the-fold Hero, Social Proof, Value Stack, and Risk Reversal."
    },
    features: {
      ar: [
        "هيكل صفحة الهبوط المثالي من 9 أقسام متسلسلة",
        "صياغة قسم القيمة (Value Stack) لعرض السعر بذكاء",
        "قائمة فحص الجوال والسرعة قبل إطلاق الإعلان",
        "أمثلة حية لرفع معدل التحويل من 1% إلى 4%"
      ],
      en: [
        "Complete 9-section landing page wireframe",
        "Value Stack & Price Anchoring copy formulas",
        "Mobile UX & speed pre-launch checklist",
        "Tactics to lift conversion rate from 1% to 4%"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 101,
    image: "assets/images/covers/marketing-landing-page-cro.png",
    downloads: { ar: "downloads/marketing-landing-page-cro-ar.pdf", en: "downloads/marketing-landing-page-cro-en.pdf" }
  },

  // ==========================================
  // NICHE 3: DESIGN & BRANDING (6 PRODUCTS)
  // ==========================================
  {
    id: "brand-design-kit-pro",
    category: "design",
    badge: { ar: "جديد 2026 • PDF", en: "New 2026 • PDF" },
    title: {
      ar: "حزمة الهوية البصرية السريعة: لوحات ألوان، خطوط، ومقاسات السوشيال",
      en: "Modern Brand Kit & Social Media Design System (Color, Type & Specs)"
    },
    hook: {
      ar: "صمّم حضورك الرقمي كالوكالات الكبرى خلال دقائق — بدون خبرة مسبقة في التصميم.",
      en: "Agency-grade visual consistency in minutes—no senior designer required."
    },
    description: {
      ar: "نظام هوية بصرية عملي يضم 12 لوحة ألوان عصرية برموز Hex، أفضل ثنائيات الخطوط العربية والإنجليزية، ومقاسات جميع المنصات.",
      en: "Complete visual identity system featuring 12 curated 60-30-10 color palettes with Hex codes, bilingual font pairings, and platform specs."
    },
    features: {
      ar: [
        "12 لوحة ألوان احترافية بقاعدة 60-30-10",
        "أفضل ثنائيات الخطوط العربية والإنجليزية للويب",
        "دليل المقاسات القياسية لجميع منصات التواصل",
        "قائمة فحص التباين وجودة التصدير"
      ],
      en: [
        "12 curated 60-30-10 color palettes with Hex codes",
        "Modern Arabic & English typography pairings",
        "Exact pixel dimensions for all social platforms",
        "Pre-export contrast & quality QA checklist"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 132,
    image: "assets/images/covers/brand-design-kit-pro.png",
    downloads: { ar: "downloads/brand-design-kit-pro-ar.pdf", en: "downloads/brand-design-kit-pro-en.pdf" }
  },
  {
    id: "design-social-carousel-system",
    category: "design",
    badge: { ar: "كاروسيل • PDF", en: "Carousels • PDF" },
    title: {
      ar: "نظام تصميم منشورات الكاروسيل (Carousel) الجذابة لإنستغرام ولينكدإن",
      en: "High-Retention Social Carousel Layouts & Visual Storytelling Kit"
    },
    hook: {
      ar: "اضمن تمرير المتابع حتى الشريحة الأخيرة عبر قوالب تخطيط بصري مجربة ترفع الحفظ والمشاركة.",
      en: "Keep readers swiping to the final slide with proven visual hierarchy and pacing layouts."
    },
    description: {
      ar: "دليل هيكلة الكاروسيل من 7 إلى 10 شرائح: تصميم الغلاف الصادم، توزيع النصوص، الأسهم البصرية، وشريحة الـ CTA النهائية.",
      en: "Structural guide for 7-to-10 slide carousels: scroll-stopping cover layouts, text density rules, visual flow cues, and closing CTA slides."
    },
    features: {
      ar: [
        "8 هياكل كاروسيل جاهزة للتطبيق على Canva و Figma",
        "قواعد توزيع المساحات البيضاء وحجم الخطوط",
        "أفكار أغلفة ترفع نسبة النقر والحفظ (Saves)",
        "مقاسات 1080×1350 و 1080×1080 مضبوطة بدقة"
      ],
      en: [
        "8 carousel layout blueprints for Canva & Figma",
        "Whitespace & mobile readability typography rules",
        "High-save cover slide visual formulas",
        "Pixel-perfect 4:5 and 1:1 grid specifications"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.8",
    reviewsCount: 98,
    image: "assets/images/covers/design-social-carousel-system.png",
    downloads: { ar: "downloads/design-social-carousel-system-ar.pdf", en: "downloads/design-social-carousel-system-en.pdf" }
  },
  {
    id: "design-ui-ux-checklist",
    category: "design",
    badge: { ar: "واجهات المواقع • PDF", en: "UI/UX Pro • PDF" },
    title: {
      ar: "دليل تصميم واجهات المتاجر والتطبيقات العصرية (UI/UX Design System)",
      en: "Modern UI/UX Design System: Spacing, Cards, Glassmorphism & Dark Mode"
    },
    hook: {
      ar: "حوّل أي موقع أو متجر عادي إلى واجهة فاخرة تبني الثقة الفورية باستخدام نظام الـ 8px والقواعد الحديثة.",
      en: "Elevate any web app or storefront into a luxury digital experience using the 8px grid and modern dark UI rules."
    },
    description: {
      ar: "مرجع هندسي لمصممي الواجهات والمطورين: نظام المسافات 8px، تصميم البطاقات، الظلال، التباين، وتجربة المستخدم ثنائية اللغة RTL/LTR.",
      en: "Practical UI/UX reference for designers & devs: 8px spacing scale, card elevation, glassmorphism, contrast ratios, and RTL/LTR layouts."
    },
    features: {
      ar: [
        "نظام المسافات والخطوط المرن (8px Grid & Type Scale)",
        "قواعد تصميم الوضع الليلي الفاخر (Dark Mode UI)",
        "معايير تجربة المستخدم العربية والإنجليزية (RTL/LTR)",
        "قائمة فحص جاهزية التصميم قبل التسليم للمبرمج"
      ],
      en: [
        "8px spacing system & responsive type scale",
        "Luxury Dark Mode & glassmorphism recipes",
        "Bilingual RTL/LTR layout mirroring guidelines",
        "Developer handoff QA checklist"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 115,
    image: "assets/images/covers/design-ui-ux-checklist.png",
    downloads: { ar: "downloads/design-ui-ux-checklist-ar.pdf", en: "downloads/design-ui-ux-checklist-en.pdf" }
  },
  {
    id: "design-canva-shortcuts-pack",
    category: "design",
    badge: { ar: "Canva Pro • PDF", en: "Canva Guide • PDF" },
    title: {
      ar: "دليل احتراف Canva السريع: أسرار التنسيق، العناصر المخفية، والاختصارات",
      en: "Canva Speed-Design Playbook: Secret Keywords, Shortcuts & Brand Kits"
    },
    hook: {
      ar: "أنجز تصاميمك في ربع الوقت المعتاد عبر مكتبة كلمات البحث السرية للعناصر والاختصارات الاحترافية.",
      en: "Design 4x faster using secret element search keywords, layout grids, and pro Canva shortcuts."
    },
    description: {
      ar: "دليل عملي يجمع أشهر كلمات البحث المخفية في Canva لإيجاد أيقونات وخلفيات 3D نظيفة، مع اختصارات لوحة المفاتيح وطريقة بناء Brand Kit.",
      en: "Practical Canva accelerator featuring 80+ secret element search keywords for 3D icons & gradients, keyboard shortcuts, and Brand Kit setup."
    },
    features: {
      ar: [
        "+80 كلمة بحث سرية لعناصر وأيقونات 3D نظيفة",
        "أهم اختصارات لوحة المفاتيح لتسريع العمل",
        "طريقة توحيد الهوية البصرية في كل التصاميم",
        "إعدادات التصدير الصحيحة للويب والطباعة"
      ],
      en: [
        "80+ secret element keywords for clean 3D assets",
        "Essential keyboard shortcuts for 4x speed",
        "Setting up a reusable Brand Kit in 10 minutes",
        "Web vs. Print export settings guide"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.8",
    reviewsCount: 144,
    image: "assets/images/covers/design-canva-shortcuts-pack.png",
    downloads: { ar: "downloads/design-canva-shortcuts-pack-ar.pdf", en: "downloads/design-canva-shortcuts-pack-en.pdf" }
  },
  {
    id: "design-ebook-pdf-formatter",
    category: "design",
    badge: { ar: "كتب رقمية • PDF", en: "eBook Design • PDF" },
    title: {
      ar: "دليل تصميم الكتب الرقمية والملفات التفاعلية (PDF) الجاهزة للبيع",
      en: "Digital Product & eBook Layout Guide: Design PDFs People Love to Buy"
    },
    hook: {
      ar: "اجعل ملفات الـ PDF التي تبيعها تبدو كمنشورات عالمية فاخرة ترفع قيمة منتجك وسعره في عين العميل.",
      en: "Make your PDFs look like premium publications that justify higher perceived value and zero refunds."
    },
    description: {
      ar: "قواعد تنسيق الصفحات A4/Letter، تصميم الغلاف الاحترافي، تنسيق الجداول والصناديق، وإضافة الروابط التفاعلية داخل ملفات PDF.",
      en: "Page layout architecture for A4/Letter digital guides: cover anatomy, callout boxes, scannable tables, and interactive clickable links."
    },
    features: {
      ar: [
        "تشريح غلاف الكتاب الرقمي الجاذب للأنظار",
        "قواعد الهوامش، التباعد، وتنسيق الجداول",
        "إدراج الروابط التفاعلية والفهارس الذكية",
        "خطوات ضغط حجم الـ PDF مع الحفاظ على الدقة"
      ],
      en: [
        "High-converting digital cover anatomy",
        "Margin, hierarchy & scannable table rules",
        "Adding clickable TOCs and CTA buttons inside PDFs",
        "Compression without losing crisp vector quality"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 79,
    image: "assets/images/covers/design-ebook-pdf-formatter.png",
    downloads: { ar: "downloads/design-ebook-pdf-formatter-ar.pdf", en: "downloads/design-ebook-pdf-formatter-en.pdf" }
  },
  {
    id: "design-ad-creative-playbook",
    category: "design",
    badge: { ar: "تصميم إعلاني • PDF", en: "Ad Creatives • PDF" },
    title: {
      ar: "أسرار تصميم البنرات والصور الإعلانية التي تجبر العين على التوقف",
      en: "High-CTR Ad Creative Playbook: Layouts, Contrast & Visual Hooks"
    },
    hook: {
      ar: "ارفع نسبة النقر على إعلاناتك عبر 6 قوالب بصرية مجربة للبنرات الثابتة وصور المنتجات.",
      en: "Boost your ad click-through rate with 6 proven static banner layouts and visual contrast formulas."
    },
    description: {
      ar: "تحليل بصري لأنماط الإعلانات الأعلى أداءً (المقارنة، المميزات، الشهادات، والـ Mockup) مع قواعد كتابة النص داخل التصميم.",
      en: "Visual breakdown of top-performing static ad formats (Us vs. Them, Feature Callout, Social Proof, Mockup Spotlight) and text-to-image ratios."
    },
    features: {
      ar: [
        "6 أنماط تصميم إعلاني عالية التحويل",
        "قواعد قراءة النص على شاشات الجوال الصغيرة",
        "توظيف الألوان المتضادة لجذب الانتباه",
        "توزيع العناصر حسب نقطة التركيز البصري"
      ],
      en: [
        "6 proven high-converting static ad layouts",
        "Mobile-first typography & contrast rules",
        "Color psychology for action buttons & badges",
        "Z-pattern & F-pattern visual hierarchy"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.8",
    reviewsCount: 67,
    image: "assets/images/covers/design-ad-creative-playbook.png",
    downloads: { ar: "downloads/design-ad-creative-playbook-ar.pdf", en: "downloads/design-ad-creative-playbook-en.pdf" }
  },

  // ==========================================
  // NICHE 4: BUSINESS TEMPLATES (6 PRODUCTS)
  // ==========================================
  {
    id: "business-os-templates",
    category: "business",
    badge: { ar: "حزمة شاملة • PDF", en: "Business OS • PDF" },
    title: {
      ar: "نظام إدارة الأعمال والمشاريع: فواتير، عروض أسعار، وتتبع التدفق النقدي",
      en: "All-in-One Freelancer & Small Business OS: Proposals, Invoices & Cashflow"
    },
    hook: {
      ar: "أدر مشروعك باحترافية من اليوم الأول، وتابع أرباحك ومصروفاتك وفواتيرك في منظومة واحدة واضحة.",
      en: "Look professional, close clients faster, and know your exact profit margins at a glance."
    },
    description: {
      ar: "حزمة أساسية لأصحاب المشاريع والمستقلين تضم هيكل عرض السعر، نموذج الفاتورة القياسي، وجدول متابعة التدفق النقدي بقاعدة 50/30/20.",
      en: "Core operations toolkit for founders and freelancers: 4-step proposal blueprint, invoice checklist, cashflow variance tracker, and 50/30/20 profit rule."
    },
    features: {
      ar: [
        "هيكل عرض السعر الاحترافي لإغلاق الصفقات",
        "نموذج الفاتورة القياسية الجاهزة للدفع الإلكتروني",
        "جدول متابعة التدفق النقدي وصافي الربح الشهري",
        "قاعدة 50/30/20 لتوزيع أرباح المشاريع الرقمية"
      ],
      en: [
        "4-step high-closing client proposal blueprint",
        "Standard invoice checklist & payment terms",
        "Monthly cashflow & net margin tracker",
        "50/30/20 profit allocation framework"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "5.0",
    reviewsCount: 184,
    image: "assets/images/covers/business-os-templates.png",
    downloads: { ar: "downloads/business-os-templates-ar.pdf", en: "downloads/business-os-templates-en.pdf" }
  },
  {
    id: "business-winning-proposals",
    category: "business",
    badge: { ar: "إغلاق صفقات • PDF", en: "Sales Proposals • PDF" },
    title: {
      ar: "نماذج عروض الأسعار الاحترافية (Proposals) التي تقنع العميل بالموافقة فوراً",
      en: "Winning Client Proposal Templates: Close Higher-Ticket Deals Faster"
    },
    hook: {
      ar: "لا تخسر عميلاً بسبب عرض سعر ممل — قدم عرضاً يبرز القيمة والعائد قبل السعر واجعل الموافقة سهلة.",
      en: "Stop losing leads to boring PDFs. Present ROI and tiered packages that make saying 'Yes' effortless."
    },
    description: {
      ar: "قوالب عروض أسعار جاهزة للخدمات الرقمية والتسويق والتصميم والبرمجة، مع تسعير الباقات الثلاث وبنود حماية نطاق العمل.",
      en: "Ready-to-customize proposal templates for agencies and freelancers featuring 3-tier pricing tables, scope boundaries, and payment milestones."
    },
    features: {
      ar: [
        "3 قوالب عروض أسعار كاملة قابلة للتعديل",
        "استراتيجية الباقات الثلاث (Good / Better / Best)",
        "بنود حماية نطاق العمل ومنع الطلبات المجانية الإضافية",
        "نصوص رسائل متابعة العميل بعد إرسال العرض"
      ],
      en: [
        "3 complete client proposal structures",
        "3-tier anchoring pricing strategy",
        "Scope-creep protection clauses",
        "Follow-up email scripts to close pending deals"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 121,
    image: "assets/images/covers/business-winning-proposals.png",
    downloads: { ar: "downloads/business-winning-proposals-ar.pdf", en: "downloads/business-winning-proposals-en.pdf" }
  },
  {
    id: "business-finance-cashflow-kit",
    category: "business",
    badge: { ar: "محاسبة ومالية • PDF", en: "Finance Kit • PDF" },
    title: {
      ar: "دليل الإدارة المالية والتسعير الذكي للمشاريع الصغيرة والمتاجر الرقمية",
      en: "Small Business Finance & Smart Pricing Playbook (Margins & Runway)"
    },
    hook: {
      ar: "توقف عن التسعير العشوائي — احسب هامش ربحك الحقيقي، نقطة التعادل، وميزانية النمو بدقة.",
      en: "Stop guessing your prices. Calculate true net margins, break-even points, and monthly cash runway."
    },
    description: {
      ar: "معادلات التسعير المبني على القيمة، جداول تتبع الإيرادات والمصروفات، وحساب تكلفة الاستحواذ مقارنة بقيمة العميل الدائمة (LTV).",
      en: "Value-based pricing formulas, monthly P&L tracking templates, CAC vs LTV calculator rules, and tax reserve planning."
    },
    features: {
      ar: [
        "حاسبة نقطة التعادل وهامش الربح الصافي",
        "نماذج تسعير المنتجات الرقمية والباقات",
        "جدول مراقبة الاشتراكات والمصروفات التشغيلية",
        "دليل التوازن بين الضرائب والاحتياطي النقدي"
      ],
      en: [
        "Break-even & net profit margin formulas",
        "Digital product & bundle pricing models",
        "SaaS & operational expense audit sheet",
        "Tax & emergency reserve allocation guide"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.8",
    reviewsCount: 89,
    image: "assets/images/covers/business-finance-cashflow-kit.png",
    downloads: { ar: "downloads/business-finance-cashflow-kit-ar.pdf", en: "downloads/business-finance-cashflow-kit-en.pdf" }
  },
  {
    id: "business-client-contracts-pack",
    category: "business",
    badge: { ar: "عقود واتفاقيات • PDF", en: "Contracts • PDF" },
    title: {
      ar: "حزمة نماذج العقود واتفاقيات العمل والسرية للمستقلين والوكالات",
      en: "Freelancer & Agency Service Agreement + NDA Templates Pack"
    },
    hook: {
      ar: "احمِ حقوقك المالية والملكية الفكرية بعقود واضحة ومهنية تضمن حصولك على مستحقاتك في وقتها.",
      en: "Protect your time, IP, and payments with clear, professional service agreements and NDAs."
    },
    description: {
      ar: "نماذج اتفاقيات تقديم خدمات، اتفاقية عدم إفصاح (NDA)، وبنود تعديل النطاق ومواعيد السداد المصاغة بلغة واضحة للطرفين.",
      en: "Clean, readable templates for Master Service Agreements, NDAs, IP transfer upon final payment, and late-fee terms."
    },
    features: {
      ar: [
        "نموذج عقد تقديم خدمات رقمية واستشارات",
        "نموذج اتفاقية حفظ سرية المعلومات (NDA)",
        "بنود الدفع المرحلي وتسليم الملكية الفكرية",
        "ملحق تعديل نطاق العمل (Change Request)"
      ],
      en: [
        "Digital Services Agreement template",
        "Mutual Non-Disclosure Agreement (NDA)",
        "Milestone payment & IP ownership clauses",
        "Scope Change Request addendum"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 106,
    image: "assets/images/covers/business-client-contracts-pack.png",
    downloads: { ar: "downloads/business-client-contracts-pack-ar.pdf", en: "downloads/business-client-contracts-pack-en.pdf" }
  },
  {
    id: "business-kpi-okr-planner",
    category: "business",
    badge: { ar: "تخطيط ربع سنوي • PDF", en: "OKRs & KPIs • PDF" },
    title: {
      ar: "مخطط الأهداف الربع سنوي (OKRs) ولوحة متابعة مؤشرات الأداء",
      en: "Quarterly OKR Planner & Executive KPI Scorecard (90-Day Focus)"
    },
    hook: {
      ar: "حوّل أفكارك الكبيرة إلى أهداف أسبوعية قابلة للقياس وتوقف عن إضاعة الوقت في مهام لا تدر دخلاً.",
      en: "Turn big annual goals into measurable weekly sprints and eliminate low-impact busywork."
    },
    description: {
      ar: "نظام تخطيط عملي لـ 90 يوماً يربط الأهداف الاستراتيجية بالنتائج الرئيسية والمراجعة الأسبوعية السريعة.",
      en: "90-day execution planner connecting top-level Objectives to Key Results, weekly sprint scorecards, and Friday review rituals."
    },
    features: {
      ar: [
        "إطار تحديد الأهداف والنتائج الرئيسية (OKRs)",
        "نموذج المراجعة الأسبوعية (15 دقيقة كل جمعة)",
        "لوحة تتبع أهم 5 مؤشرات نمو للمشروع",
        "صفحة تخطيط الأولويات اليومية القابلة للطباعة"
      ],
      en: [
        "Objectives & Key Results (OKR) mapping sheet",
        "15-minute Friday review & reset template",
        "Top-5 business growth KPI scorecard",
        "Printable weekly sprint planner"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.8",
    reviewsCount: 73,
    image: "assets/images/covers/business-kpi-okr-planner.png",
    downloads: { ar: "downloads/business-kpi-okr-planner-ar.pdf", en: "downloads/business-kpi-okr-planner-en.pdf" }
  },
  {
    id: "business-launch-roadmap-kit",
    category: "business",
    badge: { ar: "إطلاق المشاريع • PDF", en: "Launch Kit • PDF" },
    title: {
      ar: "خارطة طريق إطلاق المشروع الرقمي من الفكرة حتى أول 100 عميل",
      en: "Digital Product Launch Roadmap: From Zero to Your First 100 Customers"
    },
    hook: {
      ar: "خطة عملية واضحة في 30 خطوة لتأسيس متجرك الرقمي، تسعير منتجاتك، وتحقيق أولى مبيعاتك بثقة.",
      en: "A clear 30-step launch checklist to validate, price, and sell your first 100 digital products."
    },
    description: {
      ar: "دليل متكامل يشمل التحقق من فكرة المنتج، إعداد صفحة البيع، ربط Stripe، وإطلاق الحملة الترويجية الأولى.",
      en: "Complete launch checklist covering market validation, offer packaging, Stripe checkout setup, and first-100-sales promotion tactics."
    },
    features: {
      ar: [
        "قائمة تحقق من 30 خطوة قبل وأثناء الإطلاق",
        "طرق اختبار الطلب على المنتج قبل بنائه بالكامل",
        "خطة تسويق أول 14 يوماً بميزانية صفرية",
        "أهم الأخطاء الشائعة التي تؤخر المبيعات الأولى"
      ],
      en: [
        "30-step pre-launch & launch day checklist",
        "Rapid offer validation framework",
        "Zero-budget 14-day traffic launch plan",
        "Common launch bottlenecks & fixes"
      ]
    },
    format: "PDF (AR + EN)",
    pages: "20+ Pages",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 119,
    image: "assets/images/covers/business-launch-roadmap-kit.png",
    downloads: { ar: "downloads/business-launch-roadmap-kit-ar.pdf", en: "downloads/business-launch-roadmap-kit-en.pdf" }
  },

  // ==========================================
  // BUNDLES (5 HIGH-VALUE DISCOUNT OFFERS)
  // ==========================================
  {
    id: "bundle-master-all-access",
    category: "bundles",
    isBundle: true,
    bundleItems: [
      "ai-prompt-vault-pro", "ai-automation-workflows", "ai-content-factory", "ai-ecommerce-assistant", "ai-image-prompts-studio", "ai-freelancer-sop-kit",
      "marketing-90day-playbook", "marketing-viral-hooks-vault", "marketing-meta-tiktok-ads", "marketing-email-sequences", "marketing-seo-traffic-kit", "marketing-landing-page-cro",
      "brand-design-kit-pro", "design-social-carousel-system", "design-ui-ux-checklist", "design-canva-shortcuts-pack", "design-ebook-pdf-formatter", "design-ad-creative-playbook",
      "business-os-templates", "business-winning-proposals", "business-finance-cashflow-kit", "business-client-contracts-pack", "business-kpi-okr-planner", "business-launch-roadmap-kit"
    ],
    badge: { ar: "العرض الأقوى • خصم 75% (24 منتجاً)", en: "BEST VALUE • 75% OFF (All 24 Products)" },
    title: {
      ar: "الباقة الماسية الشاملة: جميع المنتجات الـ 24 (48 ملف PDF عربي + إنجليزي)",
      en: "The Ultimate All-Access Master Bundle: All 24 Products (48 AR + EN PDFs)"
    },
    hook: {
      ar: "احصل على مكتبة المتجر كاملة دفعة واحدة بخصم 75% — كل أدوات الذكاء الاصطناعي، التسويق، التصميم، وإدارة الأعمال في تحميل واحد.",
      en: "Unlock the entire 24-product library at 75% OFF—every AI, Marketing, Design & Business PDF in both Arabic & English."
    },
    description: {
      ar: "أقوى عرض في المتجر: جميع المنتجات الرقمية الـ 24 (48 ملف PDF باللغتين العربية والإنجليزية) بقيمة إجمالية $182 بسعر $45 فقط مع تحديثات مجانية.",
      en: "Our highest-value offer: all 24 digital products (48 bilingual PDF editions) worth $182 individually, bundled for just $45 with instant download."
    },
    features: {
      ar: [
        "تشمل جميع التخصصات الـ 4 كاملة (24 منتجاً رقمياً)",
        "48 ملف PDF احترافي باللغتين العربية والإنجليزية",
        "توفير فوري يتجاوز $137 (خصم 75% حقيقي)",
        "رخصة استخدام تجاري وشخصي + تسليم فوري عبر Stripe"
      ],
      en: [
        "All 4 niches included (24 complete digital products)",
        "48 high-res Arabic & English PDF files",
        "Save over $137 instantly (75% OFF)",
        "Commercial & personal use + instant Stripe delivery"
      ]
    },
    format: "48 PDFs (AR + EN)",
    pages: "230+ Pages",
    priceCents: 4500,
    originalPriceCents: 18200,
    rating: "5.0",
    reviewsCount: 312,
    image: "assets/images/covers/bundle-master-all-access.png"
  },
  {
    id: "bundle-ai-mega",
    category: "bundles",
    isBundle: true,
    bundleItems: [
      "ai-prompt-vault-pro", "ai-automation-workflows", "ai-content-factory", "ai-ecommerce-assistant", "ai-image-prompts-studio", "ai-freelancer-sop-kit"
    ],
    badge: { ar: "باقة AI • وفر 55%", en: "AI Bundle • Save 55%" },
    title: {
      ar: "باقة الذكاء الاصطناعي الكاملة (6 منتجات • 12 ملف PDF عربي وإنجليزي)",
      en: "Complete AI Mastery Bundle (6 Products • 12 Bilingual PDFs)"
    },
    hook: {
      ar: "امتلك كل أدوات الأتمتة، الأوامر، صناعة المحتوى، وتوليد الصور في باقة واحدة بسعر منتجين فقط.",
      en: "Get all 6 AI vaults, automation workflows, and visual prompt guides for the price of two."
    },
    description: {
      ar: "تضم المنتجات الستة الكاملة لتخصص الذكاء الاصطناعي (أوامر الأعمال، أتمتة Make/n8n، مصنع المحتوى، مساعد المتاجر، الصور الإعلانية، ونظام المستقل).",
      en: "Includes all 6 AI niche products: Prompt Vault, No-Code Automations, Content Factory, E-Commerce AI, Visual Studio Prompts, and Solo Founder OS."
    },
    features: {
      ar: [
        "6 منتجات متخصصة في الذكاء الاصطناعي والأتمتة",
        "12 ملف PDF باللغتين العربية والإنجليزية",
        "توفير 55% مقارنة بالشراء المنفرد ($42 -> $19)"
      ],
      en: [
        "All 6 AI & Automation digital products",
        "12 bilingual AR & EN PDF files",
        "Save 55% compared to individual purchase ($42 -> $19)"
      ]
    },
    format: "12 PDFs (AR + EN)",
    pages: "57 Pages",
    priceCents: 1900,
    originalPriceCents: 4200,
    rating: "4.9",
    reviewsCount: 147,
    image: "assets/images/covers/bundle-ai-mega.png"
  },
  {
    id: "bundle-marketing-growth",
    category: "bundles",
    isBundle: true,
    bundleItems: [
      "marketing-90day-playbook", "marketing-viral-hooks-vault", "marketing-meta-tiktok-ads", "marketing-email-sequences", "marketing-seo-traffic-kit", "marketing-landing-page-cro"
    ],
    badge: { ar: "باقة التسويق • وفر 58%", en: "Marketing Bundle • Save 58%" },
    title: {
      ar: "باقة التسويق والنمو الشاملة (6 منتجات • 12 ملف PDF عربي وإنجليزي)",
      en: "Full-Funnel Marketing & Ads Growth Bundle (6 Products • 12 PDFs)"
    },
    hook: {
      ar: "من الهوك الإعلاني إلى الإعلانات الممولة وصفحة الهبوط والبريد الإلكتروني — منظومة مبيعات متكاملة.",
      en: "From viral hooks and Meta/TikTok ads to CRO landing pages and email flows—your entire growth stack."
    },
    description: {
      ar: "تشمل خطة الـ 90 يوماً، بنك الهوكات (+100 هوك)، دليل Meta و TikTok، سلاسل البريد، دليل SEO، وتشريح صفحة الهبوط عالية التحويل.",
      en: "Bundles all 6 Marketing products: 90-Day Playbook, 100+ Viral Hooks, Meta/TikTok Ads, Email Sequences, SEO Checklist, and Landing Page CRO."
    },
    features: {
      ar: [
        "6 أدلة عملية متكاملة لجذب العملاء ورفع المبيعات",
        "12 ملف PDF باللغتين العربية والإنجليزية",
        "توفير 58% مقارنة بالشراء المنفرد ($42 -> $19)"
      ],
      en: [
        "All 6 Growth & Digital Marketing playbooks",
        "12 bilingual AR & EN PDF files",
        "Save 58% compared to individual purchase ($42 -> $19)"
      ]
    },
    format: "12 PDFs (AR + EN)",
    pages: "61 Pages",
    priceCents: 1900,
    originalPriceCents: 4200,
    rating: "4.9",
    reviewsCount: 129,
    image: "assets/images/covers/bundle-marketing-growth.png"
  },
  {
    id: "bundle-design-studio",
    category: "bundles",
    isBundle: true,
    bundleItems: [
      "brand-design-kit-pro", "design-social-carousel-system", "design-ui-ux-checklist", "design-canva-shortcuts-pack", "design-ebook-pdf-formatter", "design-ad-creative-playbook"
    ],
    badge: { ar: "باقة التصميم • وفر 59%", en: "Design Bundle • Save 59%" },
    title: {
      ar: "باقة المصمم المحترف والهوية البصرية (6 منتجات • 12 ملف PDF)",
      en: "Pro Brand & UI/UX Design Studio Bundle (6 Products • 12 PDFs)"
    },
    hook: {
      ar: "صمم هويات بصرية، واجهات مواقع، كاروسيل، وإعلانات بمستوى الوكالات الإبداعية في باقة واحدة.",
      en: "Master brand kits, dark UI/UX, social carousels, Canva speed-hacks, and high-CTR ad creatives."
    },
    description: {
      ar: "تجمع كافة منتجات التصميم الـ 6: حزمة الهوية البصرية، نظام الكاروسيل، دليل UI/UX، أسرار Canva، تنسيق الكتب الرقمية، وتصميم البنرات الإعلانية.",
      en: "Includes all 6 Design products: Brand Kit, Social Carousels, UI/UX System, Canva Shortcuts, eBook Layout Guide, and Ad Creative Playbook."
    },
    features: {
      ar: [
        "6 أنظمة وأدلة تصميم شاملة للهوية والويب والسوشيال",
        "12 ملف PDF باللغتين العربية والإنجليزية",
        "توفير 59% مقارنة بالشراء المنفرد ($42 -> $19)"
      ],
      en: [
        "All 6 Design & Branding systems",
        "12 bilingual AR & EN PDF files",
        "Save 59% compared to individual purchase ($42 -> $19)"
      ]
    },
    format: "12 PDFs (AR + EN)",
    pages: "53 Pages",
    priceCents: 1900,
    originalPriceCents: 4200,
    rating: "4.9",
    reviewsCount: 108,
    image: "assets/images/covers/bundle-design-studio.png"
  },
  {
    id: "bundle-business-os",
    category: "bundles",
    isBundle: true,
    bundleItems: [
      "business-os-templates", "business-winning-proposals", "business-finance-cashflow-kit", "business-client-contracts-pack", "business-kpi-okr-planner", "business-launch-roadmap-kit"
    ],
    badge: { ar: "باقة الأعمال • وفر 58%", en: "Business Bundle • Save 58%" },
    title: {
      ar: "باقة رائد الأعمال المتكاملة: العقود، التسعير، والمالية (6 منتجات • 12 PDF)",
      en: "Founder & Agency Business OS Bundle (6 Products • 12 PDFs)"
    },
    hook: {
      ar: "كل ما تحتاجه لتأسيس وإدارة مشروعك أو وكالتك باحترافية: عروض أسعار، عقود، مالية، وخارطة إطلاق.",
      en: "Everything needed to launch and run a profitable studio: proposals, contracts, cashflow, OKRs & launch roadmap."
    },
    description: {
      ar: "تضم المنتجات الـ 6 لإدارة الأعمال: نظام الفواتير والتدفق النقدي، نماذج عروض الأسعار، الإدارة المالية، العقود و NDA، مخطط OKRs، وخارطة الإطلاق.",
      en: "All 6 Business products bundled together: Business OS, Winning Proposals, Finance & Pricing, Contracts & NDAs, OKR Planner, and Launch Roadmap."
    },
    features: {
      ar: [
        "6 حزم احترافية لإدارة العمليات والمالية والمبيعات",
        "12 ملف PDF باللغتين العربية والإنجليزية",
        "توفير 58% مقارنة بالشراء المنفرد ($42 -> $19)"
      ],
      en: [
        "All 6 Business & Finance toolkits",
        "12 bilingual AR & EN PDF files",
        "Save 58% compared to individual purchase ($42 -> $19)"
      ]
    },
    format: "12 PDFs (AR + EN)",
    pages: "59 Pages",
    priceCents: 1900,
    originalPriceCents: 4200,
    rating: "5.0",
    reviewsCount: 162,
    image: "assets/images/covers/bundle-business-os.png"
  },
  // ==========================================
  // TRAINING COURSES & PRESENTATION KITS (4 COURSES + 1 BUNDLE)
  // ==========================================
  {
    id: "course-ai-ads-mastery",
    category: "courses",
    badge: { ar: "دورة تدريبية • PDF + PPTX", en: "Training Course • PDF + PPTX" },
    title: {
      ar: "دورة إنشاء الإعلانات والفيديوهات بالذكاء الاصطناعي (حقيبة عرض 24 شريحة)",
      en: "AI Ads & Video Creation Course (24-Slide Presentation + PPTX)"
    },
    hook: {
      ar: "حقيبة عرض تقديمي متكاملة من 20 شريحة احترافية (PDF + PowerPoint) لتصميم وإطلاق إعلانات وفيديوهات AI عالية التحويل.",
      en: "A complete 24-slide presentation deck (PDF + editable PowerPoint) covering AI ad angles, hooks, visuals, and video ads."
    },
    description: {
      ar: "دورة تدريبية متكاملة في صورة عرض تقديمي 16:9 تضم 6 محاور عملية: تحديد الجمهور، توليد الزوايا الإعلانية، كتابة الهوكات، تصميم الصور، إنتاج فيديوهات AI Avatar، وقياس النتائج.",
      en: "A structured 6-module training deck (16:9) covering audience persona mapping, AI ad angles, scroll-stopping hooks, AI visuals, short-form AI video ads, and ROAS optimization."
    },
    features: {
      ar: [
        "عرض تقديمي 24 شريحة (16:9 PDF) + ملف PowerPoint (.pptx) قابل للتعديل",
        "6 محاور تدريبية + أوراق عمل + خطة 30 يوماً",
        "نسختان عربية وإنجليزية احترافيتان",
        "بوستر إعلاني جاهز + تحميل فوري مدى الحياة"
      ],
      en: [
        "24-slide 16:9 PDF presentation + editable PowerPoint (.pptx)",
        "6 structured training modules + workshops + 30-day roadmap",
        "Full Arabic & English editions included",
        "Instant lifetime download after Stripe checkout"
      ]
    },
    format: "PDF + PPTX (AR + EN)",
    pages: "24 Slides",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "5.0",
    reviewsCount: 94,
    image: "assets/images/covers/course-ai-ads-mastery.png",
    downloads: {
      ar: "downloads/course-ai-ads-mastery-ar.pdf",
      en: "downloads/course-ai-ads-mastery-en.pdf",
      pptxAr: "downloads/course-ai-ads-mastery-ar.pptx",
      pptxEn: "downloads/course-ai-ads-mastery-en.pptx"
    }
  },
  {
    id: "course-whatsapp-crm-ai",
    category: "courses",
    badge: { ar: "دورة تدريبية • PDF + PPTX", en: "Training Course • PDF + PPTX" },
    title: {
      ar: "دورة إدارة محادثات العملاء والأتمتة عبر واتساب API وCRM",
      en: "AI Customer Conversations & WhatsApp CRM Course (24-Slide Deck + PPTX)"
    },
    hook: {
      ar: "حوّل رسائل الواتساب إلى خط مبيعات مؤتمت يرد خلال ثوانٍ ويغلق الصفقات — حقيبة عرض كاملة PDF + PowerPoint.",
      en: "Turn WhatsApp inquiries into an automated AI sales pipeline—24-slide presentation deck (PDF + editable PPTX)."
    },
    description: {
      ar: "تغطي 6 محاور عملية: تحليل نية الشراء، صياغة الردود الإقناعية، أتمتة الأسئلة المتكررة 24/7، تصنيف وتوجيه المحادثات، بناء CRM المتابعة، ومؤشرات سرعة الاستجابة.",
      en: "Covers 6 actionable modules: intent analysis, persuasive AI replies, 24/7 FAQ automation, CRM tagging & routing, follow-up sequences, and response KPIs."
    },
    features: {
      ar: [
        "عرض تقديمي 24 شريحة (16:9 PDF) + ملف PowerPoint (.pptx) قابل للتعديل",
        "6 محاور عملية + قائمة تنفيذ + مؤشرات قياس الأداء",
        "نسختان عربية وإنجليزية احترافيتان",
        "تحميل فوري مباشر بعد الدفع"
      ],
      en: [
        "24-slide 16:9 PDF presentation + editable PowerPoint (.pptx)",
        "6 practical modules + execution checklist + KPI benchmarks",
        "Full Arabic & English editions included",
        "Instant lifetime download after Stripe checkout"
      ]
    },
    format: "PDF + PPTX (AR + EN)",
    pages: "24 Slides",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 81,
    image: "assets/images/covers/course-whatsapp-crm-ai.png",
    downloads: {
      ar: "downloads/course-whatsapp-crm-ai-ar.pdf",
      en: "downloads/course-whatsapp-crm-ai-en.pdf",
      pptxAr: "downloads/course-whatsapp-crm-ai-ar.pptx",
      pptxEn: "downloads/course-whatsapp-crm-ai-en.pptx"
    }
  },
  {
    id: "course-claude-business-pro",
    category: "courses",
    badge: { ar: "دورة تدريبية • PDF + PPTX", en: "Training Course • PDF + PPTX" },
    title: {
      ar: "دورة كلود (Claude) الاحترافية لتسريع الأعمال وإنتاج المشاريع",
      en: "Claude AI Pro for Business Acceleration Course (24-Slide Deck + PPTX)"
    },
    hook: {
      ar: "أتقن Claude Projects وهندسة الأوامر وتحليل التقارير وبناء الأدوات التفاعلية — عرض تقديمي 20 شريحة PDF + PPTX.",
      en: "Master Claude Projects, structured prompting, data analysis & interactive artifacts—24-slide PDF + PPTX deck."
    },
    description: {
      ar: "حقيبة تدريبية متكاملة في 6 محاور: قدرات Claude للأعمال، الأوامر الدقيقة، تخصيص المشاريع بهوية شركتك، تحليل البيانات، بناء الأدوات التفاعلية، وتوحيد إجراءات العمل SOPs.",
      en: "Complete 6-module training kit: Claude capabilities, precision XML/few-shot prompting, custom Projects, data synthesis, interactive Artifacts, and SOP automation."
    },
    features: {
      ar: [
        "عرض تقديمي 24 شريحة (16:9 PDF) + ملف PowerPoint (.pptx) قابل للتعديل",
        "6 محاور احترافية + دراسة حالة + خطة 30 يوماً",
        "نسختان عربية وإنجليزية احترافيتان",
        "تحميل فوري مباشر بعد الدفع"
      ],
      en: [
        "24-slide 16:9 PDF presentation + editable PowerPoint (.pptx)",
        "6 pro modules + case study + 30-day implementation plan",
        "Full Arabic & English editions included",
        "Instant lifetime download after Stripe checkout"
      ]
    },
    format: "PDF + PPTX (AR + EN)",
    pages: "24 Slides",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "5.0",
    reviewsCount: 112,
    image: "assets/images/covers/course-claude-business-pro.png",
    downloads: {
      ar: "downloads/course-claude-business-pro-ar.pdf",
      en: "downloads/course-claude-business-pro-en.pdf",
      pptxAr: "downloads/course-claude-business-pro-ar.pptx",
      pptxEn: "downloads/course-claude-business-pro-en.pptx"
    }
  },
  {
    id: "course-digital-marketing-seo-geo",
    category: "courses",
    badge: { ar: "دورة تدريبية • PDF + PPTX", en: "Training Course • PDF + PPTX" },
    title: {
      ar: "دورة مهارات التسويق الرقمي وصناعة المحتوى وSEO / GEO",
      en: "Modern Digital Marketing, Content & SEO/GEO Course (24-Slide Deck + PPTX)"
    },
    hook: {
      ar: "من دراسة السوق وصناعة المحتوى الفيروسي حتى تصدر جوجل (SEO) ومحركات الذكاء الاصطناعي (GEO) — عرض تقديمي 24 شريحة.",
      en: "From market positioning and viral hooks to ranking on Google (SEO) and AI Search (GEO)—24-slide PDF + PPTX."
    },
    description: {
      ar: "حقيبة عرض تدريبية من 6 محاور: قمع التسويق الحديث، تحليل المنافسين، صناعة المحتوى والكاروسيل، استراتيجيات SEO وGEO وllms.txt، الحملات المدفوعة، ومؤشرات العائد.",
      en: "6-module training presentation: modern funnels, competitor positioning, viral content systems, Google SEO + AI Search GEO (llms.txt), paid ads, and ROI analytics."
    },
    features: {
      ar: [
        "عرض تقديمي 24 شريحة (16:9 PDF) + ملف PowerPoint (.pptx) قابل للتعديل",
        "6 محاور شاملة + مؤشرات KPI + قائمة أدوات",
        "نسختان عربية وإنجليزية احترافيتان",
        "تحميل فوري مباشر بعد الدفع"
      ],
      en: [
        "24-slide 16:9 PDF presentation + editable PowerPoint (.pptx)",
        "6 comprehensive modules + KPIs + resource toolkit",
        "Full Arabic & English editions included",
        "Instant lifetime download after Stripe checkout"
      ]
    },
    format: "PDF + PPTX (AR + EN)",
    pages: "24 Slides",
    priceCents: 700,
    originalPriceCents: 1900,
    rating: "4.9",
    reviewsCount: 89,
    image: "assets/images/covers/course-digital-marketing-seo-geo.png",
    downloads: {
      ar: "downloads/course-digital-marketing-seo-geo-ar.pdf",
      en: "downloads/course-digital-marketing-seo-geo-en.pdf",
      pptxAr: "downloads/course-digital-marketing-seo-geo-ar.pptx",
      pptxEn: "downloads/course-digital-marketing-seo-geo-en.pptx"
    }
  },
  {
    id: "bundle-training-courses",
    category: "bundles",
    isBundle: true,
    bundleItems: [
      "course-ai-ads-mastery", "course-whatsapp-crm-ai", "course-claude-business-pro", "course-digital-marketing-seo-geo"
    ],
    badge: { ar: "باقة الدورات التدريبية • وفر 32%", en: "Courses Bundle • Save 32%" },
    title: {
      ar: "باقة الدورات التدريبية وحقائب العرض الكاملة (4 دورات • 96 شريحة + PPTX)",
      en: "Complete Training Courses & Slide Decks Bundle (4 Courses • 96 Slides + PPTX)"
    },
    hook: {
      ar: "احصل على الدورات الأربع كاملة بصيغتي PDF 16:9 وPowerPoint القابل للتعديل بالعربية والإنجليزية بسعر باقة واحد.",
      en: "Get all 4 training course decks in both 16:9 PDF and editable PowerPoint (.pptx), AR + EN, in one bundle."
    },
    description: {
      ar: "تشمل الدورات الأربع كاملة: الإعلانات بالذكاء الاصطناعي، واتساب CRM، احتراف Claude للأعمال، والتسويق الرقمي وSEO/GEO (16 ملفاً PDF + PPTX).",
      en: "Includes all 4 flagship courses: AI Ads & Video, WhatsApp CRM Automation, Claude AI Pro, and Digital Marketing + SEO/GEO (16 PDF & PPTX files)."
    },
    features: {
      ar: [
        "4 حقائب دورات تدريبية كاملة (96 شريحة عرض احترافية)",
        "8 ملفات PDF (عربي + إنجليزي) + 8 ملفات PowerPoint (.pptx)",
        "جاهزة للتعلم الشخصي أو تقديم الدورات وورش العمل"
      ],
      en: [
        "All 4 complete course decks (96 pro presentation slides)",
        "8 PDF decks (AR + EN) + 8 editable PowerPoint (.pptx) files",
        "Ideal for self-paced mastery, workshops & team training"
      ]
    },
    format: "16 Files (PDF + PPTX)",
    pages: "96 Slides",
    priceCents: 1900,
    originalPriceCents: 2800,
    rating: "5.0",
    reviewsCount: 64,
    image: "assets/images/covers/course-ai-ads-mastery.png"
  }
];
