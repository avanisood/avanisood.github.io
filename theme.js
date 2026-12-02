(() => {
  const root = document.documentElement;
  const deviceTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'avani-site-theme';

  const syncSavedTheme = () => {
    try {
      const savedTheme = window.localStorage.getItem(storageKey);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        root.dataset.theme = savedTheme;
      } else {
        delete root.dataset.theme;
      }
    } catch {
      // The device setting still applies when storage is unavailable.
    }
  };
  syncSavedTheme();

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    const isDark = () => (root.dataset.theme ?? (deviceTheme.matches ? 'dark' : 'light')) === 'dark';
    const updateToggle = () => toggle.setAttribute('aria-pressed', String(isDark()));
    const syncToggle = () => {
      syncSavedTheme();
      updateToggle();
    };

    toggle.addEventListener('click', () => {
      root.dataset.theme = isDark() ? 'light' : 'dark';
      updateToggle();
      try {
        window.localStorage.setItem(storageKey, root.dataset.theme);
      } catch {
        // The selected theme still applies to the current page.
      }
    });
    deviceTheme.addEventListener('change', updateToggle);
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) syncToggle();
    });
    window.addEventListener('storage', (event) => {
      if (event.key === storageKey || event.key === null) syncToggle();
    });
    updateToggle();
    toggle.hidden = false;
  });
})();
