import { useEffect, useState } from "react";

/* Cycles through a list of greetings with a 3D flip. Returns the current
   word and a `flipping` flag the component uses to apply the flip class.
   Respects prefers-reduced-motion (swaps text without animating). */
export function useGreeting(words, interval = 2600, flipMs = 400) {
  const [index, setIndex] = useState(0);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (!words || words.length < 2) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let flipTimer;

    const id = setInterval(() => {
      if (reduceMotion) {
        setIndex((i) => (i + 1) % words.length);
        return;
      }
      setFlipping(true);
      flipTimer = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setFlipping(false);
      }, flipMs);
    }, interval);

    return () => {
      clearInterval(id);
      clearTimeout(flipTimer);
    };
  }, [words, interval, flipMs]);

  return { word: words[index], flipping };
}
