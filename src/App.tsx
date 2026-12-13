import { useCallback, useEffect, useRef, useState } from "react";
import { useExperienceMotion } from "./hooks/useExperienceMotion";
import { Philosophy } from "./components/Philosophy";
import { ImageCursor } from "./components/ExperienceDetails";
import {
  ALL_MENU_ITEMS,
  SUBSCRIPTION_PLANS,
  UI_COPY,
  type DeliveryZoneId,
  type Dish,
  type Lang,
  type SubscriptionPlan,
} from "./data/content";
import { HeroVerticalPass } from "./components/HeroVerticalPass";
import { ProvenanceRibbon } from "./components/ProvenanceRibbon";
import { HarvestMenu } from "./components/HarvestMenu";
import { TastingCurator } from "./components/TastingCurator";
import { CulinaryRitual } from "./components/CulinaryRitual";
import { DeliveryZones } from "./components/DeliveryZones";
import {
  SubscriptionLedger,
  type PlanCadence,
} from "./components/SubscriptionLedger";
import { DinerNotesAndConcierge } from "./components/DinerNotesAndConcierge";
import { DishDetailModal } from "./components/DishDetailModal";
import { BagDrawer } from "./components/BagDrawer";
import {
  BagToast,
  FloatingBagDock,
  launchFlyToBag,
  pulseBagTarget,
  type BagToastData,
} from "./components/CartMotionLayer";
import { Footer } from "./components/Footer";

const INITIAL_BAG: Record<string, number> = {};

