'use strict';

/* ==========================================================================
   نوفاكود — scripts/app.js
   كل تفاعلات الموقع: اللغة، الوضع الليلي، البحث، السلة، الحفظ، النماذج...
   الكود مقسّم إلى أقسام مرقّمة، وكل قسم يشرح وظيفته بالعربية.
   ========================================================================== */

/* ==========================================================================
   1) بيانات المنتجات
   كل منتج: معرّف ثابت، سعر، تصنيف، صورة، واسم/وصف بلغتين.
   ========================================================================== */

let searchTimeout;
const PRODUCTS = [
  {
    id: 'nova-ui-kit',
    price: 49,
    category: 'ui',
    image: 'assets/products/ui-kit.svg',
    badge: 'best',
    name: { ar: 'مجموعة نوفا للواجهات', en: 'Nova UI Kit' },
    desc: {
      ar: 'أكثر من 120 مكوّناً جاهزاً بستايل عصري، متجاوب بالكامل ومتوافق مع الوضع الليلي.',
      en: '120+ ready-made components in a modern style, fully responsive and dark-mode ready.'
    }
  },
  {
    id: 'landing-template',
    price: 29,
    category: 'templates',
    image: 'assets/products/landing.svg',
    badge: 'new',
    name: { ar: 'قالب Nova لصفحة الهبوط', en: 'Nova Landing Template' },
    desc: {
      ar: 'قالب صفحة هبوط لشركات البرمجيات، سريع ومتجاوب وجاهز لتحسين محركات البحث.',
      en: 'A landing page template for software companies: fast, responsive, and SEO-ready.'
    }
  },
  {
    id: 'analytics-dashboard',
    price: 79,
    category: 'templates',
    image: 'assets/products/dashboard.svg',
    badge: null,
    name: { ar: 'لوحة تحليلات Nova', en: 'Nova Analytics Dashboard' },
    desc: {
      ar: 'لوحة تحكم أنيقة مع رسوم بيانية تفاعلية وبطاقات إحصائية قابلة للتخصيص.',
      en: 'An elegant dashboard with interactive charts and customizable stat cards.'
    }
  },
  {
    id: 'api-starter',
    price: 59,
    category: 'tools',
    image: 'assets/products/api.svg',
    badge: null,
    lowStock: true,
    name: { ar: 'عدة انطلاق API', en: 'API Starter Kit' },
    desc: {
      ar: 'هيكل جاهز لبناء API آمن مع توثيق واختبارات وإعدادات نشر.',
      en: 'A production-ready API starter with docs, tests, and deployment config.'
    }
  },
  {
    id: 'mobile-ui',
    price: 39,
    category: 'ui',
    image: 'assets/products/mobile.svg',
    badge: null,
    name: { ar: 'واجهة تطبيق Nova', en: 'Nova Mobile UI' },
    desc: {
      ar: 'ستون شاشة جوال بتصميم نظيف ومنظّم، جاهزة للتحويل إلى كود.',
      en: '60 mobile screens with a clean, organized design, ready to code.'
    }
  },
  {
    id: 'seo-toolkit',
    price: 25,
    category: 'tools',
    image: 'assets/products/seo.svg',
    badge: null,
    soldOut: true,
    name: { ar: 'حزمة تدقيق SEO', en: 'SEO Audit Toolkit' },
    desc: {
      ar: 'قوائم فحص وقوالب تقارير تساعدك على تحسين ظهور موقعك في نتائج البحث.',
      en: 'Checklists and report templates to improve your site’s search visibility.'
    }
  }
];

/* ==========================================================================
   2) الترجمة (عربي / إنجليزي)
   أي نص ثابت في HTML يحمل data-i18n="المفتاح" وسيُستبدل من هنا.
   ========================================================================== */
