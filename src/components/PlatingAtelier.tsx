import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
} from "@phosphor-icons/react";
import { DISHES, type Dish, type Lang } from "../data/content";
import { PlateScene } from "./PlateScene";

export function PlatingAtelier({
  lang,
  onInspectDish,
}: {
  lang: Lang;
  onInspectDish: (dish: Dish) => void;
}) {
  const ro = lang === "ro",
    section = useRef<HTMLElement>(null),
    progress = useRef(0),
    bar = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0),
    [step, setStep] = useState(0);
  const selection = [DISHES[0], DISHES[2], DISHES[4], DISHES[7]],
    dish = selection[index];
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = reduced.matches
        ? 1
        : Math.max(0, Math.min(1, -r.top / (r.height - innerHeight)));
      progress.current = p;
      setStep(p < 0.28 ? 0 : p < 0.68 ? 1 : 2);
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);
  return (
    <section
      className="plating-atelier"
      ref={section}
      id="atelier"
      aria-labelledby="atelier-title"
    >
      <div className="atelier-sticky">
        <div className="atelier-top">
          <span>THE PLATING ATELIER</span>
          <span>
            {ro
              ? "INGREDIENTE. GESTURI. EMOȚIE."
              : "INGREDIENTS. GESTURES. EMOTION."}
          </span>
        </div>
        <div className="atelier-copy">
          <span className="atelier-eyebrow">
            {ro
              ? "O MICĂ COREGRAFIE A GUSTULUI"
              : "A LITTLE CHOREOGRAPHY OF FLAVOUR"}
          </span>
          <h2 id="atelier-title">
            {ro ? "Totul își" : "Everything"}
            <br />
            <em>{ro ? "găsește locul." : "falls into place."}</em>
          </h2>
          <p>
            {ro
              ? "Fiecare ingredient, la momentul lui. Derulează și urmărește cum prinde viață farfuria."
              : "Every ingredient. Its own moment. Scroll, and watch a plate come to life."}
          </p>
          <div
            className="atelier-chapters"
            aria-label={ro ? "Etapele preparării" : "Plating chapters"}
          >
            {(ro
              ? ["Din natură", "Cu măiestrie", "Pentru tine"]
              : ["From nature", "With intention", "For you"]
            ).map((label, i) => (
              <span key={label} data-active={step === i}>
                <b>0{i + 1}</b>
                {label}
              </span>
            ))}
          </div>
        </div>
        <div className="atelier-stage">
          <div className="atelier-orbit" aria-hidden="true" />
          <span className="atelier-float-label" aria-hidden="true">
            {ro ? "Un strop de magie." : "A touch of wonder."}
          </span>
          <PlateScene
            dish={dish}
            lang={lang}
            mode="showcase"
            progress={progress}
          />
          <div className="atelier-dish-nav">
            <button
              onClick={() => setIndex((index + 3) % 4)}
              aria-label={ro ? "Preparatul anterior" : "Previous plate"}
            >
              <ArrowLeft size={20} />
            </button>
            <span key={dish.id}>
              <small>0{index + 1} / 04</small>
              {dish.name[lang]}
            </span>
            <button
              onClick={() => setIndex((index + 1) % 4)}
              aria-label={ro ? "Preparatul următor" : "Next plate"}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
        <div className="atelier-bottom">
          <span>
            <ArrowDown size={17} />
            {ro
              ? "Derulează. Lasă gustul să se așeze."
              : "Keep scrolling. Let it all come together."}
          </span>
          <button className="text-link" onClick={() => onInspectDish(dish)}>
            {ro ? "Explorează farfuria" : "Explore this plate"}
            <ArrowUpRight size={19} />
          </button>
        </div>
        <div className="atelier-progress" ref={bar} />
      </div>
    </section>
  );
}
