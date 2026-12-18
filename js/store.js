/* ==========================================================================
   store.js — سكريبت صفحة المتجر (store.html)
   يدعم البحث السريع والتركيز على حقل البحث عند الضغط على "/"
   ========================================================================== */
(() => {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('store-search');
    if (!searchInput) return;

    document.addEventListener('keydown', (event) => {
      if (event.key === '/' && document.activeElement !== searchInput) {
        const tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        event.preventDefault();
        searchInput.focus();
      }
    });
  });
})();