const I18N = {
  ar: {
    'meta.title': 'نوفاكود | متجر الحلول البرمجية',
    'meta.desc': 'نوفاكود — متجر حلول برمجية: قوالب وواجهات وأدوات جاهزة تساعدك على إطلاق منتجك الرقمي بسرعة.',
    'skip': 'تجاوز إلى المحتوى',
    'brand.tagline': 'حلول برمجية',

    'header.brandHome': 'نوفاكود — الرئيسية',
    'header.lang': 'التبديل إلى الإنجليزية',
    'header.themeLight': 'تفعيل الوضع الليلي',
    'header.themeDark': 'تفعيل الوضع الصباحي',
    'header.cart': 'فتح سلة الشراء',
    'header.cartWithCount': 'سلة الشراء، {count} منتج',
    'header.openMenu': 'فتح القائمة',
    'header.closeMenu': 'إغلاق القائمة',

    'nav.label': 'التنقل الرئيسي',
    'nav.home': 'الرئيسية',
    'nav.store': 'المتجر',
    'nav.why': 'لماذا نحن',
    'nav.testimonials': 'آراء العملاء',
    'nav.contact': 'تواصل معنا',

    'hero.eyebrow': 'استوديو برمجي مستقل',
    'hero.title1': 'نبني لك',
    'hero.titleAccent': 'منتجاً رقمياً',
    'hero.title2': 'يستحق الإطلاق',
    'hero.lead': 'من قوالب جاهزة إلى أنظمة متكاملة، نوفاكود توفّر أدوات برمجية أنيقة وسريعة تساعدك على إطلاق فكرتك بثقة.',
    'hero.ctaShop': 'تصفح المتجر',
    'hero.ctaContact': 'احجز استشارة',
    'hero.note': 'دفع آمن · تسليم فوري · دعم مدى الحياة',
    'hero.stat1': 'مشروع منجز',
    'hero.stat2': 'رضا العملاء',
    'hero.stat3': 'سنوات خبرة',
    'hero.badge1': 'أداء فائق',
    'hero.badge2': 'كود نظيف',

    'trust.label': 'نتقن الأدوات التي تعتمد عليها',

    'store.eyebrow': 'المتجر',
    'store.title': 'أدوات جاهزة، نتائج أسرع',
    'store.lead': 'منتجات رقمية قابلة للتحميل فوراً، مبنية بمعايير عالية وقابلة للتخصيص.',
    'store.searchLabel': 'ابحث في المتجر',
    'store.searchPlaceholder': 'ابحث باسم المنتج أو الوصف...',
    'store.clearSearch': 'مسح البحث',
    'store.filterLabel': 'تصفية حسب النوع',
    'store.sortLabel': 'ترتيب حسب السعر',
    'store.results': 'عرض {count} من المنتجات',
    'store.emptyTitle': 'لا توجد نتائج مطابقة',
    'store.emptyText': 'جرّب كلمة بحث أخرى أو اختر تصنيفاً مختلفاً.',
    'store.emptyReset': 'إعادة ضبط البحث',

    'filter.all': 'الكل',
    'filter.templates': 'قوالب',
    'filter.ui': 'واجهات UI',
    'filter.tools': 'أدوات',

    'sort.label': 'الترتيب',
    'sort.default': 'الترتيب الافتراضي',
    'sort.priceDesc': 'السعر: الأعلى للأقل',
    'sort.priceAsc': 'السعر: الأقل للأعلى',

    'category.templates': 'قالب',
    'category.ui': 'واجهة UI',
    'category.tools': 'أداة',

    'product.best': 'الأكثر مبيعاً',
    'product.new': 'جديد',
    'product.instant': 'تحميل فوري',
    'product.add': 'أضف إلى السلة',
    'product.addAria': 'أضف {name} إلى السلة',
    'product.soldOut': 'نفدت الكمية · قريباً تتوفر',
    'product.soldOutBtn': 'غير متوفر حالياً',
    'product.lowStock': 'أوشك على النفاد',

    'why.eyebrow': 'لماذا نوفاكود؟',
    'why.title': 'نصنع الفرق في كل تفصيل',
    'why.lead': 'لا نبيع ملفات فقط؛ نقدّم أدوات مدروسة توفّر وقتك وتقلّل الأخطاء.',
    'why.1.title': 'كود نظيف ومقروء',
    'why.1.text': 'تعليقات واضحة وتنظيم منطقي يسهّل التعديل والتوسّع لاحقاً.',
    'why.2.title': 'سرعة وأداء',
    'why.2.text': 'ملفات خفيفة بدون مكتبات ثقيلة، مع تحميل سريع على كل الأجهزة.',
    'why.3.title': 'وصول للجميع',
    'why.3.text': 'تباين جيد، دعم لوحة المفاتيح، ولمسات صديقة للشاشات اللمسية.',
    'why.4.title': 'دعم حقيقي',
    'why.4.text': 'نجيب على أسئلتك خلال 24 ساعة، ونحدّث منتجاتنا باستمرار.',

    'testimonials.eyebrow': 'آراء العملاء',
    'testimonials.title': 'ثقة تُبنى بالنتائج',
    'testimonials.lead': 'أكثر من 1,200 فريق يستخدم أدواتنا لإطلاق منتجاتهم.',
    'testimonials.stars': '5 من 5 نجوم',
    't1.quote': 'وفّرت عليّ أسابيع من العمل. القالب نظيف وسهل التخصيص، والدعم كان سريعاً جداً.',
    't1.name': 'سارة العلي',
    't1.role': 'مصممة منتجات',
    't2.quote': 'أفضل ما في الحزمة هو الاهتمام بالتفاصيل: الحالات، الأخطاء، والوصولية.',
    't2.name': 'عمر خالد',
    't2.role': 'مهندس واجهات',
    't3.quote': 'استخدمنا عدة API Starter Kit في مشروعين، وكانت البداية أسرع بكثير.',
    't3.name': 'ليان حداد',
    't3.role': 'مؤسسة شركة ناشئة',

    'contact.eyebrow': 'تواصل معنا',
    'contact.title': 'لديك فكرة؟ لنبدأها.',
    'contact.lead': 'أخبرنا عن مشروعك أو سؤالك، وسنعود إليك خلال يوم عمل واحد.',
    'contact.name': 'الاسم الكامل',
    'contact.namePh': 'مثال: سارة أحمد',
    'contact.email': 'البريد الإلكتروني',
    'contact.emailPh': 'name@example.com',
    'contact.message': 'رسالتك',
    'contact.messagePh': 'اكتب تفاصيل مشروعك أو استفسارك...',
    'contact.send': 'إرسال الرسالة',
    'contact.note': 'بإرسالك الرسالة أنت توافق على سياسة الخصوصية.',
    'contact.success': 'تم استلام رسالتك! سنتواصل معك قريباً.',
    'contact.emailLabel': 'البريد',
    'contact.hoursLabel': 'أوقات العمل',
    'contact.hours': 'الأحد – الخميس، 9 صباحاً – 6 مساءً',
    'contact.locationLabel': 'الموقع',
    'contact.location': 'عمّان، الأردن — نعمل عن بُعد',
    'contact.reply': 'متوسط وقت الرد: أقل من 24 ساعة',

    'footer.tagline': 'أدوات برمجية صغيرة، فرق كبيرة.',
    'footer.links': 'روابط سريعة',
    'footer.contact': 'تواصل',
    'footer.rights': 'نوفاكود. جميع الحقوق محفوظة.',
    'footer.built': 'صُنع بـ HTML وCSS وJavaScript',
    'footer.top': 'العودة إلى الأعلى',

    'cart.title': 'سلة الشراء',
    'cart.close': 'إغلاق السلة',
    'cart.subtotal': 'المجموع الفرعي',
    'cart.taxNote': 'الأسعار بالدينار الأردني. لا توجد رسوم إضافية.',
    'cart.checkout': 'إتمام الشراء',
    'cart.clear': 'إفراغ السلة',
    'cart.emptyTitle': 'سلتك فارغة',
    'cart.emptyText': 'أضف منتجاً من المتجر وابدأ رحلتك.',
    'cart.browse': 'تصفح المتجر',
    'cart.qty': 'الكمية',
    'cart.increase': 'زيادة الكمية',
    'cart.decrease': 'تقليل الكمية',
    'cart.remove': 'حذف {name} من السلة',
    'cart.removeShort': 'حذف',
    'cart.added': 'أُضيف {name} إلى السلة.',
    'cart.removed': 'تم حذف {name} من السلة.',
    'cart.cleared': 'تم إفراغ سلة الشراء.',
    'cart.max': 'وصلت للحد الأقصى للكمية (99).',
    'cart.lastOrder': 'آخر طلب: {id} — {total}',

    'confirm.removeTitle': 'حذف المنتج؟',
    'confirm.removeText': 'سيتم حذف «{name}» من سلة الشراء. هل تريد المتابعة؟',
    'confirm.clearTitle': 'إفراغ السلة؟',
    'confirm.clearText': 'سيتم حذف جميع المنتجات من السلة. لا يمكن التراجع عن هذه الخطوة.',
    'confirm.remove': 'حذف',
    'confirm.clear': 'إفراغ',
    'confirm.cancel': 'إلغاء',

    'checkout.title': 'إتمام الشراء',
    'checkout.close': 'إغلاق صفحة الدفع',
    'checkout.summary': 'ملخص الطلب',
    'checkout.items': '{count} منتج',
    'checkout.total': 'الإجمالي',
    'checkout.name': 'الاسم الكامل',
    'checkout.namePh': 'مثال: سارة أحمد',
    'checkout.email': 'البريد الإلكتروني',
    'checkout.emailPh': 'name@example.com',
    'checkout.payment': 'طريقة الدفع',
    'checkout.card': 'بطاقة تجريبية',
    'checkout.bank': 'تحويل بنكي',
    'checkout.terms': 'أوافق على شروط الاستخدام وسياسة الاسترجاع.',
    'checkout.submit': 'تأكيد الطلب',
    'checkout.demoNote': 'هذا متجر تجريبي؛ لن تتم أي عملية دفع فعلية.',
    'checkout.empty': 'سلتك فارغة، أضف منتجاً أولاً.',
    'checkout.successTitle': 'تم استلام طلبك!',
    'checkout.successText': 'شكراً {name}. حفظنا تفاصيل طلبك على جهازك، وسيصلك بريد التأكيد قريباً.',
    'checkout.orderNumber': 'رقم الطلب',
    'checkout.date': 'التاريخ',
    'checkout.continue': 'متابعة التسوق',
    'checkout.successToast': 'تم إنشاء طلبك بنجاح.',

    'validation.required': 'هذا الحقل مطلوب.',
    'validation.name': 'أدخل اسماً من حرفين على الأقل.',
    'validation.email': 'أدخل بريداً إلكترونياً صحيحاً، مثل name@example.com.',
    'validation.message': 'اكتب رسالة من 10 أحرف على الأقل.',
    'validation.terms': 'يرجى الموافقة على الشروط للمتابعة.',
    'validation.fix': 'يرجى تصحيح الحقول المظللة.'
  },

  en: {
    'meta.title': 'NovaCode | Software Solutions Store',
    'meta.desc': 'NovaCode — a software store with templates, UI kits, and tools to launch your digital product faster.',
    'skip': 'Skip to content',
    'brand.tagline': 'Software studio',

    'header.brandHome': 'NovaCode — home',
    'header.lang': 'Switch to Arabic',
    'header.themeLight': 'Switch to dark mode',
    'header.themeDark': 'Switch to light mode',
    'header.cart': 'Open shopping cart',
    'header.cartWithCount': 'Shopping cart, {count} items',
    'header.openMenu': 'Open menu',
    'header.closeMenu': 'Close menu',

    'nav.label': 'Main navigation',
    'nav.home': 'Home',
    'nav.store': 'Store',
    'nav.why': 'Why us',
    'nav.testimonials': 'Testimonials',
    'nav.contact': 'Contact',

    'hero.eyebrow': 'Independent software studio',
    'hero.title1': 'We build',
    'hero.titleAccent': 'digital products',
    'hero.title2': 'worth launching',
    'hero.lead': 'From ready-made templates to full systems, NovaCode gives you fast, elegant software tools to launch your idea with confidence.',
    'hero.ctaShop': 'Browse the store',
    'hero.ctaContact': 'Book a consultation',
    'hero.note': 'Secure payment · Instant delivery · Lifetime support',
    'hero.stat1': 'Projects delivered',
    'hero.stat2': 'Client satisfaction',
    'hero.stat3': 'Years of experience',
    'hero.badge1': 'Fast by default',
    'hero.badge2': 'Clean code',

    'trust.label': 'We master the tools you rely on',

    'store.eyebrow': 'Store',
    'store.title': 'Ready-made tools, faster results',
    'store.lead': 'Digital products available for instant download, built to high standards and easy to customize.',
    'store.searchLabel': 'Search the store',
    'store.searchPlaceholder': 'Search by name or description...',
    'store.clearSearch': 'Clear search',
    'store.filterLabel': 'Filter by type',
    'store.sortLabel': 'Sort by price',
    'store.results': 'Showing {count} of {total} products',
    'store.emptyTitle': 'No matching products',
    'store.emptyText': 'Try another search term or choose a different category.',
    'store.emptyReset': 'Reset search',

    'filter.all': 'All',
    'filter.templates': 'Templates',
    'filter.ui': 'UI Kits',
    'filter.tools': 'Tools',

    'sort.label': 'Sort',
    'sort.default': 'Default order',
    'sort.priceDesc': 'Price: high to low',
    'sort.priceAsc': 'Price: low to high',

    'category.templates': 'Template',
    'category.ui': 'UI Kit',
    'category.tools': 'Tool',

    'product.best': 'Best seller',
    'product.new': 'New',
    'product.instant': 'Instant download',
    'product.add': 'Add to cart',
    'product.addAria': 'Add {name} to cart',
    'product.soldOut': 'Out of stock · Coming soon',
    'product.soldOutBtn': 'Unavailable',
    'product.lowStock': 'Almost sold out',

    'why.eyebrow': 'Why NovaCode?',
    'why.title': 'We sweat the details',
    'why.lead': 'We don’t just sell files; we deliver thoughtful tools that save time and reduce mistakes.',
    'why.1.title': 'Clean, readable code',
    'why.1.text': 'Clear comments and logical structure make it easy to edit and scale later.',
    'why.2.title': 'Speed & performance',
    'why.2.text': 'Lightweight files with no heavy libraries, fast on every device.',
    'why.3.title': 'Accessible by design',
    'why.3.text': 'Strong contrast, keyboard support, and touch-friendly interactions.',
    'why.4.title': 'Real support',
    'why.4.text': 'We answer within 24 hours and keep our products updated.',

    'testimonials.eyebrow': 'Testimonials',
    'testimonials.title': 'Trust built on results',
    'testimonials.lead': 'Over 1,200 teams use our tools to launch their products.',
    'testimonials.stars': '5 out of 5 stars',
    't1.quote': 'It saved me weeks of work. The template is clean and easy to customize, and support was very fast.',
    't1.name': 'Sara Al-Ali',
    't1.role': 'Product designer',
    't2.quote': 'What I love most is the attention to detail: states, errors, and accessibility.',
    't2.name': 'Omar Khaled',
    't2.role': 'Frontend engineer',
    't3.quote': 'We used the API Starter Kit on two projects and shipped much faster.',
    't3.name': 'Layan Haddad',
    't3.role': 'Startup founder',

    'contact.eyebrow': 'Contact',
    'contact.title': 'Got an idea? Let’s start.',
    'contact.lead': 'Tell us about your project or question, and we’ll reply within one business day.',
    'contact.name': 'Full name',
    'contact.namePh': 'e.g. Sara Ahmed',
    'contact.email': 'Email address',
    'contact.emailPh': 'name@example.com',
    'contact.message': 'Your message',
    'contact.messagePh': 'Tell us about your project or question...',
    'contact.send': 'Send message',
    'contact.note': 'By sending, you agree to our privacy policy.',
    'contact.success': 'Your message has been received! We’ll be in touch soon.',
    'contact.emailLabel': 'Email',
    'contact.hoursLabel': 'Working hours',
    'contact.hours': 'Sun – Thu, 9 AM – 6 PM',
    'contact.locationLabel': 'Location',
    'contact.location': 'Amman, Jordan — working remotely',
    'contact.reply': 'Average reply time: under 24 hours',

    'footer.tagline': 'Small software tools, big impact.',
    'footer.links': 'Quick links',
    'footer.contact': 'Contact',
    'footer.rights': 'NovaCode. All rights reserved.',
    'footer.built': 'Built with HTML, CSS & JavaScript',
    'footer.top': 'Back to top',

    'cart.title': 'Your cart',
    'cart.close': 'Close cart',
    'cart.subtotal': 'Subtotal',
    'cart.taxNote': 'Prices in JOD. No extra fees.',
    'cart.checkout': 'Checkout',
    'cart.clear': 'Clear cart',
    'cart.emptyTitle': 'Your cart is empty',
    'cart.emptyText': 'Add a product from the store to get started.',
    'cart.browse': 'Browse the store',
    'cart.qty': 'Quantity',
    'cart.increase': 'Increase quantity',
    'cart.decrease': 'Decrease quantity',
    'cart.remove': 'Remove {name} from cart',
    'cart.removeShort': 'Remove',
    'cart.added': '{name} added to your cart.',
    'cart.removed': 'Removed {name} from your cart.',
    'cart.cleared': 'Your cart has been cleared.',
    'cart.max': 'Maximum quantity reached (99).',
    'cart.lastOrder': 'Last order: {id} — {total}',

    'confirm.removeTitle': 'Remove this item?',
    'confirm.removeText': '“{name}” will be removed from your cart. Continue?',
    'confirm.clearTitle': 'Clear your cart?',
    'confirm.clearText': 'All items will be removed. This cannot be undone.',
    'confirm.remove': 'Remove',
    'confirm.clear': 'Clear',
    'confirm.cancel': 'Cancel',

    'checkout.title': 'Checkout',
    'checkout.close': 'Close checkout',
    'checkout.summary': 'Order summary',
    'checkout.items': 'Items: {count}',
    'checkout.total': 'Total',
    'checkout.name': 'Full name',
    'checkout.namePh': 'e.g. Sara Ahmed',
    'checkout.email': 'Email address',
    'checkout.emailPh': 'name@example.com',
    'checkout.payment': 'Payment method',
    'checkout.card': 'Demo card',
    'checkout.bank': 'Bank transfer',
    'checkout.terms': 'I agree to the terms of use and refund policy.',
    'checkout.submit': 'Place order',
    'checkout.demoNote': 'This is a demo store; no real payment will be processed.',
    'checkout.empty': 'Your cart is empty. Add a product first.',
    'checkout.successTitle': 'Order received!',
    'checkout.successText': 'Thanks, {name}. Your order details are saved on this device, and a confirmation email is on its way.',
    'checkout.orderNumber': 'Order number',
    'checkout.date': 'Date',
    'checkout.continue': 'Continue shopping',
    'checkout.successToast': 'Your order was placed successfully.',

    'validation.required': 'This field is required.',
    'validation.name': 'Enter a name with at least 2 characters.',
    'validation.email': 'Enter a valid email, e.g. name@example.com.',
    'validation.message': 'Write a message of at least 10 characters.',
    'validation.terms': 'Please accept the terms to continue.',
    'validation.fix': 'Please fix the highlighted fields.'
  }
};

