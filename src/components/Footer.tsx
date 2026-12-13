import { ArrowUpRight, ArrowUp } from "@phosphor-icons/react";
import { type Lang } from "../data/content";
import { BrandStar, MagneticLink } from "./ExperienceDetails";
export function Footer({ lang }: { lang: Lang }) {
  const ro = lang === "ro";
  return (
    <footer className="site-footer">
      <div className="footer-invitation section-pad">
        <div>
          <span className="eyebrow">
            {ro
              ? "MAI PUȚIN ZGOMOT. MAI MULT GUST."
              : "LESS NOISE. MORE FLAVOUR."}
          </span>
          <h2>
            {ro ? "Viața are" : "Life tastes"}
            <br />
            <em>{ro ? "gust mai bun." : "better here."}</em>
          </h2>
        </div>
        <MagneticLink href="#menu" className="footer-round-link">
          <ArrowUpRight size={42} />
          <span>{ro ? "Hai la masă" : "Come hungry"}</span>
        </MagneticLink>
      </div>
      <div className="footer-meta">
        <p>
          Timișoara, România
          <br />
          <span>
            {ro
              ? "Cu rădăcini în Banat. Cu drag pentru tine."
              : "Rooted in Banat. Made for you."}
          </span>
        </p>
        <nav aria-label={ro ? "Navigație subsol" : "Footer navigation"}>
          <a href="#menu">{ro ? "Meniul" : "The menu"}</a>
          <a href="#ritual">{ro ? "Bucătăria" : "The kitchen"}</a>
          <a href="#concierge">{ro ? "Contact" : "Say hello"}</a>
        </nav>
        <a href="#top" className="back-top">
          {ro ? "Înapoi sus" : "Back to top"}
          <ArrowUp size={20} />
        </a>
      </div>
      <div className="footer-wordmark" aria-hidden="true">
        food<span><BrandStar /></span>heals
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} food-heals</span>
        <span>
          {ro
            ? "Concept gastronomic · Experiență demonstrativă"
            : "A culinary concept · An interactive showcase"}
        </span>
        <span>DESIGN & CODE BY PETCU IULIAN</span>
      </div>
    </footer>
  );
}
