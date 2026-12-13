import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Heart,
  Minus,
  Plus,
  SlidersHorizontal,
  Sparkle,
} from "@phosphor-icons/react";
import {
  ALLERGEN_LABELS,
  ALL_MENU_ITEMS,
  COURSE_LABELS,
  UI_COPY,
  formatPrice,
  type AllergenKey,
  type DietaryCategory,
  type Dish,
  type Lang,
  type MenuCourse,
} from "../data/content";
import { BrandStar, EditorialImage } from "./ExperienceDetails";

interface Props {
  lang: Lang;
  bagQuantities: Record<string, number>;
  favoriteIds: string[];
  onToggleFavorite: (dishId: string) => void;
  onAddDish: (dish: Dish, sourceEl?: HTMLElement | null) => void;
  onUpdateQty: (dishId: string, delta: number) => void;
  onInspectDish: (dish: Dish) => void;
}

const COURSE_ORDER: MenuCourse[] = [
  "all",
  "plates",
  "starters",
  "drinks",
  "sauces",
  "desserts",
];

const CURATED_PREVIEW_IDS = [
  "crispy-sea-bass",
  "duck-sour-cherry",
  "burrata-charred-figs",
  "ginger-turmeric-elixir",
  "fermented-chili-honey",
  "buckwheat-fig-tartlet",
];

const ALLERGEN_FILTER_KEYS: AllergenKey[] = [
  "gluten",
  "dairy",
  "nuts",
  "soy",
  "fish",
];

