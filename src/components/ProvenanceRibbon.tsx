import { type Lang } from "../data/content";
import { BrandStar } from "./ExperienceDetails";

export function ProvenanceRibbon({ lang }: { lang: Lang }) {
  const ro = lang === "ro";
  const items = ro
    ? [
        "RECOLTĂ DE ZORI DIN BANAT",
        "0% ULEIURI RAFINATE DE SEMINȚE",
        "SOSURI & ULEIURI PREPARATE ÎN CASĂ",
        "ELIXIRURI PRESATE LA RECE",
        "LIVRARE TERMO-CERAMICĂ 68°C",
        "TIMIȘOARA · GIROC · DUMBRĂVIȚA · MOȘNIȚA · GHIRODA",
      ]
    : [
        "DAWN BANAT HARVEST",
        "0% REFINED SEED OILS",
        "HOUSE-MADE SAUCES & INFUSED OILS",
        "COLD-PRESSED BOTANICAL ELIXIRS",
        "68°C THERMAL STONEWARE DISPATCH",
        "TIMIȘOARA · GIROC · DUMBRĂVIȚA · MOȘNIȚA · GHIRODA",
      ];

  return (
    <div className="provenance-ribbon" aria-hidden="true">
      <div className="provenance-track">
        {[0, 1].map((dup) => (
          <div className="provenance-group" key={dup}>
            {items.map((text) => (
              <span className="provenance-item" key={`${dup}-${text}`}>
                <span>{text}</span>
                <span className="provenance-star"><BrandStar /></span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
