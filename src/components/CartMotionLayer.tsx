import { useEffect } from "react";
import gsap from "gsap";
import { ArrowUpRight, Bag, Plus, Sparkle, X } from "@phosphor-icons/react";
import {
  formatPrice,
  getItemById,
  type Dish,
  type Lang,
} from "../data/content";

export interface FlyRequest {
  image: string;
  startX: number;
  startY: number;
  delay?: number;
}

/**
 * Launches a circular miniature of the added item along a smooth parabolic
 * quadratic Bézier arc with golden sparkle particles directly into the Bag button.
 */
export function launchFlyToBag({
  image,
  startX,
  startY,
  delay = 0,
}: FlyRequest) {
  if (
    typeof window === "undefined" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const targetEl =
    document.querySelector<HTMLElement>("[data-bag-target]") ||
    document.querySelector<HTMLElement>(".bag-button");
  if (!targetEl) return;

  const targetRect = targetEl.getBoundingClientRect();
  const endX = targetRect.left + targetRect.width / 2;
  const endY = targetRect.top + targetRect.height / 2;

  const orb = document.createElement("div");
  orb.className = "fly-bag-orb";
  orb.setAttribute("aria-hidden", "true");
  orb.innerHTML = `<img src="${image}" alt="" />`;
  document.body.appendChild(orb);

  // Control point lifts gracefully into an arc
  const midX = (startX + endX) / 2 + (startX > endX ? -60 : 60);
  const midY = Math.min(startY, endY) - Math.min(180, Math.max(95, Math.abs(startY - endY) * 0.35));

  // Spawn burst sparkles at origin
  spawnSparkles(startX, startY, 6, delay);

  const state = { t: 0 };
  gsap.set(orb, {
    x: startX - 30,
    y: startY - 30,
    scale: 0.35,
    opacity: 0,
  });

  const tl = gsap.timeline({
    delay,
    onComplete: () => {
      orb.remove();
      pulseBagTarget(targetEl);
      spawnSparkles(endX, endY, 7, 0);
    },
  });

  tl.to(orb, {
    scale: 1.08,
    opacity: 1,
    duration: 0.16,
    ease: "back.out(2.2)",
  });

  tl.to(
    state,
    {
      t: 1,
      duration: 0.72,
      ease: "power2.inOut",
      onUpdate: () => {
        const t = state.t;
        const inv = 1 - t;
        const x = inv * inv * startX + 2 * inv * t * midX + t * t * endX;
        const y = inv * inv * startY + 2 * inv * t * midY + t * t * endY;
        const scale = 1.08 - t * 0.72;
        const rotate = t * 28;
        orb.style.transform = `translate3d(${x - 30}px, ${y - 30}px, 0) scale(${scale}) rotate(${rotate}deg)`;
        orb.style.opacity = String(t > 0.85 ? (1 - t) / 0.15 : 1);
      },
    },
    "-=0.04",
  );
}

function spawnSparkles(x: number, y: number, count: number, delay = 0) {
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("span");
    dot.className = "fly-bag-sparkle";
    dot.setAttribute("aria-hidden", "true");
    document.body.appendChild(dot);

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const dist = 22 + Math.random() * 26;
    const size = 4 + Math.random() * 4;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;

    gsap.fromTo(
      dot,
      {
        x: x - size / 2,
        y: y - size / 2,
        scale: 0,
        opacity: 1,
      },
      {
        x: x + Math.cos(angle) * dist - size / 2,
        y: y + Math.sin(angle) * dist - size / 2,
        scale: 1.2,
        opacity: 0,
        duration: 0.55 + Math.random() * 0.25,
        delay,
        ease: "power3.out",
        onComplete: () => dot.remove(),
      },
    );
  }
}

