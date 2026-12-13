import { ArrowUpRight } from "@phosphor-icons/react";
import { type Lang } from "../data/content";
import { Botanical, BrandStar, EditorialImage } from "./ExperienceDetails";

export function Philosophy({ lang }: { lang: Lang }) {
  const ro = lang === "ro";
  const statement = ro
    ? "Credem că mâncarea bună începe cu respect. Pentru pământ. Pentru anotimpuri. Pentru tine."
    : "We believe good food begins with a little respect. For the earth. For the seasons. For you.";
  return (
    <section
      className="philosophy section-pad"
      id="philosophy"
      aria-labelledby="philosophy-heading"
    >
      <div className="section-index" data-reveal>
        <span>01 / {ro ? "FILOSOFIA NOASTRĂ" : "OUR PHILOSOPHY"}</span>
        <span>
          {ro ? "SIMPLU, DAR NICIODATĂ OBIȘNUIT" : "SIMPLE, NEVER ORDINARY"}
        </span>
      </div>
      <div className="philosophy-main">
        <div className="philosophy-aside" data-reveal>
          <Botanical className="botanical-drawing" />
          <span>
            {ro
              ? "Rădăcini locale.\nCuriozitate fără limite."
              : "Locally rooted.\nEndlessly curious."}
          </span>
        </div>
        <div>
          <h2 className="manifesto-copy" id="philosophy-heading">
            {statement.split(" ").map((word, i) => (
              <span key={i} className="manifesto-word">
                {word}{" "}
              </span>
            ))}
          </h2>
          <div className="philosophy-detail" data-reveal>
            <span className="small-flower"><BrandStar /></span>
            <p>
              {ro
                ? "Luăm ce ne oferă sezonul și lăsăm ingredientele să vorbească. Fără scurtături. Doar gust, grijă și ceva ce nu încape într-o rețetă."
                : "We take what the season gives us and let the ingredients do the talking. No shortcuts. Just flavour, care, and something you won’t find in a recipe."}
            </p>
            <a href="#ritual" className="text-link">
              {ro ? "Intră în bucătărie" : "Inside our kitchen"}
              <ArrowUpRight size={19} />
            </a>
          </div>
        </div>
      </div>
      <div className="philosophy-photo" data-reveal>
        <EditorialImage
          src="./assets/zones/banat-harvest.jpg"
          alt={ro ? "Recoltă de sezon din Banat" : "Seasonal harvest in Banat"}
          parallax
        />
        <div className="photo-caption">
          <span>BANAT, ROMÂNIA</span>
          <span>{ro ? "Totul începe aici." : "Everything begins here."}</span>
        </div>
      </div>
    </section>
  );
}
