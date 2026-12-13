import { ArrowUpRight } from "@phosphor-icons/react";
import { type Lang } from "../data/content";
import { BrandStar, EditorialImage, MagneticLink } from "./ExperienceDetails";

export function CulinaryRitual({ lang }: { lang: Lang }) {
  const ro = lang === "ro";
  const steps = ro
    ? [
        [
          "Din pământ.",
          "Alegem ingredientele pentru gust, la momentul lor cel mai bun. Sezonul scrie prima pagină.",
        ],
        [
          "Prin foc.",
          "Rumenit, copt lent, asezonat din instinct. Lăsăm timpul și priceperea să-și facă treaba.",
        ],
        [
          "Cu suflet.",
          "Ultima frunză. Ultima picătură. Aceeași grijă pentru fiecare farfurie care pleacă din bucătărie.",
        ],
      ]
    : [
        [
          "From the earth.",
          "Ingredients chosen for flavour, at their very best. The season writes the first chapter.",
        ],
        [
          "Through the fire.",
          "Charred, slow-roasted, seasoned by instinct. We let time and a little craft do their thing.",
        ],
        [
          "With a little soul.",
          "The final leaf. The last drizzle. The same care in every plate that leaves our kitchen.",
        ],
      ];
  return (
    <section
      id="ritual"
      className="kitchen-section"
      aria-labelledby="ritual-heading"
    >
      <div className="kitchen-cinema">
        <EditorialImage
          src="./assets/zones/chef-kitchen.jpg"
          alt={
            ro
              ? "Chef aranjând farfuriile în bucătărie"
              : "Chef finishing plates in the kitchen"
          }
          parallax
        />
        <div className="kitchen-shade" />
        <div className="kitchen-content">
          <div className="section-index">
            <span>03 / {ro ? "ARTA GRIJII" : "THE ART OF CARING"}</span>
            <span>{ro ? "DIN BUCĂTĂRIA NOASTRĂ" : "FROM OUR KITCHEN"}</span>
          </div>
          <h2 id="ritual-heading" data-reveal>
            {ro ? "Mâini pricepute." : "Thoughtful hands."}
            <br />
            <em>{ro ? "Gust de neuitat." : "Unforgettable food."}</em>
          </h2>
          <div className="kitchen-rule" />
          <div className="kitchen-foot">
            <p>
              {ro
                ? "În spatele fiecărei farfurii, o mie de gesturi mici."
                : "Behind every plate, a thousand little things done right."}
            </p>
            <span className="handwritten">
              {ro ? "Asta e grija noastră." : "That’s our kind of craft."}
            </span>
          </div>
        </div>
      </div>
      <div className="ritual-steps section-pad">
        {steps.map(([title, body], i) => (
          <article key={title} data-reveal>
            <span className="ritual-number">
              0{i + 1}
              <span><BrandStar /></span>
            </span>
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
      <div className="kitchen-invitation">
        <span>
          {ro
            ? "Lucrurile bune merită un ritual."
            : "Good things deserve a daily ritual."}
        </span>
        <MagneticLink href="#plans" className="text-link">
          {ro ? "Găsește-ți ritmul" : "Find your rhythm"}
          <ArrowUpRight size={20} />
        </MagneticLink>
      </div>
    </section>
  );
}
