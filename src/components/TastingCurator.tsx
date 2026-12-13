import { useState } from "react";
import { ArrowUpRight, Check, Sparkle } from "@phosphor-icons/react";
import {
  TASTING_MOODS,
  formatPrice,
  getItemById,
  type Dish,
  type Lang,
  type TastingDietId,
  type TastingMoodId,
} from "../data/content";
import { EditorialImage } from "./ExperienceDetails";

interface TastingCuratorProps {
  lang: Lang;
  onAddFlight: (items: Dish[], sourceEl?: HTMLElement | null) => void;
  onInspectDish: (dish: Dish) => void;
}

export function TastingCurator({
  lang,
  onAddFlight,
  onInspectDish,
}: TastingCuratorProps) {
  const [moodId, setMoodId] = useState<TastingMoodId>("focus");
  const [dietId, setDietId] = useState<TastingDietId>("omnivore");
  const [justAdded, setJustAdded] = useState(false);

  const ro = lang === "ro";
  const mood = TASTING_MOODS.find((m) => m.id === moodId) ?? TASTING_MOODS[0];
  const pairing = mood.pairings[dietId];

  const flightItems = [
    getItemById(pairing.plateId),
    getItemById(pairing.sauceId),
    getItemById(pairing.drinkId),
    pairing.dessertId ? getItemById(pairing.dessertId) : undefined,
  ].filter(Boolean) as Dish[];

  const rawEur = flightItems.reduce((sum, d) => sum + d.priceEur, 0);
  const rawRon = flightItems.reduce((sum, d) => sum + d.priceRon, 0);
  const flightEur = +(rawEur * 0.9).toFixed(2);
  const flightRon = Math.round(rawRon * 0.9);
  const totalKcal = flightItems.reduce((sum, d) => sum + d.calories, 0);
  const totalProtein = flightItems.reduce((sum, d) => sum + d.proteinGrams, 0);
  const totalFiber = flightItems.reduce((sum, d) => sum + d.fiberGrams, 0);

  const courseTag = (course: Dish["course"]) => {
    if (course === "plates") return ro ? "FEL PRINCIPAL" : "CENTREPIECE";
    if (course === "starters") return ro ? "APERITIV" : "FIRST COURSE";
    if (course === "sauces") return ro ? "SOSUL CASEI" : "HOUSE SAUCE";
    if (course === "drinks") return ro ? "ELIXIR BOTANIC" : "BOTANICAL ELIXIR";
    return ro ? "FINAL DULCE" : "SWEET CLOSE";
  };

  const handleAdd = (sourceEl: HTMLElement) => {
    onAddFlight(flightItems, sourceEl);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section
      id="tasting"
      className="tasting-curator section-pad"
      aria-labelledby="tasting-heading"
    >
      <div className="section-index" data-reveal>
        <span>
          02B / {ro ? "SOMELIERUL DE GUST" : "THE TASTING CURATOR"}
        </span>
        <span>
          {ro
            ? "ASOCIERI DE CHEF · -10% ARMONIE"
            : "CHEF-PAIRED FLIGHTS · 10% HARMONY PRIVILEGE"}
        </span>
      </div>

      <div className="tasting-header" data-reveal>
        <div>
          <h2 id="tasting-heading">
            {ro ? "Compune-ți" : "Curate your"}
            <br />
            <em>{ro ? "degustarea." : "tasting table."}</em>
          </h2>
        </div>
        <div className="tasting-intro">
          <p>
            {ro
              ? "Alege starea pe care o cauți și stilul tău alimentar. Bucătăria noastră potrivește instant felul principal, sosul artizanal și elixirul botanic ideal."
              : "Choose the rhythm you’re craving and your table style. Our kitchen instantly pairs the ideal plate, house-made sauce, and cold-pressed botanical elixir."}
          </p>
        </div>
      </div>

      <div className="tasting-controls" data-reveal>
        <div
          className="tasting-mood-pills"
          role="group"
          aria-label={ro ? "Alege starea" : "Choose mood"}
        >
          {TASTING_MOODS.map((m, index) => (
            <button
              key={m.id}
              type="button"
              className="tasting-mood-btn"
              aria-pressed={moodId === m.id}
              onClick={() => setMoodId(m.id)}
            >
              <span className="tasting-mood-num font-mono-tabular">
                0{index + 1}
              </span>
              <span className="tasting-mood-label">{m.label[lang]}</span>
            </button>
          ))}
        </div>

        <div
          className="tasting-diet-toggle"
          role="group"
          aria-label={ro ? "Preferință alimentară" : "Dietary preference"}
        >
          {(
            [
              { id: "omnivore", en: "Omnivore", ro: "Omnivor" },
              { id: "pescatarian", en: "Pescatarian", ro: "Pescatarian" },
              { id: "plant-based", en: "Plant-Led", ro: "Vegetal" },
            ] as const
          ).map((diet) => (
            <button
              key={diet.id}
              type="button"
              aria-pressed={dietId === diet.id}
              onClick={() => setDietId(diet.id)}
            >
              {diet[lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="tasting-stage" key={`${moodId}-${dietId}`}>
        <div className="tasting-cards" data-count={flightItems.length}>
          {flightItems.map((item, idx) => (
            <article
              className="tasting-card"
              key={item.id}
              style={{ animationDelay: `${idx * 85}ms` }}
            >
              <button
                type="button"
                className="tasting-card-media"
                data-cursor
                onClick={() => onInspectDish(item)}
                aria-label={`${ro ? "Detalii" : "Inspect"}: ${item.name[lang]}`}
              >
                <EditorialImage src={item.image} alt={item.name[lang]} />
                <span className="tasting-course-badge">
                  {courseTag(item.course)}
                </span>
              </button>
              <div className="tasting-card-info">
                <div className="tasting-card-top">
                  <span className="font-mono-tabular">{item.servingSize}</span>
                  <span className="font-mono-tabular">
                    {formatPrice(item.priceEur, item.priceRon, lang)}
                  </span>
                </div>
                <h3>
                  <button type="button" onClick={() => onInspectDish(item)}>
                    {item.name[lang]}
                  </button>
                </h3>
                <p>{item.tastingNotes[lang]}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="tasting-summary-bar">
          <div className="tasting-sommelier">
            <span className="tasting-sommelier-label">
              <Sparkle size={14} weight="fill" aria-hidden="true" />
              {ro ? "NOTA SOMELIERULUI DE BUCĂTĂRIE" : "KITCHEN PAIRING NOTE"}
            </span>
            <p>{mood.sommelierNote[lang]}</p>
          </div>

          <div className="tasting-ledger font-mono-tabular">
            <div>
              <strong>{totalKcal}</strong>
              <span>kcal</span>
            </div>
            <div>
              <strong>{totalProtein}g</strong>
              <span>{ro ? "proteine" : "protein"}</span>
            </div>
            <div>
              <strong>{totalFiber}g</strong>
              <span>{ro ? "fibre" : "fiber"}</span>
            </div>
          </div>

          <div className="tasting-cta-wrap">
            <div className="tasting-price-stack">
              <span className="tasting-price-strike font-mono-tabular">
                {formatPrice(rawEur, rawRon, lang)}
              </span>
              <span className="tasting-price-final">
                {formatPrice(flightEur, flightRon, lang)}
              </span>
            </div>
            <button
              type="button"
              className={`pill-button butter-button tasting-add-btn ${justAdded ? "is-added" : ""}`}
              onClick={(e) => handleAdd(e.currentTarget)}
            >
              {justAdded ? (
                <>
                  <Check size={18} weight="bold" aria-hidden="true" />
                  <span>
                    {ro ? "Degustare adăugată" : "Tasting added to bag"}
                  </span>
                </>
              ) : (
                <>
                  <span>
                    {ro
                      ? `Adaugă toate cele ${flightItems.length}`
                      : `Add all ${flightItems.length} to bag`}
                  </span>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
