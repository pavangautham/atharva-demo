export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "agastya-theme";
const EVENT = "agastya:theme";

/**
 * Inline script run in <head> before first paint. Picks the theme from
 * `?theme=light|dark` (handy for sending the client a direct link), then a
 * previously chosen theme, then the configured default. Prevents a flash
 * of the wrong theme.
 */
export function themeBootScript(defaultTheme: Theme) {
  return `(function(){var d=document.documentElement;d.classList.add('js');try{var q=new URLSearchParams(location.search).get('theme');var t=(q==='light'||q==='dark')?q:localStorage.getItem('${THEME_STORAGE_KEY}');if(t!=='light'&&t!=='dark')t='${defaultTheme}';if(q)localStorage.setItem('${THEME_STORAGE_KEY}',t);if(t==='light')d.setAttribute('data-theme','light');}catch(e){}})();`;
}

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

export function setTheme(theme: Theme) {
  const apply = () => {
    const root = document.documentElement;
    if (theme === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* storage unavailable — theme still applies for this visit */
    }
    window.dispatchEvent(new Event(EVENT));
  };

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (!reduce && typeof doc.startViewTransition === "function") doc.startViewTransition(apply);
  else apply();
}

export function subscribeTheme(callback: () => void) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}
