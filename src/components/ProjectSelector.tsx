import { useId, useState } from "react";
import { Globe, Smartphone, ShoppingBag, LayoutDashboard, Sparkles, Check } from "lucide-react";
import { copy, type Language } from "../data/translations";
import { WhatsAppCTA } from "./MotionLink";
import { trackPortfolioEvent } from "../analytics";

const services = [
  { id: "website", icon: Globe, en: "Website", ar: "موقع إلكتروني", enPhrase: "a website", arPhrase: "موقع إلكتروني" },
  { id: "app", icon: Smartphone, en: "Mobile App", ar: "تطبيق موبايل", enPhrase: "a mobile app", arPhrase: "تطبيق موبايل" },
  { id: "store", icon: ShoppingBag, en: "E-commerce", ar: "متجر إلكتروني", enPhrase: "an e-commerce store", arPhrase: "متجر إلكتروني" },
  { id: "system", icon: LayoutDashboard, en: "Business System", ar: "نظام إدارة أعمال", enPhrase: "a business management system", arPhrase: "نظام إدارة أعمال" },
  { id: "other", icon: Sparkles, en: "Not sure yet", ar: "أحتاج إلى اقتراح", enPhrase: "", arPhrase: "" },
] as const;

export function ProjectSelector({ language, paused }: { language: Language; paused: boolean }) {
  const [selected, setSelected] = useState<string | null>(null);
  const groupId = useId();
  const t = copy[language];
  const service = services.find(item => item.id === selected);
  const message = !service ? t.whatsappMessage
    : service.id === "other"
      ? (language === "ar" ? `مرحبًا فريق ICC، اطلعت على أعمالكم. ${t.notSureMessage} هل يمكننا مناقشة التفاصيل؟` : `Hello ICC team, I’ve explored your portfolio. ${t.notSureMessage} Could we discuss the details?`)
      : (language === "ar"
        ? `مرحبًا فريق ICC، اطلعت على أعمالكم وأنا مهتم بتطوير ${service.arPhrase} لنشاطي. هل يمكننا ترتيب موعد لمناقشة تفاصيل المشروع؟`
        : `Hello ICC team, I’ve explored your portfolio and I’m interested in developing ${service.enPhrase} for my business. Could we arrange a consultation to discuss the project?`);
  return <div className="project-selector">
    <fieldset className="project-options">
      <legend>{t.projectQuestion}</legend>
      <p className="selector-hint" id={groupId + "-hint"}>{t.projectHint}</p>
      <div className="option-grid" aria-describedby={groupId + "-hint"}>
        {services.map(({id, icon: Icon, ...service}) => <label key={id} className={`project-option${selected === id ? " is-selected" : ""}`}>
          <input type="radio" name={groupId} value={id} checked={selected === id} onChange={() => { setSelected(id); trackPortfolioEvent("project_type_select", { language, project_type: id, placement: "selector" }); }}/>
          <Icon className="option-icon" size={19} aria-hidden="true"/>
          <span>{service[language]}</span>
          <span className="option-check" aria-hidden="true">{selected === id && <Check size={13}/>}</span>
        </label>)}
      </div>
    </fieldset>
    <WhatsAppCTA language={language} paused={paused} messageOverride={message} label={t.projectSend} className="selector-cta" placement="selector" projectType={service?.id ?? "unspecified"}/>
  </div>;
}
