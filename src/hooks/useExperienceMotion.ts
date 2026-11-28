import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useExperienceMotion(
  root: RefObject<HTMLDivElement | null>,
  language: string,
) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .from(".hero-image", { scale: 1.12, duration: 2.2 })
          .from(
            ".hero-title .line-inner",
            { yPercent: 110, rotate: 3, duration: 1.25, stagger: 0.14 },
            0.1,
          )
          .from(
            ".hero-detail",
            { opacity: 0, y: 18, duration: 0.9, stagger: 0.12 },
            0.55,
          );
        gsap.to(".scroll-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: true },
        });
        gsap.to(".hero-image-wrap", {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: ".cinematic-hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 36,

            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
            clearProps: "transform,opacity",
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          gsap.fromTo(
            el,
            { yPercent: -7 },
            {
              yPercent: 7,
              ease: "none",
              scrollTrigger: {
                trigger: el.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            },
          );
        });
        gsap.fromTo(
          ".manifesto-word",
          { color: "#777d6b" },
          {
            color: "#292d23",
            stagger: 0.15,
            ease: "none",
            scrollTrigger: {
              trigger: ".manifesto-copy",
              start: "top 85%",
              end: "bottom 48%",
              scrub: 0.6,
            },
          },
        );
        gsap.to(".botanical-drawing", {
          rotate: 16,
          ease: "none",
          scrollTrigger: {
            trigger: ".philosophy",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
        gsap.from(".kitchen-rule", {
          scaleX: 0,
          transformOrigin: "left",
          ease: "none",
          scrollTrigger: {
            trigger: ".kitchen-cinema",
            start: "top 60%",
            end: "bottom 70%",
            scrub: true,
          },
        });
      }, root);
      return () => ctx.revert();
    });
    let refreshFrame = 0;
    let disposed = false;
    const refresh = () => {
      if (!disposed) ScrollTrigger.refresh();
    };
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(refresh);
    });
    if (root.current) observer.observe(root.current);
    document.fonts.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      disposed = true;
      cancelAnimationFrame(refreshFrame);
      observer.disconnect();
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, [root, language]);
}
