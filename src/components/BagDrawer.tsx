import { useDialogFocus } from "../hooks/useDialogFocus";
import { useEffect, useState } from "react";
import {
  CheckCircle,
  Clock,
  Flame,
  MapPin,
  Minus,
  Plus,
  Sparkle,
  Trash,
  X,
} from "@phosphor-icons/react";
import {
  ALL_MENU_ITEMS,
  DELIVERY_ZONES,
  SUBSCRIPTION_PLANS,
  UI_COPY,
  formatPrice,
  type DeliveryZoneId,
  type Dish,
  type Lang,
  type SubscriptionPlan,
} from "../data/content";
import type { PlanCadence } from "./SubscriptionLedger";

interface BagDrawerProps {
  open: boolean;
  lang: Lang;
  activeZoneId: DeliveryZoneId;
  onSelectZone: (id: DeliveryZoneId) => void;
  bagQuantities: Record<string, number>;
  selectedPlanId: SubscriptionPlan["id"] | null;
  selectedCadence: PlanCadence;
  onUpdateQty: (dishId: string, delta: number) => void;
  onQuickAdd: (dish: Dish, sourceEl?: HTMLElement | null) => void;
  onRemovePlan: () => void;
  onClearOrder: () => void;
  onClose: () => void;
}

const FREE_DELIVERY_EUR = 24;
const FREE_DELIVERY_RON = 120;

