;(function () {
  try {
    var STORAGE_KEY = 'portfolio-theme'
    var theme = localStorage.getItem(STORAGE_KEY)
    var isDark =
      theme === 'dark' ||
      ((!theme || theme === 'system') &&
        window.matchMedia('(prefers-color-scheme: dark)').matches)
    if (isDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#171715' : '#F2F0E3')
    }
  } catch (e) {
    // Silently fall back to light if storage access is restricted
  }
})()