/* ==========================================================================
   3) مفاتيح التخزين في المتصفح
   localStorage يحفظ نصوصاً فقط، لذلك نحوّل المصفوفات إلى JSON عند الحفظ.
   ========================================================================== */
const KEYS = {
  cart: 'novacode:cart:v1',
  buyer: 'novacode:buyer:v1',
  lastOrder: 'novacode:lastOrder:v1',
  theme: 'novacode:theme',
  lang: 'novacode:lang'
};

/* ==========================================================================
   4) أدوات مساعدة صغيرة
   ========================================================================== */
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

/* قراءة/كتابة آمنة: لو منع المتصفح التخزين لا يتعطل الموقع */
const storage = {
  getRaw(key, fallback = null) {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  },
  setRaw(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      /* تجاهل الخطأ بهدوء */
    }
  },
  getJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  },
  setJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      /* تجاهل الخطأ بهدوء */
    }
  }
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const state = {
  lang: document.documentElement.lang === 'en' ? 'en' : 'ar',
  theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
  filter: 'all',
  sort: 'default',
  search: '',
  cart: []
};

/* ترجمة مفتاح مع تعويض المتغيّرات مثل {name} */
function t(key, vars = {}) {
  const dict = I18N[state.lang] || I18N.ar;
  let text = dict[key] ?? I18N.ar[key] ?? key;
  const allVars = { year: new Date().getFullYear(), ...vars };
  return text.replace(/\{(\w+)\}/g, (match, name) =>
    Object.prototype.hasOwnProperty.call(allVars, name) ? String(allVars[name]) : match
  );
}

function getProduct(id) {
  return PRODUCTS.find((product) => product.id === id);
}

function formatPrice(value) {
  return Number(value).toFixed(0) + (state.lang === 'ar' ? 'د.أ' : 'JOD');
}

/* حماية بسيطة عند إدخال نص المستخدم داخل HTML */
function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* إنشاء أيقونة من مكتبة SVG الموجودة في الصفحة */
function icon(name, className = 'icon') {
  return '<svg class="' + className + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
}

/* ==========================================================================
   5) عناصر الصفحة التي سنستخدمها كثيراً
   ========================================================================== */
const html = document.documentElement;
const metaDesc = $('meta[name="description"]');
const metaTheme = $('meta[name="theme-color"]');
const themeToggle = $('#theme-toggle');
const langToggle = $('#lang-toggle');
const langLabel = $('#lang-label');
const menuToggle = $('#menu-toggle');
const primaryNav = $('#primary-nav');
const cartToggle = $('#cart-toggle');
const cartBadge = $('#cart-badge');
const cartDrawer = $('#cart-drawer');
const scrim = $('#scrim');
const cartItemsEl = $('#cart-items');
const cartFooter = $('#cart-footer');
const cartSubtotal = $('#cart-subtotal');
const cartPill = $('#cart-pill');
const productsGrid = $('#products-grid');
const storeEmpty = $('#store-empty');
const resultsEl = $('#store-results');
const searchInput = $('#store-search');
const searchClear = $('#search-clear');
const filterButtons = $$('.chip[data-filter]');
const sortButtons = $$('.sort-option');
const sortToggle = $('#sort-toggle');
const sortDropdown = $('#sort-dropdown');
const confirmModal = $('#confirm-modal');
const checkoutModal = $('#checkout-modal');
const readRail = $('#read-rail');
const readRailPct = $('#read-rail-pct');

/* ==========================================================================
   6) اللغة: تبديل عربي/إنجليزي + اتجاه الصفحة
   ========================================================================== */