function getOriginCenter(sourceEl?: HTMLElement | null) {
  if (sourceEl) {
    const rect = sourceEl.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }
  return {
    x: window.innerWidth / 2,
    y: window.innerHeight * 0.6,
  };
}

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem("food-heals-lang-v2");
      if (saved === "en" || saved === "ro") return saved;
    } catch {
      // Ignore storage access errors
    }
    return "ro";
  });

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem("food-heals-favorites");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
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
  const [toast, setToast] = useState<BagToastData | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === "ro"
        ? "food-heals — Gust firesc. Un pic sălbatic. · Timișoara"
        : "food-heals — Good food. A little wild. · Timișoara";
  }, [lang]);

  const handleChangeLang = (nextLang: Lang) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem("food-heals-lang-v2", nextLang);
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(
        "food-heals-favorites",
        JSON.stringify(favoriteIds),
      );
    } catch {
      // Ignore storage access errors
    }
  }, [favoriteIds]);

  useExperienceMotion(rootRef, lang);

  const handleToggleFavorite = (dishId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(dishId)
        ? prev.filter((id) => id !== dishId)
        : [...prev, dishId],
    );
  };

  const handleAddDish = (
    dish: Dish,
    quantity = 1,
    sourceEl?: HTMLElement | null,
  ) => {
    setBagQuantities((prev) => ({
      ...prev,
      [dish.id]: (prev[dish.id] ?? 0) + quantity,
    }));

    const origin = getOriginCenter(sourceEl);
    launchFlyToBag({
      image: dish.image,
      startX: origin.x,
      startY: origin.y,
    });

    if (!bagOpen) {
      setToast({
        id: Date.now() + Math.random(),
        item: dish,
        quantity,
      });
    }
  };

  const handleAddFlight = (items: Dish[], sourceEl?: HTMLElement | null) => {
    setBagQuantities((prev) => {
      const next = { ...prev };
      for (const item of items) {
        next[item.id] = (next[item.id] ?? 0) + 1;
      }
      return next;
    });

    const origin = getOriginCenter(sourceEl);
    items.forEach((item, idx) => {
      launchFlyToBag({
        image: item.image,
        startX: origin.x + (idx - 1) * 28,
        startY: origin.y - idx * 10,
        delay: idx * 0.11,
      });
    });

    if (items[0]) {
      setToast({
        id: Date.now() + Math.random(),
        item: items[0],
        quantity: items.length,
        customTitle:
          lang === "ro"
            ? `Degustare completă (${items.length} creații · -10%)`
            : `Complete Tasting Flight (${items.length} items · -10%)`,
      });
    }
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
    if (delta > 0) pulseBagTarget();
  };

  const handleSelectPlan = (plan: SubscriptionPlan, cadence: PlanCadence) => {
    setSelectedPlanId(plan.id);
    setSelectedCadence(cadence);
    setToast(null);
    setBagOpen(true);
  };

  const handleClearOrder = () => {
    setBagQuantities({});
    setSelectedPlanId(null);
  };

  const dismissToast = useCallback(() => setToast(null), []);

  const selectedPlan = selectedPlanId
    ? (SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId) ?? null)
    : null;
  const bagCount = Object.values(bagQuantities).reduce(
    (total, qty) => total + qty,
    selectedPlan ? 1 : 0,
  );

  // Compute live dock totals
  const bagEntries = Object.entries(bagQuantities)
    .filter(([, q]) => q > 0)
    .map(([id, qty]) => {
      const item = ALL_MENU_ITEMS.find((d) => d.id === id);
      return item ? { item, qty } : null;
    })
    .filter(Boolean) as { item: Dish; qty: number }[];

  const dishesEur = bagEntries.reduce(
    (sum, { item, qty }) => sum + item.priceEur * qty,
    0,
  );
  const dishesRon = bagEntries.reduce(
    (sum, { item, qty }) => sum + item.priceRon * qty,
    0,
  );
  const hasPlate = bagEntries.some(
    ({ item }) => item.course === "plates" || item.course === "starters",
  );
  const hasSauce = bagEntries.some(({ item }) => item.course === "sauces");
  const hasDrink = bagEntries.some(({ item }) => item.course === "drinks");
  const flightDiscountFactor = hasPlate && hasSauce && hasDrink ? 0.9 : 1;

  const planEur = selectedPlan
    ? selectedCadence === "monthly"
      ? selectedPlan.monthlyEur
      : selectedPlan.weeklyEur
    : 0;
  const planRon = selectedPlan
    ? selectedCadence === "monthly"
      ? selectedPlan.monthlyRon
      : selectedPlan.weeklyRon
    : 0;

  const dockTotalEur = +(dishesEur * flightDiscountFactor + planEur).toFixed(2);
  const dockTotalRon = Math.round(dishesRon * flightDiscountFactor + planRon);
  const totalCalories = bagEntries.reduce(
    (sum, { item, qty }) => sum + item.calories * qty,
    0,
  );
  const totalProtein = bagEntries.reduce(
    (sum, { item, qty }) => sum + item.proteinGrams * qty,
    0,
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
          onChangeLang={handleChangeLang}
          bagCount={bagCount}
          onOpenBag={() => {
            setToast(null);
            setBagOpen(true);
          }}
        />

        <main id="main-content">
          <Philosophy lang={lang} />
          <ProvenanceRibbon lang={lang} />
          <HarvestMenu
            lang={lang}
            bagQuantities={bagQuantities}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
            onAddDish={(dish, sourceEl) => handleAddDish(dish, 1, sourceEl)}
            onUpdateQty={handleUpdateQty}
            onInspectDish={setInspectedDish}
          />

          <TastingCurator
            lang={lang}
            onAddFlight={handleAddFlight}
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

          <DinerNotesAndConcierge
            lang={lang}
            activeZoneId={activeZoneId}
            onInspectDish={setInspectedDish}
          />
        </main>

        <Footer lang={lang} />
      </div>

      <BagToast
        toast={bagOpen ? null : toast}
        lang={lang}
        bagQuantities={bagQuantities}
        onDismiss={dismissToast}
        onOpenBag={() => setBagOpen(true)}
        onQuickAddPairing={(item, sourceEl) =>
          handleAddDish(item, 1, sourceEl)
        }
      />

      <FloatingBagDock
        lang={lang}
        bagQuantities={bagQuantities}
        bagCount={bagCount}
        hasSelectedPlan={Boolean(selectedPlan)}
        totalEur={dockTotalEur}
        totalRon={dockTotalRon}
        totalCalories={totalCalories}
        totalProtein={totalProtein}
        hidden={bagOpen || Boolean(inspectedDish)}
        onOpenBag={() => {
          setToast(null);
          setBagOpen(true);
        }}
      />

      <DishDetailModal
        dish={inspectedDish}
        lang={lang}
        bagQuantities={bagQuantities}
        onClose={() => setInspectedDish(null)}
        onAddMultiple={handleAddDish}
        onInspectDish={setInspectedDish}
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
        onQuickAdd={(dish, sourceEl) => handleAddDish(dish, 1, sourceEl)}
        onRemovePlan={() => setSelectedPlanId(null)}
        onClearOrder={handleClearOrder}
        onClose={() => setBagOpen(false)}
      />
    </div>
  );
}
export default App;
