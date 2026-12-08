// Apply the saved theme, or the visitor's system preference, before the page paints.
// Loaded synchronously in <head> so there is no flash of the wrong theme.
(function () {
    var root = document.documentElement;
    var barColors = { dark: '#18191c', light: '#ffffff', funky: '#ffd23f' };

    // Sets the theme and matches the mobile browser's address bar to it
    window.applyTheme = function (theme) {
        root.setAttribute('data-theme', theme);
        var meta = document.querySelector('meta[name="theme-color"]');
        if (!meta) {
            meta = document.createElement('meta');
            meta.name = 'theme-color';
            document.head.appendChild(meta);
        }
        meta.content = barColors[theme];
    };

    var theme = null;
    try {
        theme = localStorage.getItem('theme');
    } catch (e) {}

    // First visit (or nothing saved): start in the funky theme
    if (!barColors[theme]) {
        theme = 'funky';
    }

    window.applyTheme(theme);
})();