function applyTranslations() {
  /* النصوص العادية */
  $$('[data-i18n]').forEach((element) => {
    const text = t(element.dataset.i18n);
    if (text) element.textContent = text;
  });

  /* النصوص المؤقتة داخل الحقول */
  $$('[data-i18n-placeholder]').forEach((element) => {
    element.setAttribute('placeholder', t(element.dataset.i18nPlaceholder));
  });

  /* أسماء الأزرار لقارئ الشاشة */
  $$('[data-i18n-aria]').forEach((element) => {
    element.setAttribute('aria-label', t(element.dataset.i18nAria));
  });

  /* رسائل الأخطاء الظاهرة حالياً (إن وُجدت) */
  $$('[data-error-key]').forEach((element) => {
    const key = element.dataset.errorKey;
    if (key) element.textContent = t(key);
  });

  document.title = t('meta.title');
  if (metaDesc) metaDesc.setAttribute('content', t('meta.desc'));

  /* اسم اللغة الأخرى على زر التبديل */
  if (langLabel) {
    langLabel.textContent = state.lang === 'ar' ? 'EN' : 'ع';
    langLabel.setAttribute('lang', state.lang === 'ar' ? 'en' : 'ar');
  }
}

function setLang(nextLang, persist = true) {
  if (nextLang !== 'ar' && nextLang !== 'en') return;

  state.lang = nextLang;
  html.lang = nextLang;
  html.dir = nextLang === 'ar' ? 'rtl' : 'ltr';

  if (persist) storage.setRaw(KEYS.lang, nextLang);

  applyTranslations();
  applyTheme(state.theme, false); // لتحديث اسم زر الوضع باللغة الجديدة
  updateMenuLabel();
  renderProducts();
  renderCart();
}

/* ==========================================================================
   7) الوضع الصباحي / الليلي
   ========================================================================== */
function applyTheme(theme, persist = true) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  html.dataset.theme = state.theme;

  const isDark = state.theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', t(isDark ? 'header.themeDark' : 'header.themeLight'));

  if (metaTheme) metaTheme.setAttribute('content', isDark ? '#080d1a' : '#f6f7fb');
  if (persist) storage.setRaw(KEYS.theme, state.theme);
}

/* ==========================================================================
   8) المتجر: بناء البطاقات + البحث الفوري + الفلترة
   ========================================================================== */