export function HarvestMenu({
  lang,
  bagQuantities,
  favoriteIds,
  onToggleFavorite,
  onAddDish,
  onUpdateQty,
  onInspectDish,
}: Props) {
  const [course, setCourse] = useState<MenuCourse>("all");
  const [filter, setFilter] = useState<DietaryCategory>("all");
  const [excludedAllergens, setExcludedAllergens] = useState<AllergenKey[]>([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [showAllergens, setShowAllergens] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [sort, setSort] = useState("curated");
  const [pulsingId, setPulsingId] = useState<string | null>(null);

  const ro = lang === "ro";

  const courseCounts: Record<MenuCourse, number> = {
    all: ALL_MENU_ITEMS.length,
    plates: ALL_MENU_ITEMS.filter((d) => d.course === "plates").length,
    starters: ALL_MENU_ITEMS.filter((d) => d.course === "starters").length,
    drinks: ALL_MENU_ITEMS.filter((d) => d.course === "drinks").length,
    sauces: ALL_MENU_ITEMS.filter((d) => d.course === "sauces").length,
    desserts: ALL_MENU_ITEMS.filter((d) => d.course === "desserts").length,
  };

  const toggleAllergen = (key: AllergenKey) => {
    setExcludedAllergens((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const resetAllFilters = () => {
    setCourse("all");
    setFilter("all");
    setExcludedAllergens([]);
    setFavoritesOnly(false);
  };

  const hasActiveSubFilters =
    filter !== "all" || excludedAllergens.length > 0 || favoritesOnly;

  const matches = ALL_MENU_ITEMS.filter((d) => {
    if (course !== "all" && d.course !== course) return false;
    if (filter !== "all" && !d.categories.includes(filter)) return false;
    if (favoritesOnly && !favoriteIds.includes(d.id)) return false;
    if (
      excludedAllergens.some((allergen) => d.allergenKeys.includes(allergen))
    ) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    if (sort === "protein") return b.proteinGrams - a.proteinGrams;
    if (sort === "calories") return a.calories - b.calories;
    if (sort === "price") return a.priceEur - b.priceEur;
    return 0;
  });

  const isPreviewMode =
    course === "all" && !hasActiveSubFilters && !expanded && sort === "curated";

  const visible = isPreviewMode
    ? CURATED_PREVIEW_IDS.map((id) =>
        ALL_MENU_ITEMS.find((item) => item.id === id),
      ).filter((item): item is Dish => Boolean(item))
    : matches;

  const handleQuickAdd = (dish: Dish, buttonEl: HTMLButtonElement) => {
    setPulsingId(dish.id);
    window.setTimeout(() => {
      setPulsingId((curr) => (curr === dish.id ? null : curr));
    }, 520);
    onAddDish(dish, buttonEl);
  };

  const courseBadgeText = (dish: Dish) => {
    if (dish.course === "drinks") return ro ? "ELIXIR BOTANIC" : "BOTANICAL DRINK";
    if (dish.course === "sauces") return ro ? "SOSUL CASEI" : "HOUSE SAUCE";
    if (dish.course === "starters") return ro ? "APERITIV" : "STARTER";
    if (dish.course === "desserts") return ro ? "DESERT BOTANIC" : "BOTANICAL SWEET";
    return dish.categories.includes("plant-based")
      ? ro
        ? "DIN GRĂDINĂ"
        : "FROM THE GARDEN"
      : ro
        ? "SELECȚIA BUCĂTĂRIEI"
        : "KITCHEN FAVOURITE";
  };

  return (
    <section
      id="menu"
      className="seasonal-menu section-pad"
      aria-labelledby="menu-heading"
    >
      <div className="section-index" data-reveal>
        <span>02 / {ro ? "MENIUL COMPLET DE SEZON" : "THE COMPLETE SEASONAL TABLE"}</span>
        <span>
          {ro
            ? "PREPARATE · APERITIVE · BĂUTURI · SOSURI · DESERT"
            : "PLATES · STARTERS · ELIXIRS · SAUCES · SWEET"}
        </span>
      </div>

      <div className="menu-heading-row" data-reveal>
        <h2 id="menu-heading">
          {ro ? "Anotimpul," : "The season,"}
          <br />
          <em>{ro ? "în farfurie și pahar." : "on plate & glass."}</em>
        </h2>
        <div>
          <span className="small-flower"><BrandStar /></span>
          <p>
            {ro
              ? "Douăzeci și două de creații curate: preparate gătite pe foc viu, aperitive fine, elixiruri presate la rece și sosuri făcute zilnic în bucătăria noastră."
              : "Twenty-two honest creations: live-fire plates, delicate starters, cold-pressed botanical elixirs, and small-batch house sauces whisked fresh each dawn."}
          </p>
          <span className="eyebrow">
            {ro
              ? "PROASPĂT · LOCAL · ZERO ULEIURI RAFINATE"
              : "FRESH · LOCAL · ZERO SEED OILS"}
          </span>
        </div>
      </div>

      {/* Course Navigation Tabs */}
      <div
        className="course-tabs-bar"
        role="group"
        aria-label={UI_COPY.menu.coursesAria[lang]}
      >
        {COURSE_ORDER.map((courseKey) => {
          const info = COURSE_LABELS[courseKey];
          const active = course === courseKey;
          return (
            <button
              key={courseKey}
              type="button"
              className="course-tab"
              aria-pressed={active}
              onClick={() => {
                setCourse(courseKey);
                if (courseKey !== "all") setExpanded(true);
              }}
            >
              <span className="course-tab-num font-mono-tabular">
                {info.numeral}
              </span>
              <span className="course-tab-label">{info.label[lang]}</span>
              <span className="course-tab-count font-mono-tabular">
                {courseCounts[courseKey]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="course-subtitle-strip">
        <p>{COURSE_LABELS[course].shortNote[lang]}</p>
        <span className="font-mono-tabular">
          {matches.length.toString().padStart(2, "0")}{" "}
          {ro ? "DISPONIBILE AZI" : "SERVED TODAY"}
        </span>
      </div>

      {/* Secondary Dietary + Allergen + Favorites + Sort Toolbar */}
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
                type="button"
                aria-pressed={filter === value}
                onClick={() => setFilter(value)}
              >
                {
                  (ro
                    ? [
                        "Toate stilurile",
                        "Vegetal",
                        "Bogat în proteine",
                        "Ușor & proaspăt",
                      ]
                    : [
                        "All styles",
                        "Plant-led",
                        "Protein-rich",
                        "Light & fresh",
                      ])[i]
                }
                {filter === value && <span className="filter-dot" />}
              </button>
            ),
          )}
          <button
            type="button"
            className="menu-fav-filter"
            aria-pressed={favoritesOnly}
            onClick={() => setFavoritesOnly((prev) => !prev)}
          >
            <Heart
              size={13}
              weight={favoritesOnly ? "fill" : "regular"}
              aria-hidden="true"
            />
            <span>
              {ro ? "Favorite" : "Saved"}
              {favoriteIds.length > 0 ? ` (${favoriteIds.length})` : ""}
            </span>
          </button>
        </div>

        <div className="menu-toolbar-right">
          <button
            type="button"
            className={`allergen-toggle-btn ${excludedAllergens.length > 0 ? "has-active" : ""}`}
            aria-expanded={showAllergens}
            onClick={() => setShowAllergens((prev) => !prev)}
          >
            <SlidersHorizontal size={14} aria-hidden="true" />
            <span>
              {ro ? "Alergeni" : "Allergens"}
              {excludedAllergens.length > 0
                ? ` (${excludedAllergens.length})`
                : ""}
            </span>
          </button>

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
                {ro ? "Mai puține calorii" : "Lightest first"}
              </option>
              <option value="price">
                {ro ? "Preț crescător" : "Price: low to high"}
              </option>
            </select>
          </label>
        </div>
      </div>

      {/* Expandable Allergen Exclusion Chips */}
      {showAllergens && (
        <div
          className="allergen-bar"
          role="group"
          aria-label={ro ? "Exclude alergeni" : "Exclude allergens"}
        >
          <span className="allergen-bar-label font-mono-tabular">
            {ro ? "EXCLUDE DIN MENIU:" : "FILTER OUT:"}
          </span>
          <div className="allergen-chips">
            {ALLERGEN_FILTER_KEYS.map((key) => {
              const active = excludedAllergens.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  className="allergen-chip"
                  aria-pressed={active}
                  onClick={() => toggleAllergen(key)}
                >
                  {ALLERGEN_LABELS[key][lang]}
                </button>
              );
            })}
            {excludedAllergens.length > 0 && (
              <button
                type="button"
                className="allergen-clear"
                onClick={() => setExcludedAllergens([])}
              >
                {ro ? "Resetează" : "Clear"}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Dish / Drink / Sauce Editorial Grid */}
      <div
        className="dish-grid"
        key={`${course}-${filter}-${sort}-${excludedAllergens.join(",")}-${favoritesOnly}`}
      >
        {visible.map((dish, index) => {
          const qty = bagQuantities[dish.id] ?? 0;
          const isFav = favoriteIds.includes(dish.id);
          const isPulsing = pulsingId === dish.id;
          return (
            <article
              className={`editorial-dish ${qty > 0 ? "is-in-bag" : ""}`}
              key={dish.id}
              style={{ animationDelay: `${Math.min(index, 8) * 55}ms` }}
            >
              <div className="dish-media-frame">
                <button
                  type="button"
                  className="dish-image-button"
                  data-cursor
                  onClick={() => onInspectDish(dish)}
                  aria-label={`${UI_COPY.menu.inspect[lang]}: ${dish.name[lang]}`}
                >
                  <EditorialImage src={dish.image} alt={dish.name[lang]} />
                  <span className="dish-number font-mono-tabular" aria-hidden="true">
                    {dish.code} · {dish.servingSize}
                  </span>
                  {dish.signature && (
                    <span className="dish-signature-tag" aria-hidden="true">
                      <Sparkle size={11} weight="fill" />
                      {ro ? "SEMNĂTURĂ" : "SIGNATURE"}
                    </span>
                  )}
                  <span className="dish-image-label" aria-hidden="true">
                    {courseBadgeText(dish)}
                    <ArrowUpRight size={17} />
                  </span>
                </button>

                <button
                  type="button"
                  className={`dish-fav-btn ${isFav ? "is-fav" : ""}`}
                  aria-pressed={isFav}
                  aria-label={
                    isFav
                      ? `${ro ? "Elimină din favorite" : "Remove from saved"}: ${dish.name[lang]}`
                      : `${ro ? "Salvează la favorite" : "Save favourite"}: ${dish.name[lang]}`
                  }
                  onClick={() => onToggleFavorite(dish.id)}
                >
                  <Heart size={16} weight={isFav ? "fill" : "regular"} />
                </button>
              </div>

              <div className="dish-heading">
                <h3>
                  <button type="button" onClick={() => onInspectDish(dish)}>
                    {dish.name[lang]}
                  </button>
                </h3>
                <span className="dish-price font-mono-tabular">
                  {formatPrice(dish.priceEur, dish.priceRon, lang)}
                </span>
              </div>

              <p className="dish-description">{dish.subtitle[lang]}</p>

              <p className="dish-tasting-whisper">{dish.tastingNotes[lang]}</p>

              <div className="dish-bottom">
                <span className="font-mono-tabular">
                  {dish.calories} kcal <i />{" "}
                  {dish.course === "drinks" || dish.course === "sauces"
                    ? dish.primaryBenefit[lang]
                    : `${dish.proteinGrams}g ${ro ? "proteine" : "protein"}`}
                </span>

                {qty > 0 ? (
                  <div className={`dish-qty-pill ${isPulsing ? "is-popping" : ""}`}>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(dish.id, -1)}
                      aria-label={`${UI_COPY.drawer.removeOneAria[lang]} ${dish.name[lang]}`}
                    >
                      <Minus size={13} weight="bold" aria-hidden="true" />
                    </button>
                    <span className="font-mono-tabular">{qty}</span>
                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(dish, e.currentTarget)}
                      aria-label={`${UI_COPY.drawer.addOneAria[lang]} ${dish.name[lang]}`}
                    >
                      <Plus size={13} weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className={`dish-add ${isPulsing ? "is-popping" : ""}`}
                    onClick={(e) => handleQuickAdd(dish, e.currentTarget)}
                    aria-label={`${ro ? "Adaugă" : "Add to bag"}: ${dish.name[lang]}`}
                  >
                    <span>{ro ? "Adaugă" : "Add to bag"}</span>
                    <span className="dish-add-circle" aria-hidden="true">
                      <Plus size={14} weight="bold" />
                    </span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {matches.length === 0 && (
        <div className="menu-empty">
          <p>{UI_COPY.menu.emptyFilter[lang]}</p>
          <button
            type="button"
            className="text-link"
            onClick={resetAllFilters}
          >
            {UI_COPY.menu.resetFilter[lang]}
          </button>
        </div>
      )}

      {course === "all" && !hasActiveSubFilters && sort === "curated" && (
        <div className="menu-more">
          <span className="eyebrow font-mono-tabular" aria-live="polite">
            {visible.length.toString().padStart(2, "0")} /{" "}
            {ALL_MENU_ITEMS.length.toString().padStart(2, "0")}{" "}
            {ro ? "CREAȚII DE SEZON" : "SEASONAL CREATIONS"}
          </span>
          <button
            type="button"
            className="pill-button outline-button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
          >
            {expanded
              ? ro
                ? "Vezi selecția restrânsă"
                : "Back to curated preview"
              : ro
                ? `Explorează toate cele ${ALL_MENU_ITEMS.length} creații`
                : `Explore all ${ALL_MENU_ITEMS.length} creations`}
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
