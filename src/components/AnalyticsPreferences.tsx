import { useState } from "react";
import { gaConfigured, getAnalyticsConsent, setAnalyticsConsent } from "../analytics";
import type { Language } from "../data/translations";

export function AnalyticsPreferences({ language }: { language: Language }) {
  const [open, setOpen] = useState(() => gaConfigured && getAnalyticsConsent() === null);
  if (!gaConfigured) return null;
  const ar = language === "ar";
  const choose = (value: "granted" | "denied") => {
    setAnalyticsConsent(value);
    setOpen(false);
  };
  return <>
    <button className="footer-motion analytics-preference" type="button" onClick={() => setOpen(v => !v)} aria-expanded={open}>
      {ar ? "تفضيلات الخصوصية" : "Privacy preferences"}
    </button>
    {open && <aside className="analytics-notice" role="region" aria-label={ar ? "إعدادات التحليلات" : "Analytics preferences"}>
      <p>{ar ? "هل تسمح بإحصائيات التفاعل الاختيارية لمساعدتنا على تحسين تجربة الموقع؟ يمكنك تغيير اختيارك من تفضيلات الخصوصية." : "Allow optional interaction analytics to help us improve this site? You can change your choice in Privacy preferences."}</p>
      <div className="analytics-notice-actions">
        <button className="control" type="button" onClick={() => choose("denied")}>{ar ? "رفض" : "Decline"}</button>
        <button className="control" type="button" onClick={() => choose("granted")}>{ar ? "سماح" : "Allow"}</button>
      </div>
    </aside>}
  </>;
}
