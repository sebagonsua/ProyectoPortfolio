import { useEffect, useRef } from "react";

const WORDS = ["Developer", "Tester", "IT Support"];
const TYPE_MS = 110;
const ERASE_MS = 55;
const HOLD_MS = 1900;
const PAUSE_MS = 420;

/* Efecto de tipeo del hero — sin dependencias, respeta reduced-motion,
   con alternativa estática para lectores de pantalla. */
export default function TypedRole() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = WORDS[0];
      return undefined;
    }

    let word = 0;
    let len = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      const current = WORDS[word];
      len += deleting ? -1 : 1;
      el.textContent = current.slice(0, len);

      let delay = deleting ? ERASE_MS : TYPE_MS;
      if (!deleting && len === current.length) {
        deleting = true;
        delay = HOLD_MS;
      } else if (deleting && len === 0) {
        deleting = false;
        word = (word + 1) % WORDS.length;
        delay = PAUSE_MS;
      }
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <span className="typed soy" aria-hidden="true" ref={ref}></span>
      <span className="sr-only">Developer, Tester e IT Support</span>
    </>
  );
}
