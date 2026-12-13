import { useDialogFocus } from "../hooks/useDialogFocus";
import { useEffect, useState } from "react";
import { Check, Leaf, Minus, Plus, Sparkle, X } from "@phosphor-icons/react";
import {
  COURSE_LABELS,
  UI_COPY,
  formatPrice,
  getItemById,
  type Dish,
  type Lang,
} from "../data/content";

interface DishDetailModalProps {
  dish: Dish | null;
  lang: Lang;
  bagQuantities: Record<string, number>;
  onClose: () => void;
  onAddMultiple: (
    dish: Dish,
    quantity: number,
    sourceEl?: HTMLElement | null,
  ) => void;
  onInspectDish: (dish: Dish) => void;
}

export function DishDetailModal({
  dish,
  lang,
  bagQuantities,
  onClose,
  onAddMultiple,
  onInspectDish,
}: DishDetailModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [dish?.id]);

  const dialogRef = useDialogFocus(Boolean(dish), onClose);

  if (!dish) return null;

  const ro = lang === "ro";
  const pairings = (dish.recommendedPairingIds ?? [])
    .map((id) => getItemById(id))
    .filter((item): item is Dish => Boolean(item));

  return (
    <div
      ref={dialogRef}
      className="dish-modal-overlay fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#171c15]/80"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[var(--radius-sharp)] border border-[var(--hairline-chalk-strong)] bg-[var(--surface-chalk)] text-[var(--ink-on-chalk)] shadow-[0_28px_72px_rgba(14,19,12,0.58)]">
        {/* Top Photo Band */}
        <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full bg-[#171c15] overflow-hidden">
          <img
            src={dish.image}
            alt={dish.name[lang]}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171c15]/75 via-transparent to-[#171c15]/25 pointer-events-none" />
          <button
            type="button"
            onClick={onClose}
            aria-label={UI_COPY.modal.close[lang]}
            className="modal-close-btn absolute top-4 right-4 w-10 h-10 rounded-full bg-[#171c15]/85 border border-[var(--hairline-lacquer-strong)] inline-flex items-center justify-center hover:border-[var(--accent-saffron)] transition-colors cursor-pointer"
          >
            <X size={18} weight="bold" aria-hidden="true" />
          </button>

          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[var(--accent-jade)] text-[var(--ink-on-lacquer)] font-mono-tabular text-[11px] font-semibold tracking-[0.07em]">
                <Leaf size={13} weight="fill" aria-hidden="true" />
                {UI_COPY.hero.organicBadge[lang]}
              </span>
              <span className="px-2.5 py-1 rounded-[2px] bg-[#171c15]/88 text-[var(--accent-saffron)] font-mono-tabular text-[11px] font-medium">
                {dish.code} · {dish.servingSize} · {dish.glycemicLoad[lang]}
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-[2px] bg-[#171c15]/75 text-[#f1eee5] font-mono-tabular text-[10px] tracking-[0.1em] uppercase">
              {COURSE_LABELS[dish.course].label[lang]}
            </span>
          </div>
        </div>

        {/* Specimen Content */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div>
              <h2
                id="dish-modal-title"
                className="dish-modal-title font-display font-semibold leading-tight text-[var(--ink-on-chalk)]"
              >
                {dish.name[lang]}
              </h2>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-on-chalk-muted)] max-w-[58ch]">
                {dish.description[lang]}
              </p>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-semibold text-[var(--ink-on-chalk)] shrink-0 tabular-nums">
              {formatPrice(dish.priceEur, dish.priceRon, lang)}
            </div>
          </div>

          {/* Tasting Profile Ribbon */}
          <div className="mt-4 px-4 py-2.5 bg-[var(--surface-chalk-warm)] border-l-2 border-[#84704a] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <span className="font-mono-tabular uppercase tracking-[0.08em] text-[var(--ink-on-chalk-subtle)] text-[10px]">
              {UI_COPY.modal.tastingNotesTitle[lang]}:
            </span>
            <span className="font-display italic text-[15px] text-[var(--ink-on-chalk)]">
              {dish.tastingNotes[lang]}
            </span>
          </div>

          {/* Hairline-Ruled 4-Column Macro Ledger */}
          <div className="mt-6">
            <h3 className="font-mono-tabular text-[11px] uppercase tracking-[0.07em] text-[var(--ink-on-chalk-subtle)]">
              {UI_COPY.modal.macrosTitle[lang]} · {dish.calories} kcal ·{" "}
              {dish.prepMinutes} min
            </h3>
            <div className="mt-2 grid grid-cols-4 border-t border-b border-[var(--hairline-chalk-strong)] divide-x divide-[var(--hairline-chalk)] py-3 text-center font-mono-tabular">
              <div className="px-2">
                <span className="block text-base sm:text-lg font-semibold text-[var(--ink-on-chalk)]">
                  {dish.proteinGrams}g
                </span>
                <span className="text-[11px] text-[var(--ink-on-chalk-subtle)]">
                  {UI_COPY.modal.protein[lang]}
                </span>
              </div>
              <div className="px-2">
                <span className="block text-base sm:text-lg font-semibold text-[var(--ink-on-chalk)]">
                  {dish.carbsGrams}g
                </span>
                <span className="text-[11px] text-[var(--ink-on-chalk-subtle)]">
                  {UI_COPY.modal.carbs[lang]}
                </span>
              </div>
              <div className="px-2">
                <span className="block text-base sm:text-lg font-semibold text-[var(--ink-on-chalk)]">
                  {dish.fatGrams}g
                </span>
                <span className="text-[11px] text-[var(--ink-on-chalk-subtle)]">
                  {UI_COPY.modal.fat[lang]}
                </span>
              </div>
              <div className="px-2">
                <span className="block text-base sm:text-lg font-semibold text-[var(--ink-on-chalk)]">
                  {dish.fiberGrams}g
                </span>
                <span className="text-[11px] text-[var(--ink-on-chalk-subtle)]">
                  {UI_COPY.modal.fiber[lang]}
                </span>
              </div>
            </div>
          </div>

          {/* Ingredients & Chef Provenance */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div>
              <h3 className="font-mono-tabular text-[11px] uppercase tracking-[0.07em] text-[var(--ink-on-chalk-subtle)]">
                {UI_COPY.modal.ingredientsTitle[lang]}
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-[var(--ink-on-chalk)]">
                {dish.ingredients[lang].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[var(--accent-jade)] mt-2 shrink-0"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-[var(--radius-sharp)] bg-[var(--surface-chalk-warm)] border border-[var(--hairline-chalk)]">
                <h3 className="font-mono-tabular text-[11px] uppercase tracking-[0.07em] text-[var(--ink-on-chalk-subtle)]">
                  {UI_COPY.modal.chefNoteTitle[lang]}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-on-chalk)]">
                  {dish.chefNote[lang]}
                </p>
              </div>

              <div className="space-y-1.5 text-xs">
                <p>
                  <strong className="font-mono-tabular uppercase tracking-[0.05em] text-[var(--ink-on-chalk-subtle)]">
                    {UI_COPY.modal.provenanceTitle[lang]}:{" "}
                  </strong>
                  <span className="text-[var(--ink-on-chalk)]">
                    {dish.farmOrigin[lang]}
                  </span>
                </p>
                <p>
                  <strong className="font-mono-tabular uppercase tracking-[0.05em] text-[var(--ink-on-chalk-subtle)]">
                    {UI_COPY.modal.allergensTitle[lang]}:{" "}
                  </strong>
                  <span className="text-[var(--ink-on-chalk)]">
                    {dish.allergens[lang]}
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Chef Pairing Recommendations */}
          {pairings.length > 0 && (
            <div className="mt-6 pt-5 border-t border-[var(--hairline-chalk)]">
              <div className="flex items-center gap-2 font-mono-tabular text-[11px] uppercase tracking-[0.08em] text-[var(--ink-on-chalk-subtle)]">
                <Sparkle size={13} weight="fill" className="text-[#84704a]" aria-hidden="true" />
                <span>{UI_COPY.modal.pairingsTitle[lang]}</span>
              </div>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {pairings.map((paired) => {
                  const inBagQty = bagQuantities[paired.id] ?? 0;
                  return (
                    <div
                      key={paired.id}
                      className="flex items-center gap-3 p-2.5 bg-[var(--surface-chalk-card)] border border-[var(--hairline-chalk)] hover:border-[var(--hairline-chalk-strong)] transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => onInspectDish(paired)}
                        className="w-12 h-12 shrink-0 overflow-hidden bg-[#20251d] cursor-pointer"
                        aria-label={`${UI_COPY.menu.inspect[lang]}: ${paired.name[lang]}`}
                      >
                        <img
                          src={paired.image}
                          alt={paired.name[lang]}
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <div className="flex-1 min-w-0">
                        <button
                          type="button"
                          onClick={() => onInspectDish(paired)}
                          className="block text-left font-display text-sm font-semibold leading-snug text-[var(--ink-on-chalk)] truncate w-full hover:underline"
                        >
                          {paired.name[lang]}
                        </button>
                        <span className="font-mono-tabular text-[11px] text-[var(--ink-on-chalk-subtle)]">
                          {paired.servingSize} ·{" "}
                          {formatPrice(paired.priceEur, paired.priceRon, lang)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => onAddMultiple(paired, 1, e.currentTarget)}
                        className={`modal-pair-add-btn px-3 py-1.5 text-xs font-medium inline-flex items-center gap-1 rounded-full border transition-colors cursor-pointer shrink-0 ${
                          inBagQty > 0 ? "is-in-bag" : ""
                        }`}
                      >
                        {inBagQty > 0 ? (
                          <>
                            <Check size={12} weight="bold" aria-hidden="true" />
                            <span>{inBagQty}</span>
                          </>
                        ) : (
                          <>
                            <Plus size={12} weight="bold" aria-hidden="true" />
                            <span>{ro ? "Adaugă" : "Add"}</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Modal Sticky Action Footer */}
          <div className="mt-7 pt-5 border-t border-[var(--hairline-chalk-strong)] flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center border border-[var(--hairline-chalk-strong)] rounded-[var(--radius-control)] bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label={UI_COPY.modal.decreaseQtyAria[lang]}
                className="w-10 h-10 inline-flex items-center justify-center text-[var(--ink-on-chalk)] hover:bg-[var(--surface-chalk-warm)] cursor-pointer"
              >
                <Minus size={15} weight="bold" aria-hidden="true" />
              </button>
              <span className="w-10 text-center font-mono-tabular text-sm font-semibold">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(12, q + 1))}
                aria-label={UI_COPY.modal.increaseQtyAria[lang]}
                className="w-10 h-10 inline-flex items-center justify-center text-[var(--ink-on-chalk)] hover:bg-[var(--surface-chalk-warm)] cursor-pointer"
              >
                <Plus size={15} weight="bold" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={(e) => {
                onAddMultiple(dish, quantity, e.currentTarget);
                onClose();
              }}
              className="dark-pill-cta flex-1 sm:flex-none inline-flex items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors cursor-pointer tabular-nums"
            >
              <span>{UI_COPY.modal.addToBag[lang]}</span>
              <span className="text-[var(--accent-saffron)]">
                {formatPrice(
                  dish.priceEur * quantity,
                  dish.priceRon * quantity,
                  lang,
                )}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
