import { inject, pageview } from "@vercel/analytics";
import { categories } from "./data/projects";
import type { Language } from "./data/translations";

const liveHost = "icc-selected-work.vercel.app";
const live = import.meta.env.PROD && typeof window !== "undefined" && window.location.protocol === "https:" && window.location.hostname === liveHost;
const configuredId = import.meta.env.VITE_GA4_MEASUREMENT_ID?.trim() ?? "";
const gaId = /^G-[A-Z0-9]{4,20}$/.test(configuredId) ? configuredId : "";
const consentKey = "icc-analytics-consent-v1";
type Consent = "granted" | "denied";
type EventName = "collection_open" | "project_open" | "project_type_select" | "whatsapp_click" | "phone_click" | "start_project_click" | "collection_share";
type EventProperties = {
  language: Language;
  industry?: string;
  project_id?: string;
  project_type?: "website" | "app" | "store" | "system" | "other" | "unspecified";
  placement?: "hero" | "selector" | "mobile_dock" | "collection" | "collection_mobile" | "contact";
};
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [key: `ga-disable-${string}`]: boolean | undefined;
};
const analyticsWindow = () => window as unknown as AnalyticsWindow;
export const gaConfigured = live && Boolean(gaId);
let vercelStarted = false;
let gaStarted = false;
let preference: Consent | null = null;
let route = "/";
let currentLanguage: Language = "en";

export function getAnalyticsConsent(): Consent | null {
  if (preference) return preference;
  try {
    const saved = localStorage.getItem(consentKey);
    if (saved === "granted" || saved === "denied") preference = saved;
  } catch { /* disabled storage does not break the portfolio */ }
  return preference;
}

function safeRoute(categoryId?: string | null) {
  return categories.some(item => item.id === categoryId) ? `/collections/${categoryId}` : "/";
}

function cleanURL(value: string) {
  try {
    const url = new URL(value, window.location.origin);
    if (url.origin !== window.location.origin) return null;
    // Never send arbitrary query strings, fragments or personal information.
    url.search = "";
    url.hash = "";
    return url.toString();
  } catch { return null; }
}
function startVercelAnalytics() {
  if (!live || vercelStarted) return;
  vercelStarted = true;
  try {
    inject({ mode: "production", disableAutoTrack: true, beforeSend: event => {
      const url = cleanURL(event.url);
      return url ? { ...event, url } : null;
    } });
  } catch { /* analytics must never affect navigation */ }
}

function sendGAPageView() {
  if (!gaStarted || getAnalyticsConsent() !== "granted") return;
  analyticsWindow().gtag?.("event", "page_view", {
    page_location: window.location.origin + route,
    page_title: route === "/" ? "ICC – Selected Work" : `ICC – ${route.split("/").pop()}`,
    page_referrer: "", // no uncontrolled referrer URL
    language: currentLanguage,
    send_to: gaId,
  });
}
function startGA() {
  if (!gaConfigured || getAnalyticsConsent() !== "granted" || gaStarted) return;
  gaStarted = true;
  const w = analyticsWindow();
  w[`ga-disable-${gaId}`] = false;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function () { w.dataLayer?.push(arguments); };
  w.gtag("consent", "default", {
    analytics_storage: "granted", ad_storage: "denied",
    ad_user_data: "denied", ad_personalization: "denied",
  });
  w.gtag("js", new Date());
  w.gtag("config", gaId, {
    send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
    page_location: window.location.origin + route,
    page_referrer: "",
  });
  const script = document.createElement("script");
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaId);
  script.async = true;
  script.dataset.iccAnalytics = "ga4";
  document.head.appendChild(script);
  sendGAPageView();
}

export function setAnalyticsConsent(value: Consent) {
  if (!gaConfigured) return;
  preference = value;
  try { localStorage.setItem(consentKey, value); } catch { /* in-memory preference still applies */ }
  const w = analyticsWindow();
  if (value === "granted") {
    if (!gaStarted) { startGA(); return; }
    w[`ga-disable-${gaId}`] = false;
    w.gtag?.("consent", "update", { analytics_storage: "granted" });
    sendGAPageView();
  } else if (gaStarted) {
    w[`ga-disable-${gaId}`] = true;
    w.gtag?.("consent", "update", { analytics_storage: "denied" });
  }
}

let lastScreen: string | null = null;
export function trackPortfolioScreen(categoryId: string | null | undefined, language: Language) {
  if (!live) return;
  route = safeRoute(categoryId);
  currentLanguage = language;
  startVercelAnalytics();
  // A collection is a real full-screen view. Count once when it opens, not on every render.
  if (lastScreen === route) return;
  lastScreen = route;
  try { pageview({ route, path: route }); } catch { /* navigation always wins */ }
  if (getAnalyticsConsent() === "granted") {
    if (!gaStarted) startGA();
    else sendGAPageView();
    if (categoryId) trackPortfolioEvent("collection_open", { industry: categoryId, language });
  }
}

export function trackPortfolioEvent(name: EventName, properties: EventProperties) {
  if (!gaConfigured || !gaStarted || getAnalyticsConsent() !== "granted") return;
  // All callers pass stable internal category/service IDs, never message bodies or phone numbers.
  try { analyticsWindow().gtag?.("event", name, { ...properties, send_to: gaId, page_location: window.location.origin + route, page_referrer: "" }); }
  catch { /* analytics must never delay or prevent the action */ }
}
