(function () {
  "use strict";

  var STORAGE_KEY = "nw-theme";
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var button = null;

  function storedTheme() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function systemTheme() {
    return media && media.matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    updateButton(theme);
  }

  function updateButton(theme) {
    if (!button) return;
    var dark = theme === "dark";
    button.setAttribute("aria-pressed", dark ? "true" : "false");
    button.setAttribute("aria-label", dark ? "切换到浅色主题" : "切换到深色主题");
    button.setAttribute("title", dark ? "切换到浅色主题" : "切换到深色主题");
  }

  function createButton() {
    button = document.createElement("button");
    button.id = "theme-toggle";
    button.type = "button";
    button.setAttribute("aria-pressed", root.dataset.theme === "dark" ? "true" : "false");
    button.setAttribute("aria-label", root.dataset.theme === "dark" ? "切换到浅色主题" : "切换到深色主题");
    button.setAttribute("title", root.dataset.theme === "dark" ? "切换到浅色主题" : "切换到深色主题");
    button.innerHTML =
      '<svg class="icon-sun" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">' +
      '<circle cx="12" cy="12" r="4"></circle>' +
      '<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"></path>' +
      '</svg>' +
      '<svg class="icon-moon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z"></path>' +
      '</svg>';
    button.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (error) {
        // 浏览器禁用存储时，当前页面仍可正常切换。
      }
    });
    document.body.insertBefore(button, document.body.firstChild);
  }

  applyTheme(storedTheme() || systemTheme());
  createButton();

  if (media) {
    var onSystemChange = function (event) {
      if (!storedTheme()) applyTheme(event.matches ? "dark" : "light");
    };
    if (media.addEventListener) {
      media.addEventListener("change", onSystemChange);
    } else if (media.addListener) {
      media.addListener(onSystemChange);
    }
  }

  window.addEventListener("storage", function (event) {
    if (event.key !== STORAGE_KEY) return;
    applyTheme(storedTheme() || systemTheme());
  });
})();
