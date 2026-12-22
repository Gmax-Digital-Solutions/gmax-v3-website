"use client";

import Link from "next/link";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { COOKIE_SETTINGS_EVENT, consentSnapshot, parseConsent, setConsent, subscribeConsent } from "@/lib/consent";
import { routes } from "@/lib/links";
import "./cookie-banner.css";

/**
 * Cookie banner with three choices: Accept all, Essential only, Manage.
 * "Accept all" and "Essential only" are deliberately equal in size and weight (no nudging).
 * Shows until the visitor chooses; reopens from the footer's "Cookie settings" link.
 * Non-modal: the page stays usable behind it.
 */
export function CookieBanner() {
  const snap = useSyncExternalStore(subscribeConsent, consentSnapshot, () => "ssr");
  const [reopened, setReopened] = useState(false);
  const [manage, setManage] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const titleId = useId();
  const switchId = useId();

  useEffect(() => {
    const open = () => {
      setAnalytics(parseConsent(consentSnapshot())?.analytics ?? false);
      setManage(true);
      setReopened(true);
    };
    window.addEventListener(COOKIE_SETTINGS_EVENT, open);
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, open);
  }, []);

  if (snap === "ssr") return null;
  if (!reopened && parseConsent(snap)) return null;

  const choose = (a: boolean) => {
    setConsent(a);
    setReopened(false);
    setManage(false);
  };

  return (
    <div className="gx-ck" role="dialog" aria-modal="false" aria-labelledby={titleId}>
      <div className="gx-ck-head">
        <span id={titleId} className="mono text-teal">
          {manage ? "Cookie settings" : "Cookies"}
        </span>
        {reopened && (
          <button type="button" className="gx-ck-x" aria-label="Close cookie settings" onClick={() => setReopened(false)}>
            <span aria-hidden="true">×</span>
          </button>
        )}
      </div>

      <p className="gx-ck-text">
        We use essential storage to run the site. With your OK, we’d also use analytics cookies to see which pages are useful, so we can
        improve them. No advertising cookies, ever. <Link href={routes.cookies}>Cookie Policy</Link>
      </p>

      {manage && (
        <div className="gx-ck-opts">
          <div className="gx-ck-row">
            <div>
              <span className="gx-ck-name">Essential</span>
              <span className="gx-ck-desc">Remembers your choices and protects our forms from spam. Always on.</span>
            </div>
            <span className="gx-ck-switch is-locked" aria-hidden="true">
              <i />
            </span>
          </div>
          <div className="gx-ck-row">
            <div>
              <label htmlFor={switchId} className="gx-ck-name">
                Analytics
              </label>
              <span className="gx-ck-desc">Counts visits and shows which pages help. Google Analytics, Microsoft Clarity, PostHog.</span>
            </div>
            <button
              id={switchId}
              type="button"
              role="switch"
              aria-checked={analytics}
              className={`gx-ck-switch ${analytics ? "is-on" : ""}`}
              onClick={() => setAnalytics((v) => !v)}
            >
              <i />
            </button>
          </div>
        </div>
      )}

      <div className="gx-ck-actions">
        {manage ? (
          <>
            <button type="button" className="gx-ck-btn gx-ck-save" onClick={() => choose(analytics)}>
              Save choices
            </button>
            <button type="button" className="gx-ck-btn" onClick={() => choose(true)}>
              Accept all
            </button>
          </>
        ) : (
          <>
            <button type="button" className="gx-ck-btn" onClick={() => choose(true)}>
              Accept all
            </button>
            <button type="button" className="gx-ck-btn" onClick={() => choose(false)}>
              Essential only
            </button>
            <button
              type="button"
              className="gx-ck-link"
              onClick={() => {
                setAnalytics(false);
                setManage(true);
              }}
            >
              Manage
            </button>
          </>
        )}
      </div>
    </div>
  );
}