export function BagDrawer({
  open,
  lang,
  activeZoneId,
  onSelectZone,
  bagQuantities,
  selectedPlanId,
  selectedCadence,
  onUpdateQty,
  onQuickAdd,
  onRemovePlan,
  onClearOrder,
  onClose,
}: BagDrawerProps) {
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [ticketCode, setTicketCode] = useState("FH-408");

  const dialogRef = useDialogFocus(open, onClose);
  useEffect(() => {
    if (!open) setOrderPlaced(false);
  }, [open]);

  if (!open) return null;

  const ro = lang === "ro";
  const activeZone =
    DELIVERY_ZONES.find((z) => z.id === activeZoneId) ?? DELIVERY_ZONES[0];

  const items = Object.entries(bagQuantities)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const dish = ALL_MENU_ITEMS.find((d) => d.id === id);
      return dish ? { dish, qty } : null;
    })
    .filter(Boolean) as { dish: Dish; qty: number }[];

  const selectedPlan = selectedPlanId
    ? (SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId) ?? null)
    : null;

  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
  const dishesEur = items.reduce(
    (sum, item) => sum + item.dish.priceEur * item.qty,
    0,
  );
  const dishesRon = items.reduce(
    (sum, item) => sum + item.dish.priceRon * item.qty,
    0,
  );

  // Automatic 10% Tasting Flight Harmony when bag contains Plate/Starter + Sauce + Drink
  const hasPlateOrStarter = items.some(
    ({ dish }) => dish.course === "plates" || dish.course === "starters",
  );
  const hasSauce = items.some(({ dish }) => dish.course === "sauces");
  const hasDrink = items.some(({ dish }) => dish.course === "drinks");
  const hasFlightHarmony = hasPlateOrStarter && hasSauce && hasDrink;

  const harmonySavingsEur = hasFlightHarmony ? +(dishesEur * 0.1).toFixed(2) : 0;
  const harmonySavingsRon = hasFlightHarmony ? Math.round(dishesRon * 0.1) : 0;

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

  const freeDelivery =
    dishesEur >= FREE_DELIVERY_EUR ||
    itemCount >= 3 ||
    (selectedPlan !== null && selectedPlan.id !== "starter") ||
    (itemCount === 0 && selectedPlan !== null);

  const deliveryProgress = Math.min(100, Math.round((dishesEur / FREE_DELIVERY_EUR) * 100));
  const remainingEur = Math.max(0, FREE_DELIVERY_EUR - dishesEur);
  const remainingRon = Math.max(0, FREE_DELIVERY_RON - dishesRon);

  const deliveryFeeEur =
    freeDelivery || (itemCount === 0 && !selectedPlan) ? 0 : 2.5;
  const deliveryFeeRon =
    freeDelivery || (itemCount === 0 && !selectedPlan) ? 0 : 12;

  const totalEur = Math.max(
    0,
    dishesEur - harmonySavingsEur + planEur + deliveryFeeEur,
  );
  const totalRon = Math.max(
    0,
    dishesRon - harmonySavingsRon + planRon + deliveryFeeRon,
  );
  const isEmpty = items.length === 0 && !selectedPlan;

  // Live bag nutrition totals
  const totalCalories = items.reduce(
    (sum, { dish, qty }) => sum + dish.calories * qty,
    0,
  );
  const totalProtein = items.reduce(
    (sum, { dish, qty }) => sum + dish.proteinGrams * qty,
    0,
  );
  const totalCarbs = items.reduce(
    (sum, { dish, qty }) => sum + dish.carbsGrams * qty,
    0,
  );
  const totalFat = items.reduce(
    (sum, { dish, qty }) => sum + dish.fatGrams * qty,
    0,
  );
  const totalFiber = items.reduce(
    (sum, { dish, qty }) => sum + dish.fiberGrams * qty,
    0,
  );
  const macroSum = Math.max(1, totalProtein + totalCarbs + totalFat);

  // Smart pairing suggestions missing from bag
  const inBagIds = new Set(items.map((i) => i.dish.id));
  const suggestions: Dish[] = [];
  if (!hasDrink) {
    const recDrink = ALL_MENU_ITEMS.find(
      (d) => d.course === "drinks" && !inBagIds.has(d.id),
    );
    if (recDrink) suggestions.push(recDrink);
  }
  if (!hasSauce) {
    const recSauce = ALL_MENU_ITEMS.find(
      (d) => d.course === "sauces" && !inBagIds.has(d.id),
    );
    if (recSauce) suggestions.push(recSauce);
  }
  if (suggestions.length < 2) {
    const recSweet = ALL_MENU_ITEMS.find(
      (d) => d.course === "desserts" && !inBagIds.has(d.id),
    );
    if (recSweet) suggestions.push(recSweet);
  }

  const handlePlaceOrder = () => {
    const rand = Math.floor(310 + Math.random() * 680);
    setTicketCode(`FH-${rand}`);
    setOrderPlaced(true);
  };

  return (
    <div
      ref={dialogRef}
      className="bag-drawer-overlay fixed inset-0 z-50 flex justify-end bg-[#171c15]/78"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md h-full bg-[var(--surface-chalk)] text-[var(--ink-on-chalk)] flex flex-col border-l border-[var(--hairline-chalk-strong)] shadow-[-24px_0_68px_rgba(14,19,12,0.48)]">
        {/* Drawer Header in Midnight Olive */}
        <div className="lacquer-surface px-6 py-5 border-b border-[var(--hairline-lacquer)]">
          <div className="flex items-center justify-between gap-3">
            <h2
              id="bag-drawer-title"
              className="bag-drawer-title font-display font-semibold text-[var(--ink-on-lacquer)]"
            >
              {UI_COPY.drawer.title[lang]}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label={UI_COPY.modal.close[lang]}
              className="w-9 h-9 rounded-full border border-[var(--hairline-lacquer-strong)] text-[var(--ink-on-lacquer)] inline-flex items-center justify-center hover:border-[var(--accent-saffron)] hover:text-[var(--accent-saffron)] transition-colors cursor-pointer"
            >
              <X size={17} weight="bold" aria-hidden="true" />
            </button>
          </div>

          {/* Active Zone Selector synced right in the Bag */}
          <div className="mt-4 pt-3.5 border-t border-[var(--hairline-lacquer)] flex items-center justify-between gap-2 text-xs">
            <label
              htmlFor="bag-zone-select"
              className="inline-flex items-center gap-1.5 text-[var(--ink-on-lacquer-muted)]"
            >
              <MapPin
                size={14}
                className="text-[var(--accent-saffron)]"
                aria-hidden="true"
              />
              <span>{UI_COPY.drawer.deliveringTo[lang]}:</span>
            </label>
            <div className="flex items-center gap-2 font-mono-tabular">
              <select
                id="bag-zone-select"
                value={activeZoneId}
                onChange={(e) => onSelectZone(e.target.value as DeliveryZoneId)}
                className="bg-[#171c15] border border-[var(--hairline-lacquer-strong)] rounded-[3px] px-2 py-1 text-xs text-[var(--accent-saffron)] font-semibold cursor-pointer"
              >
                {DELIVERY_ZONES.map((z) => (
                  <option key={z.id} value={z.id}>
                    {z.name}
                  </option>
                ))}
              </select>
              <span className="inline-flex items-center gap-1 text-[var(--ink-on-lacquer-muted)]">
                <Clock size={12} aria-hidden="true" />
                {activeZone.etaMinutes}m
              </span>
            </div>
          </div>

          {/* Free Delivery Progress Bar */}
          {!isEmpty && !orderPlaced && (
            <div className="mt-3.5 pt-3 border-t border-[var(--hairline-lacquer)]">
              <div className="flex items-center justify-between text-[11px] font-mono-tabular mb-1.5">
                <span className="text-[var(--ink-on-lacquer-muted)]">
                  {freeDelivery
                    ? UI_COPY.drawer.freeUnlocked[lang]
                    : UI_COPY.drawer.freeThresholdHint[lang].replace(
                        "{amount}",
                        formatPrice(remainingEur, remainingRon, lang),
                      )}
                </span>
                <span className="text-[var(--accent-saffron)]">
                  {freeDelivery ? "100%" : `${deliveryProgress}%`}
                </span>
              </div>
              <div className="h-1.5 w-full bg-[#f1eee51f] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--accent-saffron)] rounded-full transition-all duration-500"
                  style={{ width: `${freeDelivery ? 100 : deliveryProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {orderPlaced ? (
            <div
              role="status"
              aria-live="polite"
              className="py-6 text-center kitchen-ticket-confirmed"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--accent-jade-light)] text-[var(--accent-jade)] border border-[#3e583c]/30 ticket-seal-pop">
                <CheckCircle size={34} weight="fill" aria-hidden="true" />
              </div>
              <span className="block mt-4 font-mono-tabular text-[11px] tracking-[0.14em] uppercase text-[var(--ink-on-chalk-subtle)]">
                {ro ? "BON BUCĂTĂRIE" : "KITCHEN PASS TICKET"} · #{ticketCode}
              </span>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[var(--ink-on-chalk)]">
                {UI_COPY.drawer.confirmedTitle[lang]}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-on-chalk-muted)]">
                {UI_COPY.drawer.confirmedBody[lang]}
              </p>

              {/* Live Visual Kitchen Pass Timeline */}
              <div className="mt-6 p-4 bg-[var(--surface-chalk-card)] border border-[var(--hairline-chalk)] text-left space-y-2.5 font-mono-tabular text-[11px]">
                {[
                  {
                    active: true,
                    en: "01 · Ticket printed on Cetate Pass",
                    ro: "01 · Bon imprimat în Bucătăria Cetate",
                  },
                  {
                    active: true,
                    en: "02 · Live cast-iron sear & cold elixir pour",
                    ro: "02 · Gătire pe fontă & turnare elixir rece",
                  },
                  {
                    active: false,
                    en: "03 · Sealed in 68°C thermal stoneware",
                    ro: "03 · Sigilare în ambalaj termo-ceramic 68°C",
                  },
                  {
                    active: false,
                    en: `04 · Electric dispatch to ${activeZone.name} (~${activeZone.etaMinutes} min)`,
                    ro: `04 · Curier electric către ${activeZone.name} (~${activeZone.etaMinutes} min)`,
                  },
                ].map((step) => (
                  <div
                    key={step.en}
                    className={`flex items-center gap-2.5 ${
                      step.active
                        ? "text-[var(--ink-on-chalk)] font-medium"
                        : "text-[var(--ink-on-chalk-subtle)]"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        step.active
                          ? "bg-[var(--accent-jade)]"
                          : "bg-[var(--hairline-chalk-strong)]"
                      }`}
                    />
                    <span>{step[lang]}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  onClearOrder();
                  setOrderPlaced(false);
                  onClose();
                }}
                className="dark-pill-cta mt-6 inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold cursor-pointer transition-colors"
              >
                {UI_COPY.drawer.newOrder[lang]}
              </button>
            </div>
          ) : isEmpty ? (
            <div className="py-12 text-center">
              <h3 className="font-display text-2xl font-semibold text-[var(--ink-on-chalk)]">
                {UI_COPY.drawer.emptyTitle[lang]}
              </h3>
              <p className="mt-2 text-sm text-[var(--ink-on-chalk-muted)]">
                {UI_COPY.drawer.emptyBody[lang]}
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[var(--surface-lacquer)] text-[var(--ink-on-lacquer)] px-6 py-3 text-sm font-semibold no-underline hover:bg-[#333c2c] transition-colors"
              >
                {UI_COPY.drawer.browseMenu[lang]}
              </a>
            </div>
          ) : (
            <div className="space-y-6">
              {selectedPlan && (
                <div className="p-4 rounded-[var(--radius-sharp)] bg-[var(--surface-lacquer)] text-[var(--ink-on-lacquer)] border border-[var(--accent-saffron)]/50">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-lg font-semibold">
                        {selectedPlan.name[lang]}
                      </h3>
                      <p className="font-mono-tabular text-[11px] text-[var(--accent-saffron)] mt-0.5">
                        {UI_COPY.drawer.selectedPlanLabel[lang]} ·{" "}
                        {formatPrice(planEur, planRon, lang)}{" "}
                        {selectedPlan.id === "starter"
                          ? UI_COPY.plans.perMealSingle[lang]
                          : selectedCadence === "monthly"
                            ? UI_COPY.plans.perMonth[lang]
                            : UI_COPY.plans.perWeek[lang]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onRemovePlan}
                      aria-label={UI_COPY.drawer.removePlan[lang]}
                      className="text-xs text-[var(--ink-on-lacquer-muted)] hover:text-[var(--accent-saffron)] underline cursor-pointer"
                    >
                      {UI_COPY.drawer.removePlan[lang]}
                    </button>
                  </div>
                </div>
              )}

              {items.length > 0 && (
                <ul className="divide-y divide-[var(--hairline-chalk)] border-t border-b border-[var(--hairline-chalk)]">
                  {items.map(({ dish, qty }) => (
                    <li
                      key={dish.id}
                      className="py-4 flex items-center gap-3.5 bag-item-row"
                    >
                      <img
                        src={dish.image}
                        alt={dish.name[lang]}
                        className="w-16 h-16 rounded-[3px] object-cover shrink-0 border border-[var(--hairline-chalk)]"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-base font-semibold leading-snug text-[var(--ink-on-chalk)] truncate">
                          {dish.name[lang]}
                        </h3>
                        <p className="font-mono-tabular text-xs text-[var(--ink-on-chalk-subtle)] mt-0.5">
                          {dish.servingSize} · {dish.calories} kcal ·{" "}
                          {formatPrice(dish.priceEur, dish.priceRon, lang)}
                        </p>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center border border-[var(--hairline-chalk-strong)] rounded-[3px] bg-white">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(dish.id, -1)}
                              aria-label={`${UI_COPY.drawer.removeOneAria[lang]} ${dish.name[lang]}`}
                              className="w-7 h-7 inline-flex items-center justify-center text-[var(--ink-on-chalk)] hover:bg-[var(--surface-chalk-warm)] cursor-pointer"
                            >
                              {qty === 1 ? (
                                <Trash size={13} aria-hidden="true" />
                              ) : (
                                <Minus size={13} aria-hidden="true" />
                              )}
                            </button>
                            <span className="w-7 text-center font-mono-tabular text-xs font-semibold">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(dish.id, 1)}
                              aria-label={`${UI_COPY.drawer.addOneAria[lang]} ${dish.name[lang]}`}
                              className="w-7 h-7 inline-flex items-center justify-center text-[var(--ink-on-chalk)] hover:bg-[var(--surface-chalk-warm)] cursor-pointer"
                            >
                              <Plus size={13} aria-hidden="true" />
                            </button>
                          </div>

                          <span className="font-mono-tabular text-sm font-semibold text-[var(--ink-on-chalk)]">
                            {formatPrice(
                              dish.priceEur * qty,
                              dish.priceRon * qty,
                              lang,
                            )}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {/* Live Bag Nutritional Ledger */}
              {items.length > 0 && totalCalories > 0 && (
                <div className="p-4 bg-[var(--surface-chalk-card)] border border-[var(--hairline-chalk)]">
                  <div className="flex items-center justify-between text-[11px] font-mono-tabular uppercase tracking-[0.06em] text-[var(--ink-on-chalk-subtle)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Flame size={13} className="text-[#84704a]" aria-hidden="true" />
                      {UI_COPY.drawer.nutritionSummary[lang]}
                    </span>
                    <strong className="text-[var(--ink-on-chalk)]">
                      {totalCalories} kcal
                    </strong>
                  </div>
                  <div className="mt-2.5 h-1.5 w-full flex rounded-full overflow-hidden bg-[#292d2314]">
                    <span
                      style={{
                        width: `${(totalProtein / macroSum) * 100}%`,
                        background: "#3e583c",
                      }}
                    />
                    <span
                      style={{
                        width: `${(totalCarbs / macroSum) * 100}%`,
                        background: "#c8a45c",
                      }}
                    />
                    <span
                      style={{
                        width: `${(totalFat / macroSum) * 100}%`,
                        background: "#8c6b4a",
                      }}
                    />
                  </div>
                  <div className="mt-2.5 grid grid-cols-4 gap-2 font-mono-tabular text-[11px]">
                    <div>
                      <span className="block font-semibold text-[var(--ink-on-chalk)]">
                        {totalProtein}g
                      </span>
                      <span className="text-[10px] text-[var(--ink-on-chalk-subtle)]">
                        {ro ? "Prot." : "Prot"}
                      </span>
                    </div>
                    <div>
                      <span className="block font-semibold text-[var(--ink-on-chalk)]">
                        {totalCarbs}g
                      </span>
                      <span className="text-[10px] text-[var(--ink-on-chalk-subtle)]">
                        {ro ? "Carb." : "Carbs"}
                      </span>
                    </div>
                    <div>
                      <span className="block font-semibold text-[var(--ink-on-chalk)]">
                        {totalFat}g
                      </span>
                      <span className="text-[10px] text-[var(--ink-on-chalk-subtle)]">
                        {ro ? "Grăsimi" : "Fats"}
                      </span>
                    </div>
                    <div>
                      <span className="block font-semibold text-[var(--ink-on-chalk)]">
                        {totalFiber}g
                      </span>
                      <span className="text-[10px] text-[var(--ink-on-chalk-subtle)]">
                        {ro ? "Fibre" : "Fiber"}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Smart Complete Your Table Pairing Upsells */}
              {suggestions.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] font-mono-tabular uppercase tracking-[0.07em] text-[var(--ink-on-chalk-subtle)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkle size={12} weight="fill" className="text-[#84704a]" aria-hidden="true" />
                      {UI_COPY.drawer.completeTable[lang]}
                    </span>
                    {!hasFlightHarmony && hasPlateOrStarter && (
                      <span className="text-[var(--accent-jade)] text-[10px]">
                        {ro ? "Deblochează -10%" : "Unlock -10%"}
                      </span>
                    )}
                  </div>
                  <div className="space-y-2">
                    {suggestions.slice(0, 2).map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 p-2.5 bg-[var(--surface-chalk-warm)] border border-[var(--hairline-chalk)]"
                      >
                        <img
                          src={item.image}
                          alt={item.name[lang]}
                          className="w-11 h-11 rounded-[2px] object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="block font-display text-sm font-semibold truncate text-[var(--ink-on-chalk)]">
                            {item.name[lang]}
                          </span>
                          <span className="font-mono-tabular text-[11px] text-[var(--ink-on-chalk-subtle)]">
                            {item.servingSize} ·{" "}
                            {formatPrice(item.priceEur, item.priceRon, lang)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => onQuickAdd(item, e.currentTarget)}
                          className="drawer-upsell-btn px-3 py-1.5 rounded-full text-xs font-medium inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                        >
                          <Plus size={12} weight="bold" aria-hidden="true" />
                          <span>{ro ? "Adaugă" : "Add"}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Drawer Footer Checkout Summary */}
        {!isEmpty && !orderPlaced && (
          <div className="border-t border-[var(--hairline-chalk-strong)] bg-[var(--surface-chalk-card)] px-6 py-5 space-y-4">
            <dl className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-[var(--ink-on-chalk-muted)]">
                <dt>{UI_COPY.drawer.subtotal[lang]}</dt>
                <dd className="font-mono-tabular">
                  {formatPrice(dishesEur + planEur, dishesRon + planRon, lang)}
                </dd>
              </div>
              {hasFlightHarmony && (
                <div className="flex items-center justify-between text-[var(--accent-jade)] font-medium">
                  <dt className="inline-flex items-center gap-1.5 text-xs">
                    <Sparkle size={12} weight="fill" aria-hidden="true" />
                    {UI_COPY.drawer.flightPrivilege[lang]}
                  </dt>
                  <dd className="font-mono-tabular">
                    -{formatPrice(harmonySavingsEur, harmonySavingsRon, lang)}
                  </dd>
                </div>
              )}
              <div className="flex items-center justify-between text-[var(--ink-on-chalk-muted)]">
                <dt>{UI_COPY.drawer.delivery[lang]}</dt>
                <dd className="font-mono-tabular text-[var(--accent-jade)] font-semibold">
                  {deliveryFeeEur === 0
                    ? UI_COPY.drawer.free[lang]
                    : formatPrice(deliveryFeeEur, deliveryFeeRon, lang)}
                </dd>
              </div>
              <div className="pt-2.5 border-t border-[var(--hairline-chalk)] flex items-center justify-between font-semibold text-base text-[var(--ink-on-chalk)]">
                <dt>{UI_COPY.drawer.total[lang]}</dt>
                <dd className="font-display text-2xl tabular-nums">
                  {formatPrice(totalEur, totalRon, lang)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={handlePlaceOrder}
              className="w-full py-3.5 px-6 rounded-full bg-[var(--accent-saffron)] hover:bg-[var(--accent-saffron-hover)] text-[var(--accent-saffron-ink)] font-semibold text-sm transition-colors cursor-pointer"
            >
              {UI_COPY.drawer.checkoutBtn[lang]}
            </button>

            <p className="text-[11px] text-center font-mono-tabular text-[var(--ink-on-chalk-subtle)]">
              {UI_COPY.drawer.previewDisclaimer[lang]}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
