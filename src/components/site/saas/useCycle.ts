import { useEffect, useState } from "react";

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/**
 * Steps through 0..length-1 on a timer while `active`. Under reduced motion it
 * holds still on `staticIndex`, so the demo shows a meaningful end state.
 */
export function useCycle(length: number, ms: number, active: boolean, staticIndex = length - 1) {
  const reduced = usePrefersReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced || !active || length < 2) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % length), ms);
    return () => window.clearInterval(id);
  }, [reduced, active, length, ms]);
  return reduced ? staticIndex : i;
}
