import { useState } from "react";
import { ArrowDown, ArrowUpRight, Check, Plus } from "@phosphor-icons/react";
import {
  DISHES,
  UI_COPY,
  formatPrice,
  type DietaryCategory,
  type Dish,
  type Lang,
} from "../data/content";
import { EditorialImage } from "./ExperienceDetails";

interface Props {
  lang: Lang;
  bagQuantities: Record<string, number>;
  onAddDish: (dish: Dish) => void;
  onInspectDish: (dish: Dish) => void;
}
export function HarvestMenu({
  lang,
  bagQuantities,
  onAddDish,
  onInspectDish,
}: Props) {
  const [filter, setFilter] = useState<DietaryCategory>("all");
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState("curated");
  const ro = lang === "ro";
  const curated = [
    DISHES[2],
    DISHES[1],
    DISHES[0],
    ...DISHES.filter((_, i) => i > 2),
  ];
  const matches = curated
    .filter((d) => filter === "all" || d.categories.includes(filter))
    .sort((a, b) =>
      sort === "protein"
        ? b.proteinGrams - a.proteinGrams
        : sort === "calories"
          ? a.calories - b.calories
          : 0,
    );
  const visible = expanded || filter !== "all" ? matches : matches.slice(0, 3);
  return (
    <section
      id="menu"
      className="seasonal-menu section-pad"
      aria-labelledby="menu-heading"
    >
      <div className="section-index" data-reveal>
        <span>02 / {ro ? "MENIUL DE SEZON" : "THE SEASONAL TABLE"}</span>
        <span>
          {ro
            ? "ALES CU GRIJĂ. GĂTIT CU SUFLET."
            : "THOUGHTFULLY SOURCED. SOULFULLY MADE."}
        </span>
      </div>
      <div className="menu-heading-row" data-reveal>
        <h2 id="menu-heading">
          {ro ? "Anotimpul," : "The season,"}
          <br />
          <em>{ro ? "în farfurie." : "on a plate."}</em>
        </h2>
        <div>
          <span className="small-flower">✳</span>
          <p>
            {ro
              ? "Câteva ingrediente extraordinare. Un strop de imaginație. Descoperă ce gătim pentru tine."
              : "A few extraordinary ingredients. A little imagination. Discover what’s cooking in our kitchen."}
          </p>
          <span className="eyebrow">
            {ro
              ? "PROASPĂT · LOCAL · PLIN DE VIAȚĂ"
              : "FRESH · LOCAL · FULL OF LIFE"}
          </span>
        </div>
      </div>
      <div className="menu-toolbar">
        <div
          className="menu-filters"
          role="group"
          aria-label={UI_COPY.menu.filtersAria[lang]}
        >
          {(["all", "plant-based", "high-protein", "gut-reset"] as const).map(
            (value, i) => (
              <button
                key={value}
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {
                  (ro
                    ? [
                        "Toate preparatele",
                        "Vegetal",
                        "Bogat în proteine",
                        "Ușor & proaspăt",
                      ]
                    : [
                        "The full menu",
                        "Plant-led",
                        "Protein-rich",
                        "Light & fresh",
                      ])[i]
                }
                {filter === value && <span className="filter-dot" />}
              </button>
            ),
          )}
        </div>
        <label className="menu-sort">
          <span className="sr-only">{UI_COPY.menu.sortLabel[lang]}</span>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="curated">
              {ro ? "Selecția chefului" : "Chef’s selection"}
            </option>
            <option value="protein">
              {ro ? "Mai multe proteine" : "Highest protein"}
            </option>
            <option value="calories">
              {ro ? "Mai puține calorii" : "Lightest plates"}
            </option>
          </select>
        </label>
      </div>
      <div className="dish-grid" key={`${filter}-${sort}`}>
        {visible.map((dish, index) => (
          <article
            className="editorial-dish"
            key={dish.id}
            style={{ animationDelay: `${index * 65}ms` }}
          >
            <button
              className="dish-image-button"
              data-cursor
              onClick={() => onInspectDish(dish)}
              aria-label={`${UI_COPY.menu.inspect[lang]}: ${dish.name[lang]}`}
            >
              <EditorialImage src={dish.image} alt={dish.name[lang]} />
              <span className="dish-number" aria-hidden="true">
                N° {DISHES.indexOf(dish) + 1 < 10 ? "0" : ""}
                {DISHES.indexOf(dish) + 1}
              </span>
              <span className="dish-image-label" aria-hidden="true">
                {dish.categories.includes("plant-based")
                  ? ro
                    ? "DIN GRĂDINĂ"
                    : "FROM THE GARDEN"
                  : ro
                    ? "SELECȚIA BUCĂTĂRIEI"
                    : "KITCHEN FAVOURITE"}
                <ArrowUpRight size={17} />
              </span>
            </button>
            <div className="dish-heading">
              <h3>
                <button onClick={() => onInspectDish(dish)}>
                  {dish.name[lang]}
                </button>
              </h3>
              <span>{formatPrice(dish.priceEur, dish.priceRon, lang)}</span>
            </div>
            <p className="dish-description">{dish.subtitle[lang]}</p>
            <div className="dish-bottom">
              <span>
                {dish.calories} kcal <i /> {dish.proteinGrams}g{" "}
                {ro ? "proteine" : "protein"}
              </span>
              <button
                className="dish-add"
                onClick={() => onAddDish(dish)}
                aria-label={`${bagQuantities[dish.id] ? `${bagQuantities[dish.id]} ${ro ? "în coș" : "in bag"}` : ro ? "Adaugă" : "Add to bag"}: ${dish.name[lang]}`}
              >
                {bagQuantities[dish.id] ? (
                  <>
                    <Check size={16} />
                    <span>
                      {bagQuantities[dish.id]} {ro ? "în coș" : "in bag"}
                    </span>
                  </>
                ) : (
                  <>
                    <span>{ro ? "Adaugă" : "Add to bag"}</span>
                    <Plus size={17} />
                  </>
                )}
              </button>
            </div>
          </article>
        ))}
      </div>
      {matches.length === 0 && (
        <div className="menu-empty">
          <p>{UI_COPY.menu.emptyFilter[lang]}</p>
          <button className="text-link" onClick={() => setFilter("all")}>
            {UI_COPY.menu.resetFilter[lang]}
          </button>
        </div>
      )}
      {filter === "all" && (
        <div className="menu-more">
          <span className="eyebrow" aria-live="polite">
            {visible.length.toString().padStart(2, "0")} /{" "}
            {DISHES.length.toString().padStart(2, "0")}{" "}
            {ro ? "PREPARATE" : "SEASONAL PLATES"}
          </span>
          <button
            className="pill-button outline-button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
          >
            {expanded
              ? ro
                ? "Vezi selecția"
                : "Back to the selection"
              : ro
                ? "Explorează întregul meniu"
                : "Explore the full menu"}
            <ArrowDown
              size={19}
              style={{ transform: expanded ? "rotate(180deg)" : undefined }}
            />
          </button>
          <span className="menu-note">
            {ro ? "Gătit cu grijă. Mereu." : "Made with care. Always."}
          </span>
        </div>
      )}
    </section>
  );
}
