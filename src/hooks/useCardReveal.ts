import { useLayoutEffect, type RefObject } from "react";

// A single observer for category cards. The card itself stays mounted and clickable.
export function useCardReveal(gridRef: RefObject<HTMLDivElement | null>, paused: boolean) {
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const mobile = window.matchMedia("(max-width: 720px)");
    const cards = Array.from(grid.querySelectorAll<HTMLButtonElement>(".category-card"));
    let observer: IntersectionObserver | null = null;
    let generation = 0;

    const reveal = (card: HTMLButtonElement, delay = 0) => {
      if (card.classList.contains("card-reveal")) return;
      if (mobile.matches) card.style.setProperty("--mobile-reveal-delay", `${delay}ms`);
      card.classList.add("card-reveal");
      observer?.unobserve(card);
    };

    const configure = () => {
      const current = ++generation;
      observer?.disconnect();
      observer = null;
      delete grid.dataset.mobileReveal;
      if (paused) {
        // Never hide or replay mobile cards after the visitor pauses motion.
        if (mobile.matches) cards.forEach(card => {
          reveal(card);
          card.classList.add("card-reveal-settled");
        });
        return;
      }
      if (!("IntersectionObserver" in window)) return;
      const pending = cards.filter(card => !card.classList.contains("card-reveal"));
      if (!pending.length) return;
      if (mobile.matches) grid.dataset.mobileReveal = "true";
      observer = new IntersectionObserver(entries => {
        if (current !== generation) return;
        const visible = entries.filter(entry => entry.isIntersecting && (!mobile.matches || entry.intersectionRatio >= .18));
        // Stagger only cards that enter together, not every card on the page.
        if (mobile.matches) visible.sort((a, b) => cards.indexOf(a.target as HTMLButtonElement) - cards.indexOf(b.target as HTMLButtonElement));
        visible.forEach((entry, i) => reveal(entry.target as HTMLButtonElement, Math.min(i, 2) * 65));
      }, mobile.matches ? { threshold: .18, rootMargin: "0px 0px -28px 0px" } : { threshold: .12 });
      pending.forEach(card => observer?.observe(card));
    };

    const onFocus = (event: FocusEvent) => {
      if (!mobile.matches || paused || !(event.target instanceof Element)) return;
      const card = event.target.closest<HTMLButtonElement>(".category-card");
      if (card && grid.contains(card)) {
        reveal(card);
        card.classList.add("card-reveal-settled");
      }
    };
    const onAnimationEnd = (event: AnimationEvent) => {
      if (event.animationName !== "card-reveal-mobile" && event.animationName !== "card-reveal-in") return;
      if (event.target instanceof Element && event.target.matches(".category-card")) {
        event.target.classList.add("card-reveal-settled");
      }
    };
    const onViewportChange = () => {
      cards.filter(card => card.classList.contains("card-reveal")).forEach(card => card.classList.add("card-reveal-settled"));
      configure();
    };
    configure();
    mobile.addEventListener("change", onViewportChange);
    grid.addEventListener("focusin", onFocus);
    grid.addEventListener("animationend", onAnimationEnd);
    return () => {
      ++generation;
      observer?.disconnect();
      delete grid.dataset.mobileReveal;
      mobile.removeEventListener("change", onViewportChange);
      grid.removeEventListener("focusin", onFocus);
      grid.removeEventListener("animationend", onAnimationEnd);
    };
  }, [gridRef, paused]);
}
