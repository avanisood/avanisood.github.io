(() => {
  const root = document.documentElement;
  const deviceTheme = window.matchMedia('(prefers-color-scheme: dark)');
  const storageKey = 'avani-site-theme';

  try {
    const savedTheme = window.localStorage.getItem(storageKey);
    if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
  } catch {
    // The device setting still applies when storage is unavailable.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    const isDark = () => (root.dataset.theme ?? (deviceTheme.matches ? 'dark' : 'light')) === 'dark';
    const updateToggle = () => toggle.setAttribute('aria-pressed', String(isDark()));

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
    updateToggle();
    toggle.hidden = false;
  });
})();
