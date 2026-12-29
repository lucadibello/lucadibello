// Loaded before first paint so the page never flashes the wrong theme.
(() => {
  const system = matchMedia("(prefers-color-scheme: dark)");
  const apply = () => {
    let saved = null;
    try {
      saved = localStorage.getItem("theme");
    } catch {
      // Storage can be blocked: follow the system.
    }
    const dark = saved ? saved === "dark" : system.matches;
    document.documentElement.classList.toggle("dark", dark);
  };
  apply();
  system.addEventListener("change", apply);
})();
