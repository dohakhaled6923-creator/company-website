#NovaCode 
 يوفر حلولاً برمجية مبتكرة وأدوات رقمية لدعم وتسريع نمو المشاريع .
 تساعدك منصتنا الرقمية على بناء وإطلاق منتجاتك بكفاءة واحترافية .
#NovaCode  

هذا الموقع هو متجر إلكتروني موجه للشركات وأصحاب المشاريع لعرض خدماتهم ومنتجاتهم، ونقوم بجلب بيانات المنتجات مباشرة من ملفات المشروع البرمجية .

##The pages
|     Page     |     File     |     What it does    |
|---------------------------------------------------|
| Landing page |`index.html`  | عرض الواجهة الرئيسية للموقع |
| Store        | `store.html` |    عرض منتجات المتجر   |
| Legal        |  `legal.html`|   عرض الصفحة القانونية   |

##How it's built
 الموقع يعتمد على للهيكل والتصميم وجلب البيانات وتفاعل المستخدمين  html,css,js

##Features
حركات تمرير ناعمة، دعم كامل للغتين العربية والانجليزية، الوضعين النهاري واليلي، خاصية البحث والترتيب، مؤشر تمرير تفاعلي يعرض نسبة انجاز القراءة 

##How to run it
 استخرج المشروع او حمله وافتح ملف index.html مباشرة باي متصفح

## Mapping: API field → JavaScript → HTML
 يتم جلب البيانات من API عن طريق js وعرض المنتجات وتحديث عناصر الصفحة بشكل تلقائي
 حقل الـ API اسم الـ Class الوصف
 |                              Class                             |                                      الملفات          | الدور        |
| --------------------------------------------------------------- | ---------------------------------------- | -------------------- |
| `site-header`, `header__inner`, `nav`, `nav__list`, `nav__link` | `index.html`, `legal.html`, `store.html` |       الهيدر والتنقل       |
| `brand`, `brand__*`                                             | `index.html`, `legal.html`, `store.html` |       الشعار والهوية      |
| `icon-btn`, `btn`, `btn--*`, `chip`, `is-active`                |        `index.html`, `legal.html`        |   الأزرار والتبويبات والفلترة  |
| `bg-fx`, `hero`, `trust`, `section`, `section--alt`             | `index.html`                             | الخلفية، البطل، الأدوات، الأقسام |
| `showcase`, `float-card`, `stat`, `gradient-text`               | `index.html`                             |    المعاينة والإحصائيات     |
| `search`, `products`, `products-grid`, `product-card`, `badge`, `price` | `index.html`, `store.html`       |      البحث والمنتجات     |
| `contact`, `form-card`, `field`, `testimonials`, `features`     | `index.html`                             |    التواصل، الآراء، المزايا  |
| `site-footer`, `footer__*`, `socials`, `read-rail`, `to-top`    | `index.html`, `legal.html`, `store.html` |    التذييل ومؤشر القراءة    |
| `scrim`, `cart-drawer`, `modal`, `checkout-*`, `toast-region`, `product-dialog` | `index.html`             | السلة، النوافذ، الدفع، التنبيهات  |
| `page-header`, `legal-nav`, `legal-card`, `sr-only`             | `legal.html`, `store.html`               |  الصفحات الفرعية والوصولية  |
```[cite: 1, 2, 4]
## What I found about the API
  - البيانات بتيجي من الـ API بشكل ديناميكي وبتشمل تفاصيل المنتجات (مثل الأسماء، الأسعار، والصور) عشان تتحدث عناصر HTML تلقائياً.
- الفلترة، البحث، والترقيم (Pagination) شغالين في الواجهة حسب حالة التطبيق، وإرسال السلة حالياً بدون ربط بسيرفر حقيقي.


##What I learned
 - تعلمت كيف أربط البيانات القادمة من الـ API عبر JavaScript وأعرضها ديناميكياً داخل عناصر HTML دون إعادة تحميل الصفحة.
- فهمت كيف أنظّم تدفق الحالة من الجلب والفلترة والبحث والترتيب حتى بناء البطاقات.
- جرّبت ضبط اتجاه RTL والوضع الليلي/النهاري مع الحفاظ على وضوح الواجهة.
- سألت الذكاء الاصطناعي "لماذا؟" حول قرار معماري في المشروع، وتعلّمت أهمية فصل منطق البيانات عن العرض لتسهيل الصيانة.

## Screenshots
- evidence/network.png: يوضح طلب الـ API واستجابته.
- evidence/landing-rtl.png: الصفحة الرئيسية باتجاه RTL.
- evidence/store-skeleton.png: حالة التحميل المؤقتة في المتجر.
- evidence/cart-modal.png: نافذة أو عرض سلة التسوق
 
