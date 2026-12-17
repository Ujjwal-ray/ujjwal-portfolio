import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Types each word, waits, deletes it, then moves to the next one.
 * With reduced motion on, words simply swap every few seconds.
 * Pass a `words` array that doesn't change between renders.
 */
export function useTypewriter(words, { typeMs = 75, deleteMs = 38, holdMs = 1700 } = {}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return undefined;
    const word = words[index % words.length];

    if (reduce) {
      setText(word);
      const t = setTimeout(() => setIndex((i) => i + 1), 2800);
      return () => clearTimeout(t);
    }

    let delay = deleting ? deleteMs : typeMs;
    if (!deleting && text === word) delay = holdMs;
    if (deleting && text === "") delay = 350;

    const t = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words, reduce, typeMs, deleteMs, holdMs]);

  return text;
}
