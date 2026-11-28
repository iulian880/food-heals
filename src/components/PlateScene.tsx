import { useEffect, useRef, useState, type RefObject } from "react";
import { type Dish, type Lang } from "../data/content";
import { EditorialImage } from "./ExperienceDetails";
import type { SceneState } from "../three/plateScene";

interface Props {
  dish: Dish;
  lang: Lang;
  mode?: "card" | "showcase" | "detail";
  progress?: RefObject<number>;
  exploded?: boolean;
  replay?: number;
  angle?: number;
  onAvailability?: (available: boolean) => void;
}
export function PlateScene({
  dish,
  lang,
  mode = "card",
  progress,
  exploded = false,
  replay = 0,
  angle = 0,
  onAvailability,
}: Props) {
  const container = useRef<HTMLDivElement>(null),
    host = useRef<HTMLDivElement>(null);
  const options = useRef<SceneState>({
    progress: null,
    exploded,
    replay,
    angle,
  });
  options.current = {
    progress: progress?.current ?? null,
    exploded,
    replay,
    angle,
  };
  const progressSource = useRef(progress);
  progressSource.current = progress;
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">(
    "loading",
  );
  useEffect(() => {
    onAvailability?.(status === "ready");
  }, [status, onAvailability]);
  useEffect(() => {
    const element = container.current,
      target = host.current;
    if (!element || !target) return;
    let cleanup: (() => void) | undefined,
      disposed = false,
      generation = 0;
    const observer = new IntersectionObserver(
      async (entries) => {
        const visible = entries[0].isIntersecting;
        const run = ++generation;
        if (!visible) {
          cleanup?.();
          cleanup = undefined;
          setStatus("loading");
          return;
        }
        try {
          const { mountPlateScene } = await import("../three/plateScene");
          if (disposed || run !== generation) return;
          cleanup = mountPlateScene(
            target,
            dish.id,
            mode,
            () => ({
              ...options.current,
              progress: progressSource.current?.current ?? null,
            }),
            () => {
              cleanup?.();
              cleanup = undefined;
              setStatus("fallback");
            },
          );
          setStatus("ready");
        } catch {
          if (!disposed && run === generation) setStatus("fallback");
        }
      },
      { rootMargin: "160px" },
    );
    observer.observe(element);
    return () => {
      disposed = true;
      generation++;
      observer.disconnect();
      cleanup?.();
    };
  }, [dish.id, mode]);
  return (
    <div
      className={`plate-scene plate-scene--${mode}`}
      ref={container}
      data-state={status}
    >
      <div className="plate-photo-fallback" aria-hidden={status === "ready"}>
        <EditorialImage src={dish.image} alt={dish.name[lang]} />
      </div>
      <div
        className="plate-webgl"
        ref={host}
        role="img"
        aria-hidden={status !== "ready"}
        aria-label={`${lang === "ro" ? "Miniatură 3D" : "3D miniature"}: ${dish.name[lang]}`}
      />
      {status === "loading" && (
        <span className="plate-loading">
          {lang === "ro" ? "Pregătim farfuria" : "Setting the plate"}
          <span>···</span>
        </span>
      )}
      {status === "fallback" && mode !== "card" && (
        <span className="plate-fallback-note">
          {lang === "ro"
            ? "Vedere fotografică · 3D indisponibil pe acest dispozitiv"
            : "Photographic view · 3D unavailable on this device"}
        </span>
      )}
    </div>
  );
}
