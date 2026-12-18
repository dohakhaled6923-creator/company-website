/* ==========================================================================
   landing.js — سكريبت مساعد للصفحة الرئيسية (index.html)
   يعمل بتوافق كامل مع scripts/app.js دون التأثير على سلوك الموقع الحالي.
   ========================================================================== */
(() => {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const heroCta = document.querySelector('.hero__actions .btn--primary');
    if (heroCta) {
      heroCta.setAttribute('data-landing-ready', 'true');
    }
  });
})();
