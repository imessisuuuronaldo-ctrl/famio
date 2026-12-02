(function() {
  function fixQuickButtons() {
    document.querySelectorAll('button').forEach(btn => {
      const t = btn.textContent.trim();
      if (['Молоко', 'Хлеб', 'Яйца', 'Вода', 'Сыр', 'Фрукты', 'Овощи'].some(w => t.includes(w)) && btn.offsetHeight < 45) {
        btn.style.cssText = 'background: rgba(101,116,81,0.18) !important; color: #EFE6D8 !important; border: 1px solid rgba(168,177,142,0.38) !important; border-radius: 999px !important; padding: 6px 12px !important; margin: 3px !important; font-size: 13px !important; display: inline-flex !important; align-items: center !important; gap: 5px !important;';
      }
    });
  }
  setInterval(fixQuickButtons, 700);
})();
