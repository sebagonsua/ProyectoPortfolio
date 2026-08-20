import { useEffect } from "react";

/* Microinteracciones compartidas: reveal on scroll con stagger, sombra del
   header al scrollear y luz que sigue el puntero (via transform, solo GPU). */
export function usePageEffects(pathname) {
  /* sombra del header y freno de las esferas mientras se scrollea (listener único) */
  useEffect(() => {
    const header = document.querySelector(".header");
    const root = document.documentElement;
    let ticking = false;
    let idle;

    const onScroll = () => {
      if (!root.classList.contains("is-scrolling")) {
        root.classList.add("is-scrolling");
      }
      clearTimeout(idle);
      idle = setTimeout(() => root.classList.remove("is-scrolling"), 180);

      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        header?.classList.toggle("is-scrolled", window.scrollY > 8);
        ticking = false;
      });
    };

    /* pestaña en segundo plano: nada se anima */
    const onVisibility = () => {
      root.classList.toggle("is-hidden", document.hidden);
    };

    onScroll();
    onVisibility();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      root.classList.remove("is-scrolling", "is-hidden");
    };
  }, []);

  /* reveals + glow: se re-ejecuta en cada cambio de página */
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* stagger: índice --ri por grupo */
    document.querySelectorAll("[data-stagger]").forEach((group) => {
      let i = 0;
      for (const child of group.children) {
        if (child.classList.contains("reveal")) {
          child.style.setProperty("--ri", String(Math.min(i, 10)));
          i += 1;
        }
      }
    });

    const revealEls = document.querySelectorAll(".reveal");
    const timeouts = [];
    let io;

    const finish = (el, delayMs) => {
      /* al terminar la entrada, quita las clases para que los hovers
         recuperen sus propias transiciones (sin delay heredado) */
      timeouts.push(
        setTimeout(() => {
          el.classList.remove("reveal", "is-visible");
          el.style.removeProperty("--ri");
        }, delayMs)
      );
    };

    if ("IntersectionObserver" in window && !reduceMotion) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const ri = parseFloat(getComputedStyle(el).getPropertyValue("--ri")) || 0;
            el.classList.add("is-visible");
            finish(el, ri * 70 + 750);
            io.unobserve(el);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    /* luz que sigue el puntero: mueve el círculo del ::after con transform
       (coordenadas en px relativas a la tarjeta; cero repintado) */
    const ctrl = new AbortController();
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion) {
      document.querySelectorAll(".glass-card, .proyecto-card").forEach((card) => {
        let frame = null;
        card.addEventListener(
          "pointermove",
          (event) => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
              const r = card.getBoundingClientRect();
              card.style.setProperty("--mx", (event.clientX - r.left).toFixed(0) + "px");
              card.style.setProperty("--my", (event.clientY - r.top).toFixed(0) + "px");
              frame = null;
            });
          },
          { signal: ctrl.signal }
        );
      });
    }

    /* tilt 3D: [data-tilt] expone --tx/--ty en grados y sus hijos deciden
       cómo usarlos (rotación, parallax del halo, dirección de la sombra) */
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion) {
      const MAX = 7; /* grados: suficiente para leer volumen, no para marear */
      document.querySelectorAll("[data-tilt]").forEach((el) => {
        let frame = null;
        el.addEventListener(
          "pointermove",
          (event) => {
            if (frame) return;
            frame = requestAnimationFrame(() => {
              const r = el.getBoundingClientRect();
              const px = (event.clientX - r.left) / r.width - 0.5;
              const py = (event.clientY - r.top) / r.height - 0.5;
              el.style.setProperty("--tx", (px * MAX * 2).toFixed(2) + "deg");
              el.style.setProperty("--ty", (-py * MAX).toFixed(2) + "deg");
              el.style.setProperty("--nx", (px * 2).toFixed(3));
              el.style.setProperty("--ny", (py * 2).toFixed(3));
              frame = null;
            });
          },
          { signal: ctrl.signal }
        );
        el.addEventListener(
          "pointerleave",
          () => {
            el.style.setProperty("--tx", "0deg");
            el.style.setProperty("--ty", "0deg");
            el.style.setProperty("--nx", "0");
            el.style.setProperty("--ny", "0");
          },
          { signal: ctrl.signal }
        );
      });
    }

    return () => {
      io?.disconnect();
      timeouts.forEach(clearTimeout);
      ctrl.abort();
    };
  }, [pathname]);
}
