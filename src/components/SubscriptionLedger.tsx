import { useState } from "react";
import { ArrowUpRight, Check } from "@phosphor-icons/react";
import {
  SUBSCRIPTION_PLANS,
  UI_COPY,
  formatPrice,
  type Lang,
  type SubscriptionPlan,
} from "../data/content";
import { BrandStar } from "./ExperienceDetails";
export type PlanCadence = "monthly" | "weekly";
interface Props {
  lang: Lang;
  selectedPlanId: SubscriptionPlan["id"] | null;
  selectedCadence: PlanCadence;
  onSelectPlan: (plan: SubscriptionPlan, cadence: PlanCadence) => void;
}
export function SubscriptionLedger({
  lang,
  selectedPlanId,
  selectedCadence,
  onSelectPlan,
}: Props) {
  const [cadence, setCadence] = useState<PlanCadence>(selectedCadence);
  const ro = lang === "ro";
  return (
    <section
      id="plans"
      className="daily-ritual section-pad"
      aria-labelledby="plans-heading"
    >
      <div className="section-index" data-reveal>
        <span>05 / {ro ? "RITUALUL TĂU ZILNIC" : "YOUR DAILY RITUAL"}</span>
        <span>
          {ro ? "MAI MULT DECÂT O MASĂ BUNĂ" : "MORE THAN A GOOD MEAL"}
        </span>
      </div>
      <div className="plans-heading-row" data-reveal>
        <h2 id="plans-heading">
          {ro ? "Fă loc" : "Make room"}
          <br />
          <em>{ro ? "pentru bine." : "for the good."}</em>
        </h2>
        <div>
          <p>
            {ro
              ? "Mesele bune nu trebuie să fie o ocazie specială. Alege ritmul care ți se potrivește."
              : "Eating well shouldn’t be a special occasion. Find a rhythm that feels like you."}
          </p>
          <div
            className="cadence-toggle"
            role="group"
            aria-label={UI_COPY.plans.cadenceAria[lang]}
          >
            {(["monthly", "weekly"] as const).map((c) => (
              <button
                key={c}
                aria-pressed={cadence === c}
                onClick={() => setCadence(c)}
              >
                {c === "monthly"
                  ? ro
                    ? "Lunar"
                    : "Monthly"
                  : ro
                    ? "Săptămânal"
                    : "Weekly"}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="plan-grid">
        {SUBSCRIPTION_PLANS.map((plan, i) => {
          const selected =
            selectedPlanId === plan.id && selectedCadence === cadence;
          return (
            <article
              className={`plan-card ${plan.highlighted ? "plan-featured" : ""}`}
              key={plan.id}
              data-reveal
            >
              <div className="plan-top">
                <span>
                  0{i + 1} / {plan.name[lang]}
                </span>
                {plan.highlighted && (
                  <span className="plan-fav-tag">
                    {ro ? "FAVORITUL CASEI" : "THE HOUSE FAVOURITE"}{" "}
                    <BrandStar />
                  </span>
                )}
              </div>
              <h3>{plan.name[lang]}</h3>
              <p className="plan-tagline">{plan.tagline[lang]}</p>
              <div className="plan-price">
                {formatPrice(
                  cadence === "monthly" ? plan.monthlyEur : plan.weeklyEur,
                  cadence === "monthly" ? plan.monthlyRon : plan.weeklyRon,
                  lang,
                )}
                <span>
                  {plan.id === "starter"
                    ? UI_COPY.plans.perMealSingle[lang]
                    : cadence === "monthly"
                      ? UI_COPY.plans.perMonth[lang]
                      : UI_COPY.plans.perWeek[lang]}
                </span>
              </div>
              <ul>
                {plan.features[lang].map((feature) => (
                  <li key={feature}>
                    <Check size={15} />
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className="plan-select"
                onClick={() => onSelectPlan(plan, cadence)}
              >
                {selected
                  ? ro
                    ? "Selectat în coș"
                    : "Selected in your bag"
                  : ro
                    ? "Alege acest ritual"
                    : "Make it your ritual"}
                <ArrowUpRight size={21} />
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
