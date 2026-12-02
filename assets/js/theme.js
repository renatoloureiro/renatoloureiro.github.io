// Light/dark theme: follows the system setting until the visitor picks one.
(() => {
  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  const applyTheme = () => {
    root.dataset.theme = localStorage.getItem("theme") || (systemDark.matches ? "dark" : "light");
  };

  applyTheme();
  systemDark.addEventListener("change", applyTheme);

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("theme-toggle").addEventListener("click", () => {
      localStorage.setItem("theme", root.dataset.theme === "dark" ? "light" : "dark");
      applyTheme();
    });
  });
})();
