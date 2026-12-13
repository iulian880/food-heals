import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";

export function BrandStar({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`brand-star-svg ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      >
        <line x1="12" y1="2.2" x2="12" y2="21.8" />
        <line x1="2.2" y1="12" x2="21.8" y2="12" />
        <line x1="5.07" y1="5.07" x2="18.93" y2="18.93" />
        <line x1="18.93" y1="5.07" x2="5.07" y2="18.93" />
      </g>
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function Botanical({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 240"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.1">
        <path d="M89 232C86 180 106 125 91 34M91 165C64 150 42 130 31 102M95 130C121 113 139 90 148 67M94 93C73 78 60 59 56 35" />
        <path d="M91 51C64 32 77 11 88 5C102 20 106 33 91 51ZM94 92C104 65 124 57 139 57C136 81 120 95 94 92ZM95 131C69 121 58 102 61 84C84 88 97 105 95 131ZM88 183C105 156 128 154 145 157C138 179 115 191 88 183ZM32 105C9 93 9 70 16 57C36 65 43 85 32 105ZM48 128C51 104 66 99 76 99C78 120 66 131 48 128ZM128 102C121 80 129 63 139 56C153 74 150 92 128 102ZM57 38C38 28 39 12 44 3C61 12 66 24 57 38Z" />
      </g>
    </svg>
  );
}

export function MagneticLink({
  children,
  href,
  className = "",
}: {
  children: ReactNode;
  href: string;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reset = () => {
    if (ref.current)
      gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
  };
  return (
    <a
      ref={ref}
      href={href}
      className={className}
      onPointerMove={(event) => {
        if (
          event.pointerType !== "mouse" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const bounds = event.currentTarget.getBoundingClientRect();
        gsap.to(event.currentTarget, {
          x: (event.clientX - bounds.left - bounds.width / 2) * 0.15,
          y: (event.clientY - bounds.top - bounds.height / 2) * 0.2,
          duration: 0.5,
          ease: "power3.out",
        });
      }}
      onPointerLeave={reset}
      onBlur={reset}
    >
      {children}
    </a>
  );
}

export function ImageCursor({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (
      !window.matchMedia(
        "(pointer: fine) and (prefers-reduced-motion: no-preference)",
      ).matches ||
      !ref.current
    )
      return;
    const cursor = ref.current;
    const x = gsap.quickTo(cursor, "x", { duration: 0.22, ease: "power3" });
    const y = gsap.quickTo(cursor, "y", { duration: 0.22, ease: "power3" });
    const move = (event: PointerEvent) => {
      const target =
        event.target instanceof Element &&
        event.target.closest("[data-cursor]");
      cursor.dataset.visible = String(Boolean(target));
      x(event.clientX);
      y(event.clientY);
    };
    const hide = () => {
      cursor.dataset.visible = "false";
    };
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", hide);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      gsap.killTweensOf(cursor);
    };
  }, []);
  return (
    <div ref={ref} className="image-cursor" aria-hidden="true">
      <span>
        {label}
        <br />↗
      </span>
    </div>
  );
}

export function EditorialImage({
  src,
  alt,
  className = "",
  parallax = false,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  parallax?: boolean;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setFailed(false);
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return failed ? (
    <div className={`image-fallback ${className}`} role="img" aria-label={alt}>
      <Botanical />
      <span>{alt}</span>
    </div>
  ) : (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      className={`editorial-img ${loaded ? "is-loaded" : ""} ${className}`}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      data-parallax={parallax || undefined}
    />
  );
}
