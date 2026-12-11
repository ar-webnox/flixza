/**
 * Server-safe constants for the pre-paint script. Deliberately NOT a "use client" module:
 * the root layout (a Server Component) inlines THEME_INIT_SCRIPT and a value imported from a
 * client module would arrive as a client reference instead of the string.
 */

export const THEME_KEY = "flixza-theme";
export const PREFS_KEY = "flixza:prefs:v1";
export const THEME_COLORS = { dark: "#090b1f", light: "#f6f5fd" } as const;

/** Runs before first paint (inlined in <head>): applies the theme and stored display preferences with no flash. */
export const THEME_INIT_SCRIPT = `(function(){try{var p=localStorage.getItem("${THEME_KEY}")||"system";var d=p==="dark"||(p!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=d?"dark":"light";var e=document.documentElement;e.dataset.theme=r;e.style.colorScheme=r;try{var q=JSON.parse(localStorage.getItem("${PREFS_KEY}")||"{}");if(q.density==="compact")e.dataset.density="compact";if(q.hoverPreviews===false)e.dataset.previews="off";}catch(_){}}catch(_){document.documentElement.dataset.theme="dark";}})();`;
