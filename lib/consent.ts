/** The visitor's choice about analytics and advertising cookies. Nothing optional loads before they say yes. */
export type Consent = "all" | "necessary";
const KEY = "ventura-cookie-choice";
/** Fired on window to open the cookie banner again (the "Cookie settings" button in the footer). */
export const OPEN_COOKIE_SETTINGS = "ventura:cookie-settings";

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === "all" || v === "necessary" ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(c: Consent) {
  try {
    window.localStorage.setItem(KEY, c);
  } catch {
    /* private mode: the banner asks again next time */
  }
}

/** Removes the cookies and stored values that Google, Meta and Ahrefs left on this site. */
export function clearTrackers() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  for (const pair of document.cookie.split(";")) {
    const name = pair.split("=")[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl|_fbp|_fbc)/.test(name)) continue;
    for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ""}`;
  }
  try {
    for (const k of Object.keys(window.localStorage)) if (/^(_gcl|lastExternalReferrer)/.test(k)) window.localStorage.removeItem(k);
  } catch {
    /* nothing stored */
  }
}
