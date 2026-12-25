import { useEffect, useState } from "react";
import { categories } from "../data/projects";
import type { Language } from "../data/translations";

function readLocation() {
  const params = new URLSearchParams(window.location.search);
  return {
    language: (params.get("lang") === "ar" ? "ar" : "en") as Language,
    category: categories.find(item => item.id === params.get("collection")) ?? null,
  };
}
function updateURL(language: Language, categoryId: string | null) {
  const url = new URL(window.location.href);
  if (language === "ar") url.searchParams.set("lang", "ar");
  else url.searchParams.delete("lang");
  if (categoryId) url.searchParams.set("collection", categoryId);
  else url.searchParams.delete("collection");
  return url;
}
export function usePortfolioLocation() {
  const [location, setLocation] = useState(readLocation);
  useEffect(() => {
    const sync = () => setLocation(readLocation());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  const setLanguage = (language: Language) => {
    if (window.location.protocol === "file:") { setLocation({ ...location, language }); return; }
    history.replaceState(history.state, "", updateURL(language, location.category?.id ?? null));
    setLocation(readLocation());
  };
  const open = (categoryId: string) => {
    if (location.category?.id === categoryId) return;
    if (window.location.protocol === "file:") { setLocation({ ...location, category: categories.find(item => item.id === categoryId) ?? null }); return; }
    history.pushState({ ...history.state, iccCollection: categoryId }, "", updateURL(location.language, categoryId));
    setLocation(readLocation());
  };
  const close = () => {
    if (window.location.protocol === "file:") { setLocation({ ...location, category: null }); return; }
    if (history.state?.iccCollection === location.category?.id) {
      history.back();
      return;
    }
    // Direct/shared URLs have no portfolio entry to return to.
    history.replaceState({ ...history.state, iccCollection: null }, "", updateURL(location.language, null));
    setLocation(readLocation());
  };
  return { ...location, setLanguage, open, close };
}
