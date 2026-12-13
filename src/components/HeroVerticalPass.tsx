import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, Bag, List, X } from "@phosphor-icons/react";
import { type Lang } from "../data/content";
import { BrandStar, MagneticLink } from "./ExperienceDetails";
import { useDialogFocus } from "../hooks/useDialogFocus";

interface HeroProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  bagCount: number;
  onOpenBag: () => void;
}

export function HeroVerticalPass({
  lang,
  onChangeLang,
  bagCount,
  onOpenBag,
}: HeroProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const menuRef = useDialogFocus(menuOpen, () => setMenuOpen(false));
  const ro = lang === "ro";
  const links = [
    { href: "#philosophy", label: ro ? "Filosofia" : "Our philosophy" },
    { href: "#menu", label: ro ? "Meniul" : "The menu" },
    { href: "#tasting", label: ro ? "Degustare" : "Tasting" },
    { href: "#ritual", label: ro ? "Bucătăria" : "The kitchen" },
  ];
  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="wordmark" href="#top" aria-label="food-heals — Home">
          food<span className="brand-star"><BrandStar /></span>heals
          <span className="wordmark-dot">®</span>
        </a>
        <nav
          className="desktop-nav"
          aria-label={ro ? "Navigație principală" : "Main navigation"}
        >
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <div
            className="language-switch"
            role="group"
            aria-label={ro ? "Limba" : "Language"}
          >
            {(["ro", "en"] as const).map((l) => (
              <button
                key={l}
                type="button"
                data-lang={l}
                aria-pressed={lang === l}
                onClick={() => onChangeLang(l)}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            data-bag-target
            className={`bag-button ${bagCount > 0 ? "has-items" : ""}`}
            onClick={onOpenBag}
            aria-label={`${ro ? "Deschide coșul" : "Open bag"} (${bagCount.toString().padStart(2, "0")})`}
          >
            <span className="bag-icon-wrap" aria-hidden="true">
              <Bag size={19} weight={bagCount > 0 ? "fill" : "regular"} />
              {bagCount > 0 && <span className="bag-live-dot" />}
            </span>
            <span className="bag-count-num font-mono-tabular" key={bagCount}>
              {bagCount.toString().padStart(2, "0")}
            </span>
          </button>
          <a href="#concierge" className="header-contact">
            {ro ? "Hai la masă" : "Come to the table"}
            <ArrowUpRight size={17} />
          </a>
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label={ro ? "Deschide navigația" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            <List size={25} />
          </button>
        </div>
      </header>
      <section
        className="cinematic-hero"
        id="top"
        aria-labelledby="hero-heading"
      >
        <div className="hero-image-wrap">
          <img
            className="hero-image"
            src="./assets/hero-editorial.jpg"
            alt=""
            fetchPriority="high"
            onError={(e) => {
              if (e.currentTarget.dataset.fallback) {
                e.currentTarget.style.visibility = "hidden";
              } else {
                e.currentTarget.dataset.fallback = "true";
                e.currentTarget.src = "./assets/dishes/fine-fish.jpg";
              }
            }}
          />
        </div>
        <div className="hero-shade" />
        <div className="hero-topline hero-detail">
          <span>
            {ro ? "O BUCĂTĂRIE CU RĂDĂCINI" : "A KITCHEN ROOTED IN NATURE"}
          </span>
          <span>TIMIȘOARA, ROMÂNIA</span>
        </div>
        <div className="hero-content">
          <div className="hero-kicker hero-detail">
            <span className="little-line" />
            {ro
              ? "Din natură. Cu suflet."
              : "Seasonal by nature. Soulful by choice."}
          </div>
          <h1 className="hero-title" id="hero-heading">
            <span className="line-mask">
              <span className="line-inner">
                {ro ? "Gust firesc." : "Good food."}
              </span>
            </span>
            <span className="line-mask">
              <span className="line-inner hero-italic">
                {ro ? "Un pic sălbatic." : "A little wild."}
              </span>
            </span>
          </h1>
          <div className="hero-bottom-copy hero-detail">
            <p>
              {ro
                ? "Ingrediente de sezon, mâini pricepute, elixiruri presate la rece și sosuri făcute în casă. Din bucătăria noastră, la masa ta."
                : "Seasonal ingredients, thoughtful hands, cold-pressed elixirs and house sauces. From our kitchen to your table."}
            </p>
            <div className="hero-cta-row">
              <MagneticLink href="#menu" className="pill-button butter-button">
                {ro ? "Descoperă meniul" : "Discover the menu"}
                <ArrowUpRight size={20} />
              </MagneticLink>
              <a href="#tasting" className="hero-secondary-link">
                {ro ? "Compune o degustare" : "Curate a tasting"}
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
        <a
          className="hero-seal hero-detail"
          href="#philosophy"
          aria-label={
            ro ? "Descoperă filosofia noastră" : "Discover our philosophy"
          }
        >
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path
                id="seal-path"
                d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"
              />
            </defs>
            <text>
              <textPath href="#seal-path" textLength="276">
                NATURALLY GOOD · THOUGHTFULLY MADE ·{" "}
              </textPath>
            </text>
          </svg>
          <span aria-hidden="true">fh.</span>
        </a>
        <div className="hero-foot hero-detail">
          <a href="#philosophy">
            <span className="scroll-arrow">
              <ArrowDown size={16} />
            </span>
            {ro ? "O poveste de savurat" : "A story to savour"}
          </a>
          <span>
            {ro ? "BINE GĂTIT. BINE TRĂIT." : "EAT WELL. FEEL EVERYTHING."}
          </span>
          <span className="hero-edition">
            EST. 2020 <span>—</span> VOL. 06
          </span>
        </div>
      </section>
      {menuOpen && (
        <div
          className="mobile-nav-overlay"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label={ro ? "Navigație" : "Navigation"}
        >
          <button
            type="button"
            className="mobile-nav-close circle-button"
            onClick={() => setMenuOpen(false)}
            aria-label={ro ? "Închide navigația" : "Close navigation"}
          >
            <X size={25} />
          </button>
          <span className="eyebrow">food-heals · Timișoara</span>
          <nav>
            {[
              ...links,
              {
                href: "#plans",
                label: ro ? "Ritualul zilnic" : "Your daily ritual",
              },
              {
                href: "#concierge",
                label: ro ? "Hai la masă" : "Come to the table",
              },
            ].map((link, i) => (
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                key={link.href}
              >
                <sup>0{i + 1}</sup>
                {link.label}
                <ArrowUpRight size={28} />
              </a>
            ))}
          </nav>
          <p>
            {ro ? "Mâncare bună. Pur și simplu." : "Good food. Simple as that."}
          </p>
        </div>
      )}
    </>
  );
}