export function pulseBagTarget(targetEl?: HTMLElement | null) {
  if (
    typeof window === "undefined" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  const el =
    targetEl ||
    document.querySelector<HTMLElement>("[data-bag-target]") ||
    document.querySelector<HTMLElement>(".bag-button");
  if (!el) return;

  gsap.fromTo(
    el,
    { scale: 1 },
    {
      scale: 1.22,
      duration: 0.16,
      ease: "power2.out",
      yoyo: true,
      repeat: 1,
      clearProps: "transform",
    },
  );

  const rect = el.getBoundingClientRect();
  const ring = document.createElement("span");
  ring.className = "bag-impact-ring";
  ring.setAttribute("aria-hidden", "true");
  ring.style.left = `${rect.left + rect.width / 2}px`;
  ring.style.top = `${rect.top + rect.height / 2}px`;
  document.body.appendChild(ring);

  gsap.fromTo(
    ring,
    { scale: 0.4, opacity: 0.9 },
    {
      scale: 2.3,
      opacity: 0,
      duration: 0.65,
      ease: "power3.out",
      onComplete: () => ring.remove(),
    },
  );

  // Also subtly bump floating dock if visible
  const dock = document.querySelector<HTMLElement>(".floating-bag-dock");
  if (dock) {
    gsap.fromTo(
      dock,
      { y: 0, scale: 1 },
      {
        y: -4,
        scale: 1.025,
        duration: 0.18,
        yoyo: true,
        repeat: 1,
        ease: "power2.out",
        clearProps: "transform",
      },
    );
  }
}

export interface BagToastData {
  id: number;
  item: Dish;
  quantity: number;
  customTitle?: string;
}

interface BagToastProps {
  toast: BagToastData | null;
  lang: Lang;
  bagQuantities: Record<string, number>;
  onDismiss: () => void;
  onOpenBag: () => void;
  onQuickAddPairing: (item: Dish, sourceEl?: HTMLElement | null) => void;
}

export function BagToast({
  toast,
  lang,
  bagQuantities,
  onDismiss,
  onOpenBag,
  onQuickAddPairing,
}: BagToastProps) {
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(onDismiss, 4800);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const ro = lang === "ro";
  const pairing = (toast.item.recommendedPairingIds ?? [])
    .map((id) => getItemById(id))
    .find((candidate) => candidate && !bagQuantities[candidate.id]);

  return (
    <div
      className="bag-toast"
      role="status"
      aria-live="polite"
      key={toast.id}
    >
      <img
        src={toast.item.image}
        alt=""
        className="bag-toast-thumb"
      />
      <div className="bag-toast-body">
        <span className="bag-toast-eyebrow">
          <Sparkle size={12} weight="fill" aria-hidden="true" />
          {toast.customTitle
            ? toast.customTitle
            : ro
              ? `Adăugat în coș · ×${toast.quantity}`
              : `Added to your bag · ×${toast.quantity}`}
        </span>
        <strong className="bag-toast-title">{toast.item.name[lang]}</strong>
        <div className="bag-toast-actions">
          {pairing ? (
            <button
              type="button"
              className="bag-toast-pair-btn"
              onClick={(e) => onQuickAddPairing(pairing, e.currentTarget)}
            >
              <Plus size={12} weight="bold" aria-hidden="true" />
              <span>
                {ro ? "Asociază:" : "Pair with"} {pairing.name[lang].split(",")[0]}
              </span>
            </button>
          ) : (
            <button
              type="button"
              className="bag-toast-pair-btn"
              onClick={() => {
                onDismiss();
                onOpenBag();
              }}
            >
              <span>{ro ? "Deschide coșul" : "Open kitchen bag"}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
      <button
        type="button"
        className="bag-toast-close"
        onClick={onDismiss}
        aria-label={ro ? "Închide notificarea" : "Dismiss notification"}
      >
        <X size={14} aria-hidden="true" />
      </button>
      <div className="bag-toast-progress" aria-hidden="true" />
    </div>
  );
}

interface FloatingBagDockProps {
  lang: Lang;
  bagQuantities: Record<string, number>;
  bagCount: number;
  hasSelectedPlan: boolean;
  totalEur: number;
  totalRon: number;
  totalCalories: number;
  totalProtein: number;
  hidden: boolean;
  onOpenBag: () => void;
}

export function FloatingBagDock({
  lang,
  bagQuantities,
  bagCount,
  totalEur,
  totalRon,
  totalCalories,
  totalProtein,
  hidden,
  onOpenBag,
}: FloatingBagDockProps) {
  if (bagCount === 0 || hidden) return null;

  const ro = lang === "ro";
  const thumbItems = Object.entries(bagQuantities)
    .filter(([, q]) => q > 0)
    .slice(0, 3)
    .map(([id]) => getItemById(id))
    .filter(Boolean) as Dish[];

  return (
    <div className="floating-bag-dock" role="region" aria-label={ro ? "Rezumat rapid coș" : "Quick bag summary"}>
      <div className="floating-bag-thumbs" aria-hidden="true">
        {thumbItems.length > 0 ? (
          thumbItems.map((item) => (
            <img key={item.id} src={item.image} alt="" />
          ))
        ) : (
          <span className="floating-bag-icon-fallback">
            <Bag size={16} />
          </span>
        )}
      </div>
      <div className="floating-bag-meta">
        <span className="floating-bag-count">
          <span className="floating-bag-count-full">
            {bagCount} {bagCount === 1 ? (ro ? "produs" : "item") : ro ? "produse" : "items"}
          </span>
          <span className="floating-bag-count-short font-mono-tabular" aria-hidden="true">
            ×{bagCount}
          </span>
        </span>
        {totalCalories > 0 && (
          <span className="floating-bag-macros font-mono-tabular">
            {totalCalories} kcal · {totalProtein}g {ro ? "prot." : "protein"}
          </span>
        )}
      </div>
      <button
        type="button"
        className="floating-bag-cta"
        onClick={onOpenBag}
      >
        <span className="font-mono-tabular">{formatPrice(totalEur, totalRon, lang)}</span>
        <span className="floating-bag-cta-sep" aria-hidden="true">·</span>
        <span>{ro ? "Vezi Coșul" : "View Bag"}</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </button>
    </div>
  );
}
