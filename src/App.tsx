import { useEffect, useRef, useState } from "react";
import { useExperienceMotion } from "./hooks/useExperienceMotion";
import { PlatingAtelier } from "./components/PlatingAtelier";
import { Philosophy } from "./components/Philosophy";
import { ImageCursor } from "./components/ExperienceDetails";
import {
  SUBSCRIPTION_PLANS,
  UI_COPY,
  type DeliveryZoneId,
  type Dish,
  type Lang,
  type SubscriptionPlan,
} from "./data/content";
import { HeroVerticalPass } from "./components/HeroVerticalPass";
import { HarvestMenu } from "./components/HarvestMenu";
import { CulinaryRitual } from "./components/CulinaryRitual";
import { DeliveryZones } from "./components/DeliveryZones";
import {
  SubscriptionLedger,
  type PlanCadence,
} from "./components/SubscriptionLedger";
import { DinerNotesAndConcierge } from "./components/DinerNotesAndConcierge";
import { DishDetailModal } from "./components/DishDetailModal";
import { BagDrawer } from "./components/BagDrawer";
import { Footer } from "./components/Footer";

const INITIAL_BAG: Record<string, number> = {};

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem("food-heals-lang");
      if (saved === "en" || saved === "ro") return saved;
    } catch {
      // Ignore storage access errors
    }
    return "en";
  });

  const [activeZoneId, setActiveZoneId] = useState<DeliveryZoneId>("timisoara");
  const [bagQuantities, setBagQuantities] =
    useState<Record<string, number>>(INITIAL_BAG);
  const [selectedPlanId, setSelectedPlanId] = useState<
    SubscriptionPlan["id"] | null
  >(null);
  const [selectedCadence, setSelectedCadence] =
    useState<PlanCadence>("monthly");
  const [inspectedDish, setInspectedDish] = useState<Dish | null>(null);
  const [bagOpen, setBagOpen] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === "ro"
        ? "food-heals — Gust firesc. Un pic sălbatic. · Timișoara"
        : "food-heals — Good food. A little wild. · Timișoara";
    try {
      window.localStorage.setItem("food-heals-lang", lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  useExperienceMotion(rootRef, lang);

  const handleAddDish = (dish: Dish, quantity = 1) => {
    setBagQuantities((prev) => ({
      ...prev,
      [dish.id]: (prev[dish.id] ?? 0) + quantity,
    }));
  };

  const handleUpdateQty = (dishId: string, delta: number) => {
    setBagQuantities((prev) => {
      const next = (prev[dishId] ?? 0) + delta;
      if (next <= 0) {
        const clone = { ...prev };
        delete clone[dishId];
        return clone;
      }
      return { ...prev, [dishId]: next };
    });
  };

  const handleSelectPlan = (plan: SubscriptionPlan, cadence: PlanCadence) => {
    setSelectedPlanId(plan.id);
    setSelectedCadence(cadence);
    setBagOpen(true);
  };

  const handleClearOrder = () => {
    setBagQuantities({});
    setSelectedPlanId(null);
  };

  const selectedPlan = selectedPlanId
    ? (SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId) ?? null)
    : null;
  const bagCount = Object.values(bagQuantities).reduce(
    (total, qty) => total + qty,
    selectedPlan ? 1 : 0,
  );

  return (
    <div ref={rootRef} className="experience-root">
      <div className="scroll-progress" aria-hidden="true" />
      <span className="sr-only" role="status" aria-live="polite">
        {bagCount > 0
          ? lang === "ro"
            ? `${bagCount} produse în coș`
            : `${bagCount} items in your bag`
          : ""}
      </span>
      <ImageCursor label={lang === "ro" ? "Descoperă" : "Discover"} />
      <div className="page-content" inert={bagOpen || Boolean(inspectedDish)}>
        <a href="#main-content" className="skip-link">
          {UI_COPY.skipToContent[lang]}
        </a>

        <HeroVerticalPass
          lang={lang}
          onChangeLang={setLang}
          bagCount={bagCount}
          onOpenBag={() => setBagOpen(true)}
        />

        <main id="main-content">
          <Philosophy lang={lang} />
          <PlatingAtelier lang={lang} onInspectDish={setInspectedDish} />
          <HarvestMenu
            lang={lang}
            bagQuantities={bagQuantities}
            onAddDish={(dish) => handleAddDish(dish, 1)}
            onInspectDish={setInspectedDish}
          />

          <CulinaryRitual lang={lang} />

          <DeliveryZones
            lang={lang}
            activeZoneId={activeZoneId}
            onSelectZone={setActiveZoneId}
          />

          <SubscriptionLedger
            lang={lang}
            selectedPlanId={selectedPlanId}
            selectedCadence={selectedCadence}
            onSelectPlan={handleSelectPlan}
          />

          <DinerNotesAndConcierge lang={lang} activeZoneId={activeZoneId} />
        </main>

        <Footer lang={lang} />
      </div>

      <DishDetailModal
        dish={inspectedDish}
        lang={lang}
        onClose={() => setInspectedDish(null)}
        onAddMultiple={handleAddDish}
      />

      <BagDrawer
        open={bagOpen}
        lang={lang}
        activeZoneId={activeZoneId}
        onSelectZone={setActiveZoneId}
        bagQuantities={bagQuantities}
        selectedPlanId={selectedPlanId}
        selectedCadence={selectedCadence}
        onUpdateQty={handleUpdateQty}
        onRemovePlan={() => setSelectedPlanId(null)}
        onClearOrder={handleClearOrder}
        onClose={() => setBagOpen(false)}
      />
    </div>
  );
}
export default App;
