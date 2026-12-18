/* ==========================================================================
   legal.js — سكريبت صفحة السياسات والشروط (legal.html)
   يدير التبويبات مع aria-selected وإظهار قسم واحد فقط، وتحديد التبويب عبر الرابط
   ========================================================================== */
(() => {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
    const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
    if (!tabs.length || !panels.length) return;

    function activateTab(targetId, updateHash = false) {
      const validId = panels.some((panel) => panel.id === targetId) ? targetId : 'privacy';

      tabs.forEach((tab) => {
        const isSelected = tab.getAttribute('aria-controls') === validId;
        tab.setAttribute('aria-selected', String(isSelected));
        tab.classList.toggle('is-active', isSelected);
      });

      panels.forEach((panel) => {
        panel.hidden = panel.id !== validId;
      });

      if (updateHash) {
        history.replaceState(null, '', '#' + validId);
      }
    }

    function syncFromHash() {
      const hashId = window.location.hash.replace('#', '');
      activateTab(hashId || 'privacy');
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('aria-controls');
        if (targetId) activateTab(targetId, true);
      });
    });

    window.addEventListener('hashchange', syncFromHash);
    syncFromHash();
  });
})();
