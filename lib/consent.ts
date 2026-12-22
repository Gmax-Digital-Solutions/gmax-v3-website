"use client";

/**
 * Cookie consent, chosen in the cookie banner (components/site/CookieBanner.tsx).
 * Stored in localStorage as "gx-consent" = {"v":1,"analytics":true|false,"at":"<ISO date>"}.
 *
 * Rule for every analytics tool (GA4, Clarity, PostHog): load it ONLY when hasAnalyticsConsent() is true,
 * and listen for CONSENT_EVENT so it can start after the visitor accepts without a page reload.
 * Bump VERSION when the cookie list changes in a way that needs fresh consent: everyone sees the banner again.
 */
const KEY = "gx-consent";
const VERSION = 1;
export const CONSENT_EVENT = "gx-consent-change";
export const COOKIE_SETTINGS_EVENT = "gx-cookie-settings";

export type Consent = { v: number; analytics: boolean; at: string };

const listeners = new Set<() => void>();

/** Raw stored value (a stable string, so it works as a useSyncExternalStore snapshot). */
export function consentSnapshot(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function parseConsent(raw: string | null): Consent | null {
  if (!raw) return null;
  try {
    const c = JSON.parse(raw) as Consent;
    return c && c.v === VERSION && typeof c.analytics === "boolean" ? c : null;
  } catch {
    return null;
  }
}

export const getConsent = () => parseConsent(consentSnapshot());
export const hasAnalyticsConsent = () => getConsent()?.analytics === true;

export function setConsent(analytics: boolean) {
  const value: Consent = { v: VERSION, analytics, at: new Date().toISOString() };
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch {}
  listeners.forEach((l) => l());
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

export function subscribeConsent(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** Reopens the banner with the settings panel (footer "Cookie settings" link, Cookie Policy page). */
export function openCookieSettings() {
  window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
}
