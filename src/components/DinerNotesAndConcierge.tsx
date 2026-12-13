import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "@phosphor-icons/react";
import {
  DELIVERY_ZONES,
  DINER_NOTES,
  UI_COPY,
  getItemById,
  type DeliveryZoneId,
  type Dish,
  type Lang,
} from "../data/content";
import { Botanical } from "./ExperienceDetails";

interface Props {
  lang: Lang;
  activeZoneId: DeliveryZoneId;
  onInspectDish?: (dish: Dish) => void;
}

export function DinerNotesAndConcierge({
  lang,
  activeZoneId,
  onInspectDish,
}: Props) {
  const ro = lang === "ro";
  const [values, setValues] = useState({
    name: "",
    email: "",
    message: "",
    zone: activeZoneId,
  });
  const [errors, setErrors] = useState<
    Partial<Record<"name" | "email" | "message", string>>
  >({});
  const [submitted, setSubmitted] = useState(false);
  const summary = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setValues((v) => ({ ...v, zone: activeZoneId }));
  }, [activeZoneId]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next: typeof errors = {};
    if (values.name.trim().length < 2)
      next.name = UI_COPY.concierge.errors.name[lang];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = UI_COPY.concierge.errors.email[lang];
    if (values.message.trim().length < 10)
      next.message = UI_COPY.concierge.errors.message[lang];
    setErrors(next);
    if (Object.keys(next).length)
      requestAnimationFrame(() => summary.current?.focus());
    else {
      setSubmitted(true);
      requestAnimationFrame(() => summary.current?.focus());
    }
  };

  return (
    <section
      id="concierge"
      className="concierge section-pad"
      aria-labelledby="concierge-heading"
    >
      {/* Editorial Table Notes Strip */}
      <div className="diner-notes-band" data-reveal>
        <div className="diner-notes-head">
          <span className="eyebrow">
            {ro ? "NOTE DE LA MASĂ · TIMIȘOARA" : "TABLE NOTES · TIMIȘOARA"}
          </span>
          <span className="diner-notes-disclaimer">
            {UI_COPY.notes.illustrativeNotice[lang]}
          </span>
        </div>
        <div className="diner-notes-grid">
          {DINER_NOTES.map((note, idx) => {
            const linkedDish = getItemById(note.dishId);
            return (
              <figure key={note.id} className="diner-note-card">
                <span className="diner-note-num font-mono-tabular">
                  0{idx + 1}
                </span>
                <blockquote>“{note.quote[lang]}”</blockquote>
                <figcaption>
                  <div>
                    <strong>{note.author}</strong>
                    <span>{note.zone}</span>
                  </div>
                  {linkedDish && onInspectDish && (
                    <button
                      type="button"
                      className="diner-note-dish"
                      onClick={() => onInspectDish(linkedDish)}
                    >
                      <span>{note.favoriteDish[lang]}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </button>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <div className="section-index" data-reveal>
        <span>06 / {ro ? "SĂ STĂM DE VORBĂ" : "LET’S TALK GOOD FOOD"}</span>
        <span>{ro ? "EȘTI BINEVENIT" : "THERE’S ROOM FOR YOU"}</span>
      </div>
      <div className="concierge-grid">
        <div className="concierge-intro" data-reveal>
          <h2 id="concierge-heading">
            {ro ? "Totul începe" : "It starts with"}
            <br />
            <em>{ro ? "cu un salut." : "a hello."}</em>
          </h2>
          <p>
            {ro
              ? "O masă pentru echipă, o întrebare despre ingrediente sau o idee frumoasă. Ne-ar plăcea să auzim de la tine."
              : "A table for your team, a question about ingredients, or a lovely idea. We’d love to hear from you."}
          </p>
          <Botanical />
          <span className="handwritten">
            {ro ? "Cu drag, food-heals." : "With love, food-heals."}
          </span>
        </div>
        <div className="concierge-form-wrap" data-reveal>
          {submitted ? (
            <div
              className="form-success"
              ref={summary}
              tabIndex={-1}
              role="status"
            >
              <span className="success-mark">
                <Check size={30} />
              </span>
              <h3>
                {ro ? "Mulțumim pentru salut." : "Thanks for saying hello."}
              </h3>
              <p>
                {ro
                  ? "Mesajul a fost validat în această demonstrație. Nu a fost trimis niciun email extern."
                  : "Your message was validated in this showcase. No external email has been sent."}
              </p>
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  setSubmitted(false);
                  setValues((v) => ({ ...v, message: "" }));
                }}
              >
                {ro ? "Scrie un alt mesaj" : "Write another message"}
                <ArrowUpRight size={20} />
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={submit}>
              {Object.keys(errors).length > 0 && (
                <div
                  ref={summary}
                  className="form-errors"
                  role="alert"
                  tabIndex={-1}
                >
                  {UI_COPY.concierge.errorSummaryTitle[lang]}
                  {Object.entries(errors).map(([key, error]) => (
                    <a href={`#contact-${key}`} key={key}>
                      {error}
                    </a>
                  ))}
                </div>
              )}
              <div className="form-row">
                {(["name", "email"] as const).map((field) => (
                  <label key={field} htmlFor={`contact-${field}`}>
                    {field === "name"
                      ? ro
                        ? "Numele tău"
                        : "Your name"
                      : "Email"}
                    <input
                      id={`contact-${field}`}
                      name={field}
                      type={field === "email" ? "email" : "text"}
                      autoComplete={field}
                      value={values[field]}
                      required
                      aria-invalid={Boolean(errors[field])}
                      aria-describedby={
                        errors[field] ? `${field}-error` : undefined
                      }
                      placeholder={
                        field === "name"
                          ? ro
                            ? "Cum te numești?"
                            : "What shall we call you?"
                          : "you@example.com"
                      }
                      onChange={(e) =>
                        setValues({ ...values, [field]: e.target.value })
                      }
                    />
                    {errors[field] && (
                      <span className="field-error" id={`${field}-error`}>
                        {errors[field]}
                      </span>
                    )}
                  </label>
                ))}
              </div>
              <label htmlFor="contact-zone">
                {ro ? "Zona ta" : "Your neighbourhood"}
                <select
                  id="contact-zone"
                  name="zone"
                  value={values.zone}
                  onChange={(e) =>
                    setValues({
                      ...values,
                      zone: e.target.value as DeliveryZoneId,
                    })
                  }
                >
                  {DELIVERY_ZONES.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.name}
                    </option>
                  ))}
                </select>
              </label>
              <label htmlFor="contact-message">
                {ro ? "Ce ai în minte?" : "What’s on your mind?"}
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={3}
                  value={values.message}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : undefined
                  }
                  placeholder={ro ? "Spune-ne câte ceva…" : "Tell us a little…"}
                  onChange={(e) =>
                    setValues({ ...values, message: e.target.value })
                  }
                />
                {errors.message && (
                  <span id="message-error" className="field-error">
                    {errors.message}
                  </span>
                )}
              </label>
              <div className="form-submit-row">
                <p>
                  {ro
                    ? "Formular demonstrativ. Mesajele rămân în această pagină."
                    : "Showcase form. Messages stay on this page."}
                </p>
                <button className="pill-button dark-button" type="submit">
                  {ro ? "Trimite mesajul" : "Send a little hello"}
                  <ArrowUpRight size={20} />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
