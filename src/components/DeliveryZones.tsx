import { ArrowUpRight, Check } from "@phosphor-icons/react";
import {
  DELIVERY_ZONES,
  type DeliveryZoneId,
  type Lang,
} from "../data/content";
import { EditorialImage } from "./ExperienceDetails";
interface Props {
  lang: Lang;
  activeZoneId: DeliveryZoneId;
  onSelectZone: (id: DeliveryZoneId) => void;
}
export function DeliveryZones({ lang, activeZoneId, onSelectZone }: Props) {
  const ro = lang === "ro";
  const zone =
    DELIVERY_ZONES.find((z) => z.id === activeZoneId) ?? DELIVERY_ZONES[0];
  return (
    <section
      className="neighbourhood section-pad"
      id="zones"
      aria-labelledby="zones-heading"
    >
      <div className="section-index" data-reveal>
        <span>04 / {ro ? "APROAPE DE TINE" : "AROUND THE NEIGHBOURHOOD"}</span>
        <span>TIMIȘOARA & {ro ? "ÎMPREJURIMI" : "BEYOND"}</span>
      </div>
      <div className="neighbourhood-grid">
        <div className="zone-photo" data-reveal>
          <EditorialImage key={zone.image} src={zone.image} alt={zone.name} />
          <div className="zone-caption">
            <span>{zone.coordinates}</span>
            <span>{zone.name}</span>
          </div>
          <span className="zone-photo-stamp">fh.</span>
        </div>
        <div className="zone-info">
          <h2 data-reveal>
            {ro ? "De la noi," : "Our kitchen."}
            <br />
            <em>{ro ? "la masa ta." : "Your table."}</em>
          </h2>
          <p data-reveal>
            {ro
              ? "Aceeași grijă, oriunde te așezi la masă. Alege zona și descoperă unde ajunge bucătăria noastră."
              : "The same thoughtful food, wherever you pull up a chair. Find your neighbourhood. We’ll take care of the rest."}
          </p>
          <div
            className="zone-list"
            aria-label={ro ? "Zone de livrare" : "Delivery areas"}
          >
            {DELIVERY_ZONES.map((z, i) => (
              <button
                key={z.id}
                onClick={() => onSelectZone(z.id)}
                aria-pressed={z.id === activeZoneId}
              >
                <span className="zone-list-number">0{i + 1}</span>
                <span>{z.name}</span>
                {z.id === activeZoneId ? (
                  <Check size={22} />
                ) : (
                  <ArrowUpRight size={22} />
                )}
              </button>
            ))}
          </div>
          <div className="zone-selected" aria-live="polite">
            <span className="filter-dot" />
            {ro ? "Zona selectată" : "Selected neighbourhood"}: {zone.name}
            <span>~{zone.etaMinutes} min</span>
          </div>
        </div>
      </div>
    </section>
  );
}