/* توحيد شكل الحروف العربية حتى يجد البحث "احمد" كلمة "أحمد" */
function normalizeText(value) {
  return String(value)
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

function getVisibleProducts() {
  const query = normalizeText(state.search);

  let visible = PRODUCTS.filter((product) => {
    if (state.filter !== 'all' && product.category !== state.filter) return false;
    if (!query) return true;

    const haystack = normalizeText([
      product.name.ar,
      product.name.en,
      product.desc.ar,
      product.desc.en,
      product.category
    ].join(' '));

    return haystack.includes(query);
  });

  /* الترتيب حسب الخيار المحدد */
  if (state.sort === 'price-desc') {
    /* من الأعلى سعراً للأقل */
    visible.sort((a, b) => b.price - a.price);
  } else if (state.sort === 'price-asc') {
    /* من الأقل سعراً للأعلى */
    visible.sort((a, b) => a.price - b.price);
  } else {
    /* الترتيب الافتراضي المخصص */
    const CUSTOM_ORDER = [
      'nova-ui-kit',          // 1) مجموعة نوفا للواجهات
      'landing-template',     // 2) قالب نوفا لصفحة الهبوط
      'analytics-dashboard',  // 3) لوحة تحليلات Nova (أوشكت على النفاذ)
      'api-starter',          // 4) عدة انطلاق API (أوشكت على النفاذ)
      'mobile-ui',            // 5) واجهة تطبيقات Nova
      'seo-toolkit'           // 6) حزمة تدقيق SEO (نفذت الكمية)
    ];
    visible.sort((a, b) => {
      const aIndex = CUSTOM_ORDER.indexOf(a.id);
      const bIndex = CUSTOM_ORDER.indexOf(b.id);
      return aIndex - bIndex;
    });
  }

  return visible;
}

function productCardHtml(product, index) {
  const name = product.name[state.lang];
  const badge = product.badge
    ? '<span class="badge badge--' + product.badge + '">' + escapeHtml(t('product.' + product.badge)) + '</span>'
    : '';

  const badgeHtml = product.soldOut
    ? `<span class="badge badge--soldout">${escapeHtml(t('product.soldOut'))}</span>`
    : product.lowStock
      ? `<span class="badge badge--lowstock">${escapeHtml(t('product.lowStock'))}</span>`
      : badge;

  return `
    <article class="product-card${product.soldOut ? ' product-card--soldout' : ''}" style="--i: ${index}">
      <div class="product-card__media">
        <img src="${product.image}" alt="${escapeHtml(name)}" width="640" height="400" loading="lazy" decoding="async">
        ${badgeHtml}
      </div>
      <div class="product-card__body">
        <div class="product-card__meta">
          <span class="category">${escapeHtml(t('category.' + product.category))}</span>
          <span class="instant">${escapeHtml(t('product.instant'))}</span>
        </div>
        <h3>${escapeHtml(name)}</h3>
        <p>${escapeHtml(product.desc[state.lang])}</p>
        <div class="product-card__foot">
          <div class="product-price-group">
            <span class="product-rating" aria-label="${({ 'saas-starter': '96% (142)', 'landing-template': '94% (98)', 'analytics-dashboard': '91% (64)', 'ui-system': '97% (176)', 'mobile-kit': '95% (119)', 'seo-toolkit': '99% (215)' }[product.id] || '95% (100)')}">(${({ 'saas-starter': 142, 'landing-template': 98, 'analytics-dashboard': 64, 'ui-system': 176, 'mobile-kit': 119, 'seo-toolkit': 215 }[product.id] || 100)}) <span class="product-rating__star">★${({ 'saas-starter': 96, 'landing-template': 94, 'analytics-dashboard': 91, 'ui-system': 97, 'mobile-kit': 95, 'seo-toolkit': 99 }[product.id] || 95)}%</span></span>
            <span class="price">${formatPrice(product.price)}</span>
          </div>
          <button class="btn btn--primary btn--sm" type="button" data-add="${product.id}"
                  aria-label="${escapeHtml(t(product.soldOut ? 'product.soldOutBtn' : 'product.addAria', { name }))}"
                  ${product.soldOut ? 'disabled' : ''}>
            ${icon('cart')}
            <span>${escapeHtml(t(product.soldOut ? 'product.soldOutBtn' : 'product.add'))}</span>
          </button>
        </div>
      </div>
    </article>`;
}

function renderProducts() {
  const visible = getVisibleProducts();

  productsGrid.innerHTML = visible.map(productCardHtml).join('');
  productsGrid.hidden = visible.length === 0;
  storeEmpty.hidden = visible.length !== 0;
  productsGrid.dataset.status = visible.length === 0 ? 'empty' : 'success';
  resultsEl.textContent = t('store.results', { count: visible.length, total: PRODUCTS.length });
}

function setFilter(filter) {
  state.filter = filter;
  filterButtons.forEach((button) => {
    const active = button.dataset.filter === filter;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderProducts();
}

function setSort(sort) {
  state.sort = sort;
  console.log('ترتيب المتجر الحالي:', sort);
  sortButtons.forEach((button) => {
    const active = button.dataset.sort === sort;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderProducts();
}

function resetSearchAndFilters() {
  state.search = '';
  state.sort = 'default';
  searchInput.value = '';
  searchClear.hidden = true;
  setFilter('all');
  setSort('default');
}

/* ==========================================================================
   9) السلة: القراءة، الحفظ، العرض، الإضافة
   ========================================================================== */
/* نتحقق من البيانات المحفوظة قبل استخدامها (ربما عدّلها المستخدم يدوياً) */
function loadCartFromStorage() {
  const raw = storage.getJSON(KEYS.cart, []);
  if (!Array.isArray(raw)) return [];

  const merged = new Map();

  raw.forEach((entry) => {
    if (!entry || typeof entry.id !== 'string' || !getProduct(entry.id)) return;

    const qty = Math.min(99, Math.max(1, Math.floor(Number(entry.qty)) || 1));
    const previous = merged.get(entry.id) || 0;
    merged.set(entry.id, Math.min(99, previous + qty));
  });

  return Array.from(merged, ([id, qty]) => ({ id, qty }));
}

function persistCart() {
  storage.setJSON(KEYS.cart, state.cart);
}

function cartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function cartTotal() {
  return state.cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return product ? sum + product.price * item.qty : sum;
  }, 0);
}

function updateBadge(animate = false) {
  const count = cartCount();
  const label = count > 0 ? t('header.cartWithCount', { count }) : t('header.cart');

  cartBadge.textContent = count > 99 ? '99+' : String(count);
  cartBadge.hidden = count === 0;
  cartToggle.setAttribute('aria-label', label);
  if (cartPill) cartPill.textContent = String(count);

  if (animate) {
    cartBadge.classList.remove('is-pop');
    void cartBadge.offsetWidth; // إعادة تشغيل الحركة
    cartBadge.classList.add('is-pop');
  }
}

function cartItemHtml(item, index) {
  const product = getProduct(item.id);
  if (!product) return '';

  const name = product.name[state.lang];
  const lineTotal = product.price * item.qty;

  return `
    <li class="cart-item" style="--i: ${index}">
      <img class="cart-item__img" src="${product.image}" alt="" width="68" height="51">
      <div class="cart-item__info">
        <h3 class="cart-item__name">${escapeHtml(name)}</h3>
        <p class="cart-item__unit">${formatPrice(product.price)}</p>
        <div class="cart-item__controls">
          <div class="qty" role="group" aria-label="${escapeHtml(t('cart.qty'))}">
            <button class="qty__btn" type="button" data-cart-action="decrease" data-id="${product.id}"
                    aria-label="${escapeHtml(t('cart.decrease'))}" ${item.qty <= 1 ? 'disabled' : ''}>
              ${icon('minus')}
            </button>
            <span class="qty__value">${item.qty}</span>
            <button class="qty__btn" type="button" data-cart-action="increase" data-id="${product.id}"
                    aria-label="${escapeHtml(t('cart.increase'))}" ${item.qty >= 99 ? 'disabled' : ''}>
              ${icon('plus')}
            </button>
          </div>
          <button class="cart-item__remove" type="button" data-cart-action="remove" data-id="${product.id}"
                  aria-label="${escapeHtml(t('cart.remove', { name }))}">
            ${icon('trash')}
            <span>${escapeHtml(t('cart.removeShort'))}</span>
          </button>
        </div>
      </div>
      <span class="cart-item__total">${formatPrice(lineTotal)}</span>
    </li>`;
}

function renderCart() {
  updateBadge();

  const hasItems = state.cart.length > 0;
  cartFooter.hidden = !hasItems;

  if (!hasItems) {
    const lastOrder = storage.getJSON(KEYS.lastOrder, null);
    const lastOrderLine = lastOrder && lastOrder.id
      ? '<p class="cart-last-order">' + escapeHtml(t('cart.lastOrder', {
        id: lastOrder.id,
        total: formatPrice(lastOrder.total)
      })) + '</p>'
      : '';

    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <span class="cart-empty__icon">${icon('cart')}</span>
        <h3>${escapeHtml(t('cart.emptyTitle'))}</h3>
        <p>${escapeHtml(t('cart.emptyText'))}</p>
        <button class="btn btn--primary" type="button" data-browse-store>
          ${escapeHtml(t('cart.browse'))}
        </button>
        ${lastOrderLine}
      </div>`;
    cartSubtotal.textContent = formatPrice(0);
    return;
  }

  cartItemsEl.innerHTML = '<ul class="cart-list">' + state.cart.map(cartItemHtml).join('') + '</ul>';
  cartSubtotal.textContent = formatPrice(cartTotal());
}

function addToCart(id, qty = 1) {
  const product = getProduct(id);
  if (!product) return;

  const amount = Math.max(1, Math.min(99, parseInt(qty, 10) || 1));
  const existing = state.cart.find((item) => item.id === id);

  if (existing) {
    if (existing.qty >= 99) {
      showToast(t('cart.max'), 'warn');
      return;
    }
    existing.qty = Math.min(99, existing.qty + amount);
  } else {
    state.cart.push({ id, qty: amount });
  }

  persistCart();
  updateBadge(true);
  console.log(`[cart] added product ${id} (qty ${existing ? existing.qty : amount})`);

  if (cartDrawer.classList.contains('is-open')) renderCart();

  showToast(t('cart.added', { name: product.name[state.lang] }), 'success');
}

function focusCartControl(action, id) {
  const nextButton = cartItemsEl.querySelector(
    '[data-cart-action="' + action + '"][data-id="' + id + '"]'
  );
  if (nextButton && !nextButton.disabled) {
    nextButton.focus({ preventScroll: true });
  } else {
    const cartTitle = $('#cart-title');
    if (cartTitle) cartTitle.focus({ preventScroll: true });
  }
}

/* ==========================================================================
   10) إدارة النوافذ (السلة، التأكيد، الدفع)
   نجعل أي نافذة مفتوحة "طبقة عليا"، ونمنع الوصول لباقي الصفحة عبر inert.
   ========================================================================== */
const dialogStack = [];
const focusableSelector = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])'
].join(', ');
const pageRegions = [$('#site-header'), $('#main'), $('.site-footer'), $('#to-top')].filter(Boolean);
const modalElements = $$('.modal');

function getFocusable(container) {
  return $$(focusableSelector, container).filter((element) => element.getClientRects().length > 0);
}

function syncPageInert() {
  const shouldInert = dialogStack.length > 0;
  pageRegions.forEach((region) => {
    region.inert = shouldInert;
  });
}

function updateScrimLayer() {
  const topDialog = dialogStack[dialogStack.length - 1];
  if (!topDialog) return;
  const zIndex = parseInt(window.getComputedStyle(topDialog).zIndex, 10) || 400;
  scrim.style.zIndex = String(zIndex - 10);
}

function openDialog(dialog, options = {}) {
  if (!dialog || dialogStack.includes(dialog)) return;

  const opener = options.returnFocus || document.activeElement;
  dialog._returnFocus = opener && opener !== document.body ? opener : null;

  /* إظهار النافذة فوراً ثم إجبار المتصفح على حساب الحالة الأولى
     حتى تعمل حركة الفتح (transform/opacity) بشكل موثوق */
  dialog.hidden = false;
  void dialog.offsetWidth;
  dialog.classList.add('is-open');

  dialogStack.push(dialog);
  syncPageInert();
  html.classList.add('no-scroll');
  document.body.classList.add('no-scroll');

  if (scrim.hidden) scrim.hidden = false;
  void scrim.offsetWidth;
  scrim.classList.add('is-open');
  updateScrimLayer();

  const focusTarget =
    options.focus ||
    dialog.querySelector('[data-autofocus]') ||
    dialog.querySelector('h2[tabindex="-1"]') ||
    getFocusable(dialog)[0] ||
    dialog;

  focusTarget.focus({ preventScroll: true });
}

function focusDialogStart(dialog) {
  const target = dialog.querySelector('h2[tabindex="-1"]') || getFocusable(dialog)[0];
  if (target) target.focus({ preventScroll: true });
}

function closeDialog(dialog, options = {}) {
  const index = dialogStack.indexOf(dialog);
  if (index === -1) return;

  dialogStack.splice(index, 1);
  dialog.classList.remove('is-open');

  /* إن كانت هناك دالة تنتظر إغلاق النافذة (مثل نافذة التأكيد) نبلغها */
  if (typeof dialog._onClose === 'function') {
    const onClose = dialog._onClose;
    dialog._onClose = null;
    onClose();
  }

  const stillOpen = dialogStack.length > 0;

  if (!stillOpen) {
    scrim.classList.remove('is-open');
    window.setTimeout(() => {
      if (!dialogStack.length) scrim.hidden = true;
    }, 240);
    html.classList.remove('no-scroll');
    document.body.classList.remove('no-scroll');
    syncPageInert();
  } else {
    updateScrimLayer();
  }

  window.setTimeout(() => {
    if (!dialogStack.includes(dialog)) dialog.hidden = true;
  }, 330);

  if (options.restoreFocus !== false) {
    const target = dialog._returnFocus;
    if (target && document.contains(target) && target.getClientRects().length > 0) {
      target.focus({ preventScroll: true });
    } else if (stillOpen) {
      focusDialogStart(dialogStack[dialogStack.length - 1]);
    }
  }
}

/* لوحة المفاتيح: Esc يغلق، و Tab يدور داخل النافذة فقط */
document.addEventListener('keydown', (event) => {
  if (dialogStack.length) {
    const topDialog = dialogStack[dialogStack.length - 1];

    if (event.key === 'Escape') {
      event.preventDefault();
      closeDialog(topDialog);
      return;
    }

    if (event.key === 'Tab') {
      const items = getFocusable(topDialog);
      if (!items.length) {
        event.preventDefault();
        topDialog.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (!topDialog.contains(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }
    return;
  }

  /* لا توجد نوافذ: Esc يغلق قائمة الجوال إن كانت مفتوحة */
  if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
    setMenu(false);
    menuToggle.focus({ preventScroll: true });
  }
});

scrim.addEventListener('click', () => {
  if (dialogStack.length) closeDialog(dialogStack[dialogStack.length - 1]);
});

/* النقر على الخلفية الشفافة حول أي نافذة يغلقها */
modalElements.forEach((modal) => {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeDialog(modal);
  });
});

/* أزرار الإغلاق التي تحمل data-close-dialog (زر X) */
document.addEventListener('click', (event) => {
  const closer = event.target.closest('[data-close-dialog]');
  if (!closer) return;
  const dialog = closer.closest('.cart-drawer, .modal');
  if (dialog) closeDialog(dialog);
});

function openCart() {
  renderCart();
  openDialog(cartDrawer, { returnFocus: cartToggle });
}

cartToggle.addEventListener('click', openCart);

/* ==========================================================================
   11) نافذة التأكيد (تُستخدم قبل الحذف أو إفراغ السلة)
   ========================================================================== */
function askConfirm({ titleKey, textKey, okKey, vars = {}, returnFocus = null }) {
  return new Promise((resolve) => {
    const okButton = $('#confirm-ok');
    const cancelButton = $('#confirm-cancel');

    $('#confirm-title').textContent = t(titleKey);
    $('#confirm-text').textContent = t(textKey, vars);
    okButton.textContent = t(okKey);

    const controller = new AbortController();

    const finish = (result) => {
      confirmModal._onClose = null;
      controller.abort();
      closeDialog(confirmModal);
      resolve(result);
    };

    /* إذا أُغلقت النافذة بـ Esc أو بالنقر خارجها فالجواب "لا" */
    confirmModal._onClose = () => {
      controller.abort();
      resolve(false);
    };

    okButton.addEventListener('click', () => finish(true), { signal: controller.signal });
    cancelButton.addEventListener('click', () => finish(false), { signal: controller.signal });

    openDialog(confirmModal, { returnFocus });
  });
}

async function requestRemoveItem(id, trigger = null) {
  const product = getProduct(id);
  if (!product) return;

  const confirmed = await askConfirm({
    titleKey: 'confirm.removeTitle',
    textKey: 'confirm.removeText',
    okKey: 'confirm.remove',
    vars: { name: product.name[state.lang] },
    returnFocus: trigger
  });

  if (!confirmed) return;

  state.cart = state.cart.filter((item) => item.id !== id);
  persistCart();
  console.log(`[cart] removed product ${id}`);
  renderCart();

  const cartTitle = $('#cart-title');
  if (cartTitle) cartTitle.focus({ preventScroll: true });
  showToast(t('cart.removed', { name: product.name[state.lang] }), 'info');
}

async function requestClearCart(trigger = null) {
  if (!state.cart.length) return;

  const confirmed = await askConfirm({
    titleKey: 'confirm.clearTitle',
    textKey: 'confirm.clearText',
    okKey: 'confirm.clear',
    returnFocus: trigger
  });

  if (!confirmed) return;

  state.cart = [];
  persistCart();
  console.log('[cart] cleared');
  renderCart();

  const cartTitle = $('#cart-title');
  if (cartTitle) cartTitle.focus({ preventScroll: true });
  showToast(t('cart.cleared'), 'info');
}

/* أزرار الكمية والحذف داخل السلة (تفويض الأحداث) */
cartItemsEl.addEventListener('click', (event) => {
  const browseButton = event.target.closest('[data-browse-store]');
  if (browseButton) {
    closeDialog(cartDrawer);
    window.setTimeout(() => {
      const storeSection = $('#store');
      if (storeSection) {
        storeSection.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      }
    }, 80);
    return;
  }

  const button = event.target.closest('[data-cart-action]');
  if (!button) return;

  const action = button.dataset.cartAction;
  const id = button.dataset.id;
  const item = state.cart.find((entry) => entry.id === id);
  if (!item) return;

  if (action === 'increase') {
    if (item.qty >= 99) {
      showToast(t('cart.max'), 'warn');
      return;
    }
    item.qty += 1;
    persistCart();
    console.log(`[cart] increased product ${id} (qty ${item.qty})`);
    renderCart();
    focusCartControl('increase', id);
  } else if (action === 'decrease') {
    if (item.qty <= 1) return;
    item.qty -= 1;
    persistCart();
    console.log(`[cart] decreased product ${id} (qty ${item.qty})`);
    renderCart();
    focusCartControl('decrease', id);
  } else if (action === 'remove') {
    requestRemoveItem(id, button);
  }
});

$('#clear-cart-btn').addEventListener('click', (event) => {
  requestClearCart(event.currentTarget);
});

/* ==========================================================================
   12) التحقق من المدخلات (Validation)
   قاعدة لكل حقل: تُرجع مفتاح رسالة الخطأ أو null إذا كانت القيمة صحيحة.
   ========================================================================== */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const RULES = {
  'contact-name': (value) => {
    if (!value.trim()) return 'validation.required';
    return value.trim().length < 2 ? 'validation.name' : null;
  },
  'contact-email': (value) => {
    if (!value.trim()) return 'validation.required';
    return EMAIL_PATTERN.test(value.trim()) ? null : 'validation.email';
  },
  'contact-message': (value) => {
    if (!value.trim()) return 'validation.required';
    return value.trim().length < 10 ? 'validation.message' : null;
  },
  'checkout-name': (value) => {
    if (!value.trim()) return 'validation.required';
    return value.trim().length < 2 ? 'validation.name' : null;
  },
  'checkout-email': (value) => {
    if (!value.trim()) return 'validation.required';
    return EMAIL_PATTERN.test(value.trim()) ? null : 'validation.email';
  },
  'checkout-terms': (value, input) => (input.checked ? null : 'validation.terms')
};

function setFieldState(input, errorKey) {
  const field = input.closest('.field');
  const errorElement = document.getElementById(input.id + '-error');
  if (!field) return;

  field.classList.toggle('field--error', Boolean(errorKey));
  input.setAttribute('aria-invalid', errorKey ? 'true' : 'false');

  if (errorElement) {
    errorElement.dataset.errorKey = errorKey || '';
    errorElement.textContent = errorKey ? t(errorKey) : '';
  }
}

function validateField(input) {
  const rule = RULES[input.id];
  if (!rule) return true;
  const errorKey = rule(input.value, input);
  setFieldState(input, errorKey);
  return !errorKey;
}

function clearFieldError(input) {
  setFieldState(input, null);
}

function clearFormErrors(form) {
  $$('.field', form).forEach((field) => field.classList.remove('field--error'));
  $$('[data-error-key]', form).forEach((element) => {
    element.dataset.errorKey = '';
    element.textContent = '';
  });
  $$('input, textarea', form).forEach((input) => input.setAttribute('aria-invalid', 'false'));
}

/* التحقق أثناء الكتابة: نصحّح الخطأ فوراً بعد ظهوره */
function attachLiveValidation(inputs) {
  inputs.forEach((input) => {
    if (input.type === 'checkbox') {
      input.addEventListener('change', () => {
        const hasError = input.closest('.field').classList.contains('field--error');
        if (input.checked) clearFieldError(input);
        else if (hasError) validateField(input);
      });
      return;
    }

    input.addEventListener('blur', () => {
      const hasError = input.closest('.field').classList.contains('field--error');
      if (input.value.trim() !== '' || hasError) validateField(input);
    });

    input.addEventListener('input', () => {
      if (input.closest('.field').classList.contains('field--error')) validateField(input);
    });
  });
}

/* ==========================================================================
   13) نموذج التواصل
   ========================================================================== */
const contactForm = $('#contact-form');
const contactFields = ['contact-name', 'contact-email', 'contact-message'].map((id) => document.getElementById(id));
const messageInput = $('#contact-message');
const messageCount = $('#message-count');

function updateMessageCount() {
  if (messageCount && messageInput) {
    messageCount.textContent = messageInput.value.length + ' / 500';
  }
}

attachLiveValidation(contactFields);
messageInput.addEventListener('input', updateMessageCount);

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  let firstInvalid = null;
  contactFields.forEach((input) => {
    const valid = validateField(input);
    if (!valid && !firstInvalid) firstInvalid = input;
  });

  if (firstInvalid) {
    firstInvalid.focus();
    showToast(t('validation.fix'), 'error');
    return;
  }

  showToast(t('contact.success'), 'success');
  contactForm.reset();
  clearFormErrors(contactForm);
  updateMessageCount();
});

/* ==========================================================================
   14) إتمام الشراء
   ========================================================================== */
const checkoutBody = $('#checkout-body');
const checkoutForm = $('#checkout-form');
const checkoutSummary = $('#checkout-summary');
const checkoutFields = ['checkout-name', 'checkout-email', 'checkout-terms'].map((id) => document.getElementById(id));

attachLiveValidation(checkoutFields);

function openCheckout() {
  if (!state.cart.length) {
    showToast(t('checkout.empty'), 'warn');
    return;
  }

  /* نغلق السلة أولاً ثم نفتح نافذة الدفع */
  closeDialog(cartDrawer, { restoreFocus: false });

  const previousSuccess = checkoutBody.querySelector('.checkout-success');
  if (previousSuccess) previousSuccess.remove();

  checkoutForm.hidden = false;
  checkoutSummary.hidden = false;

  checkoutSummary.innerHTML =
    '<span>' + escapeHtml(t('checkout.summary')) + ' · ' +
    escapeHtml(t('checkout.items', { count: cartCount() })) + '</span>' +
    '<strong>' + escapeHtml(t('checkout.total')) + ': ' + formatPrice(cartTotal()) + '</strong>';

  /* إعادة تعبئة بيانات المشتري المحفوظة من طلب سابق */
  const savedBuyer = storage.getJSON(KEYS.buyer, null);
  const nameInput = $('#checkout-name');
  const emailInput = $('#checkout-email');

  if (savedBuyer) {
    if (!nameInput.value) nameInput.value = savedBuyer.name || '';
    if (!emailInput.value) emailInput.value = savedBuyer.email || '';
  }

  clearFormErrors(checkoutForm);
  openDialog(checkoutModal, { focus: nameInput, returnFocus: cartToggle });
}

function showCheckoutSuccess(order) {
  checkoutSummary.hidden = true;
  checkoutForm.hidden = true;

  let dateText = order.date;
  try {
    dateText = new Date(order.date).toLocaleDateString(state.lang === 'ar' ? 'ar-EG' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch (error) {
    /* نستخدم النص الأصلي إذا لم يدعم المتصفح التنسيق */
  }

  const wrapper = document.createElement('div');
  wrapper.className = 'checkout-success';
  wrapper.innerHTML = `
    <span class="checkout-success__icon">${icon('check')}</span>
    <h3>${escapeHtml(t('checkout.successTitle'))}</h3>
    <p>${escapeHtml(t('checkout.successText', { name: order.buyer.name }))}</p>
    <div class="order-meta">
      <div><span>${escapeHtml(t('checkout.orderNumber'))}</span><strong dir="ltr">${escapeHtml(order.id)}</strong></div>
      <div><span>${escapeHtml(t('checkout.date'))}</span><strong>${escapeHtml(dateText)}</strong></div>
      <div><span>${escapeHtml(t('checkout.total'))}</span><strong>${formatPrice(order.total)}</strong></div>
    </div>
    <button class="btn btn--primary" type="button" data-success-continue>
      ${escapeHtml(t('checkout.continue'))}
    </button>`;

  checkoutBody.append(wrapper);

  wrapper.querySelector('[data-success-continue]').addEventListener('click', () => {
    closeDialog(checkoutModal);
    window.setTimeout(() => {
      const storeSection = $('#store');
      if (storeSection) {
        storeSection.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      }
    }, 80);
  });

  const successTitle = wrapper.querySelector('h3');
  if (successTitle) {
    successTitle.setAttribute('tabindex', '-1');
    successTitle.focus({ preventScroll: true });
  }
}

function handleCheckoutSubmit() {
  let firstInvalid = null;

  checkoutFields.forEach((input) => {
    const valid = validateField(input);
    if (!valid && !firstInvalid) firstInvalid = input;
  });

  if (firstInvalid) {
    firstInvalid.focus();
    showToast(t('validation.fix'), 'error');
    return;
  }

  const buyer = {
    name: $('#checkout-name').value.trim(),
    email: $('#checkout-email').value.trim()
  };

  /* نحفظ معلومات المشتري لاستخدامها في الطلب القادم */
  storage.setJSON(KEYS.buyer, buyer);

  const paymentInput = checkoutForm.querySelector('input[name="payment"]:checked');

  const order = {
    id: 'NC-' + Date.now().toString(36).toUpperCase().slice(-6),
    date: new Date().toISOString(),
    items: state.cart.map((item) => {
      const product = getProduct(item.id);
      return {
        id: item.id,
        name: product.name[state.lang],
        price: product.price,
        qty: item.qty
      };
    }),
    total: cartTotal(),
    payment: paymentInput ? paymentInput.value : 'card',
    buyer
  };

  /* حفظ آخر طلب على الجهاز */
  storage.setJSON(KEYS.lastOrder, order);

  /* إفراغ السلة بعد نجاح الطلب */
  state.cart = [];
  persistCart();
  console.log('[cart] cleared after checkout');
  renderCart();

  /* إعادة تعيين الموافقة على الشروط للطلب القادم */
  const termsInput = $('#checkout-terms');
  if (termsInput) termsInput.checked = false;

  showCheckoutSuccess(order);
  showToast(t('checkout.successToast'), 'success');
}

$('#checkout-btn').addEventListener('click', openCheckout);

checkoutForm.addEventListener('submit', (event) => {
  event.preventDefault();
  handleCheckoutSubmit();
});

/* ==========================================================================
   15) قائمة الجوال (تظهر عند 720px وأقل)
   ========================================================================== */
const desktopQuery = window.matchMedia('(min-width: 721px)');

function updateMenuLabel() {
  const isOpen = primaryNav.classList.contains('is-open');
  menuToggle.setAttribute('aria-label', t(isOpen ? 'header.closeMenu' : 'header.openMenu'));
}

function setMenu(open) {
  primaryNav.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  updateMenuLabel();
}

menuToggle.addEventListener('click', () => {
  const willOpen = !primaryNav.classList.contains('is-open');

  if (willOpen) {
    setMenu(true);
    /* ننقل التركيز لأول رابط حتى يعمل الكيبورد بسلاسة */
    const firstLink = primaryNav.querySelector('a');
    if (firstLink) {
      window.setTimeout(() => firstLink.focus({ preventScroll: true }), 80);
    }
  } else {
    setMenu(false);
    menuToggle.focus({ preventScroll: true });
  }
});

/* إغلاق القائمة بعد اختيار قسم */
primaryNav.addEventListener('click', (event) => {
  if (!event.target.closest('a')) return;
  setMenu(false);

  /* على الجوال نعيد التركيز لزر القائمة (الرابط أصبح مخفياً) */
  if (!desktopQuery.matches) {
    menuToggle.focus({ preventScroll: true });
  }
});

/* إغلاق القائمة عند النقر خارج الهيدر */
document.addEventListener('click', (event) => {
  if (!primaryNav.classList.contains('is-open')) return;
  if (event.target.closest('#site-header')) return;
  setMenu(false);
});

/* عند تكبير النافذة لعرض أكبر من 720 نغلق قائمة الجوال */
if (typeof desktopQuery.addEventListener === 'function') {
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });
}

/* ==========================================================================
   16) رسائل التنبيه (Toast)
   ========================================================================== */
const toastRegion = $('#toast-region');
const TOAST_ICONS = { success: 'check', error: 'alert', warn: 'alert', info: 'info' };

function showToast(message, type = 'success') {
  const safeType = Object.prototype.hasOwnProperty.call(TOAST_ICONS, type) ? type : 'success';

  const toast = document.createElement('div');
  toast.className = 'toast toast--' + safeType;
  toast.setAttribute('role', safeType === 'error' ? 'alert' : 'status');
  toast.innerHTML =
    '<span class="toast__icon">' + icon(TOAST_ICONS[safeType]) + '</span>' +
    '<span class="toast__msg"></span>';
  toast.querySelector('.toast__msg').textContent = message;

  /* لا نكدّس أكثر من ثلاث رسائل معاً */
  while (toastRegion.children.length >= 3) {
    toastRegion.firstElementChild.remove();
  }

  toastRegion.append(toast);
  window.requestAnimationFrame(() => toast.classList.add('is-visible'));

  window.setTimeout(() => {
    toast.classList.remove('is-visible');
    window.setTimeout(() => toast.remove(), 280);
  }, 3400);
}

/* ==========================================================================
   17) تأثيرات التمرير: ظل الهيدر، زر الأعلى، إبراز القسم الحالي، حركات الظهور
   ========================================================================== */
const siteHeader = $('#site-header');
const toTopButton = $('#to-top');

let scrollTicking = false;
let lastScrollY = 0;

/* مؤشر تقدّم القراءة: يحرّك الجهاز الصغير على الخط من 0% أعلى الصفحة إلى 100% في أسفلها */
function updateReadProgress(y) {
  if (!readRail) return;

  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
  readRail.style.setProperty('--p', progress.toFixed(4));

  if (readRailPct) {
    const percent = Math.max(0, Math.min(100, Math.round(progress * 100)));
    const nextText = percent + '%';
    if (readRailPct.textContent !== nextText) readRailPct.textContent = nextText;
  }
}

function handleScroll() {
  const y = Math.max(0, window.scrollY || window.pageYOffset || 0);
  try {
    localStorage.setItem('novacode_scroll_y', String(Math.round(y)));
  } catch (_) { }

  siteHeader.classList.toggle('is-scrolled', y > 8);
  toTopButton.hidden = y < 500;

  /* الهيدر: يختفي عند النزول في المحتوى، ويعود فوراً عند بدء الصعود */
  const navOpen = primaryNav && primaryNav.classList.contains('is-open');
  if (y <= 90 || y < lastScrollY - 2 || navOpen) {
    siteHeader.classList.remove('is-hidden');
  } else if (y > lastScrollY + 2) {
    siteHeader.classList.add('is-hidden');
  }

  lastScrollY = y;
  updateReadProgress(y);
  scrollTicking = false;
}

/* لوحة المفاتيح: إذا وصل التركيز لأي عنصر داخل الهيدر نُظهره */
siteHeader.addEventListener('focusin', () => {
  siteHeader.classList.remove('is-hidden');
});

window.addEventListener('resize', () => {
  updateReadProgress(Math.max(0, window.scrollY || window.pageYOffset || 0));
}, { passive: true });

/* عند تغيّر طول الصفحة (فلترة المنتجات مثلاً) نحدّث النسبة فوراً */
if ('ResizeObserver' in window) {
  const progressObserver = new ResizeObserver(() => {
    updateReadProgress(Math.max(0, window.scrollY || window.pageYOffset || 0));
  });
  progressObserver.observe(document.body);
}

window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    scrollTicking = true;
    window.requestAnimationFrame(handleScroll);
  }
}, { passive: true });

toTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  const brand = $('.brand');
  if (brand) brand.focus({ preventScroll: true });
});

/* إبراز رابط القسم الظاهر حالياً في شريط التنقل */
function initScrollSpy() {
  if (!('IntersectionObserver' in window)) return;

  const navLinks = $$('.nav__link');
  const NAV_SCROLL_PERCENT = {
    '#home': 1,
    '#store': 23,
    '#contact': 58,
    '#testimonials': 75,
    '#why': 92
  };

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const hash = link.getAttribute('href');
      if (!hash || !hash.startsWith('#')) return;

      if (window.innerWidth > 720) {
        const percent = NAV_SCROLL_PERCENT[hash];
        if (percent === undefined) return;
        event.preventDefault();
        const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const targetTop = Math.round((percent / 100) * max);
        window.scrollTo({
          top: targetTop,
          behavior: reduceMotion.matches ? 'auto' : 'smooth'
        });
        return;
      }

      const targetSection = document.querySelector(hash);
      if (!targetSection) return;
      event.preventDefault();
      const headerHeight = siteHeader ? siteHeader.offsetHeight : 0;
      const extraOffset = hash === '#store' ? 0 : 32;
      const targetTop = Math.max(0, targetSection.getBoundingClientRect().top + window.scrollY - headerHeight + extraOffset);
      window.scrollTo({
        top: targetTop,
        behavior: reduceMotion.matches ? 'auto' : 'smooth'
      });
    });
  });

  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const activeHash = '#' + entry.target.id;

      navLinks.forEach((link) => {
        if (link.getAttribute('href') === activeHash) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

  sections.forEach((section) => spyObserver.observe(section));
}

/* إظهار العناصر تدريجياً عند دخولها الشاشة */
function initReveal() {
  const elements = $$('.reveal');
  if (!elements.length) return;

  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  elements.forEach((element) => revealObserver.observe(element));
}

/* ==========================================================================
   18) ربط أحداث المتجر وبقية الأزرار
   ========================================================================== */
const LOADING_DELAY_MS = 500;

function showAddFeedback(button) {
  const label = button.querySelector('span');
  if (!label) return;
  if (!button.dataset.originalLabel) {
    button.dataset.originalLabel = label.textContent;
  }
  label.textContent = state.lang === 'ar' ? 'تمت الإضافة ✓' : 'Added ✓';
  clearTimeout(button._addedTimer);
  button._addedTimer = setTimeout(() => {
    label.textContent = button.dataset.originalLabel;
  }, 1000);
}

productsGrid.addEventListener('click', (event) => {
  const addButton = event.target.closest('[data-add]');
  if (!addButton) return;
  addToCart(addButton.dataset.add);
  showAddFeedback(addButton);
});

const SEARCH_DEBOUNCE_MS = 300;
let searchDebounceTimer = null;

searchInput.addEventListener('input', () => {
  const raw = searchInput.value;
  searchClear.hidden = raw.length === 0;
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(() => {
    state.search = raw.trim().toLowerCase();
    state.page = 1;
    console.log(`[search] running for "${state.search}"`);
    renderProducts();
  }, SEARCH_DEBOUNCE_MS);
});

searchClear.addEventListener('click', () => {
  state.search = '';
  searchInput.value = '';
  searchClear.hidden = true;
  renderProducts();
  searchInput.focus();
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => setFilter(button.dataset.filter));
});

/* فتح/إغلاق قائمة الترتيب المنسدلة عند النقر على زر "الترتيب" */
sortToggle.addEventListener('click', (event) => {
  event.stopPropagation();
  const willOpen = sortDropdown.hasAttribute('hidden');
  sortDropdown.hidden = !willOpen;
  sortToggle.setAttribute('aria-expanded', String(willOpen));
});

/* إغلاق القائمة عند النقر على أي خيار داخلها */
sortDropdown.querySelectorAll('.sort-option').forEach((button) => {
  button.addEventListener('click', () => {
    const sort = button.dataset.sort;
    setSort(sort);
    sortDropdown.hidden = true;
    sortToggle.setAttribute('aria-expanded', 'false');
  });
});

/* إغلاق القائمة عند النقر خارجها */
document.addEventListener('click', (event) => {
  if (!sortToggle.contains(event.target) && !sortDropdown.contains(event.target)) {
    sortDropdown.hidden = true;
    sortToggle.setAttribute('aria-expanded', 'false');
  }
});

$('#reset-search').addEventListener('click', () => {
  resetSearchAndFilters();
  searchInput.focus();
});

themeToggle.addEventListener('click', () => {
  applyTheme(state.theme === 'dark' ? 'light' : 'dark');
});

langToggle.addEventListener('click', () => {
  setLang(state.lang === 'ar' ? 'en' : 'ar');
});

/* ==========================================================================
   19) التشغيل الأولي
   ========================================================================== */
function init() {
  state.cart = loadCartFromStorage();

  applyTheme(state.theme, false);
  applyTranslations();
  updateMenuLabel();

  renderProducts();
  renderCart();

  updateMessageCount();

  const yearElement = $('#year');
  if (yearElement) yearElement.textContent = String(new Date().getFullYear());

  initScrollSpy();
  initReveal();
  lastScrollY = Math.max(0, window.scrollY || window.pageYOffset || 0);
  handleScroll();
}

init();

window.addEventListener('load', () => {
  if (window.location.hash) return;
  try {
    const savedY = Number(localStorage.getItem('novacode_scroll_y'));
    if (savedY > 0) {
      setTimeout(() => {
        window.scrollTo({ top: savedY, behavior: 'auto' });
      }, 50);
    }
  } catch (_) { }
});

/* التحكم بمؤشر التقدّم (أيقونة اللابتوب) عبر النقر أو السحب */
if (readRail) {
  let isDraggingRail = false;

  function scrollFromRailEvent(event) {
    const rect = readRail.getBoundingClientRect();
    if (!rect.height) return;
    const ratio = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: Math.round(ratio * max), behavior: 'auto' });
  }

  readRail.addEventListener('pointerdown', (event) => {
    isDraggingRail = true;
    readRail.classList.add('is-dragging');
    readRail.setPointerCapture(event.pointerId);
    scrollFromRailEvent(event);
  });

  readRail.addEventListener('pointermove', (event) => {
    if (!isDraggingRail) return;
    scrollFromRailEvent(event);
  });

  function stopDraggingRail(event) {
    if (!isDraggingRail) return;
    isDraggingRail = false;
    readRail.classList.remove('is-dragging');
    if (readRail.hasPointerCapture(event.pointerId)) {
      readRail.releasePointerCapture(event.pointerId);
    }
  }

  readRail.addEventListener('pointerup', stopDraggingRail);
  readRail.addEventListener('pointercancel', stopDraggingRail);
}


/* ضمان ظهور عناصر .reveal عند فتح أدوات المطور أو تغيير حجم النافذة */
function revealVisibleFallback() {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= vh + 40) {
      el.classList.add('is-visible');
    }
  });
}

window.addEventListener('resize', revealVisibleFallback);
window.addEventListener('load', () => setTimeout(revealVisibleFallback, 120));


/* نافذة تفاصيل المنتج (#product-dialog) */
const productDialog = document.getElementById('product-dialog');
if (productDialog) {
  let lastTriggerEl = null;
  let activeDialogProductId = null;

  function openProductDialog(product, triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    activeDialogProductId = product.id;

    const img = document.getElementById('product-dialog-img');
    const title = document.getElementById('product-dialog-title');
    const category = document.getElementById('product-dialog-category');
    const desc = document.getElementById('product-dialog-desc');
    const price = document.getElementById('product-dialog-price');
    const addBtn = document.getElementById('product-dialog-add');

    if (img) {
      img.src = product.image;
      img.alt = product.name[state.lang];
    }
    if (title) title.textContent = product.name[state.lang];
    if (category) category.textContent = t('category.' + product.category);
    if (desc) desc.textContent = product.desc[state.lang];
    if (price) price.textContent = formatPrice(product.price);
    if (addBtn) {
      addBtn.disabled = Boolean(product.soldOut);
      const label = addBtn.querySelector('span');
      if (label) label.textContent = t(product.soldOut ? 'product.soldOutBtn' : 'product.add');
    }

    document.body.style.overflow = 'hidden';
    productDialog.showModal();
  }

  function closeProductDialog() {
    if (productDialog.open) productDialog.close();
  }

  productDialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  });

  productDialog.addEventListener('click', (event) => {
    if (event.target === productDialog) closeProductDialog();
  });

  const closeBtn = document.getElementById('product-dialog-close');
  if (closeBtn) closeBtn.addEventListener('click', closeProductDialog);

  const dialogAddBtn = document.getElementById('product-dialog-add');
  if (dialogAddBtn) {
    dialogAddBtn.addEventListener('click', () => {
      if (!activeDialogProductId) return;
      addToCart(activeDialogProductId);
      showAddFeedback(dialogAddBtn);
      closeProductDialog(); // إغلاق النافذة بعد الإضافة للسلة
    });
  }

  /* إغلاق النافذة عند النقر خارجها (برا بطاقة المنتج) */
  productDialog.addEventListener('click', (event) => {
    const rect = productDialog.getBoundingClientRect();
    const isInside = (
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom
    );
    if (!isInside) closeProductDialog();
  });

  productsGrid.addEventListener('click', (event) => {
    if (event.target.closest('[data-add]')) return;
    const card = event.target.closest('.product-card');
    if (!card || card.classList.contains('product-card--soldout')) return;
    const addBtn = card.querySelector('[data-add]');
    if (!addBtn) return;
    const product = getProduct(addBtn.dataset.add);
    if (product) openProductDialog(product, card);
  });
}
