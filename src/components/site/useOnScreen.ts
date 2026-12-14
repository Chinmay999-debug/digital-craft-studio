import { useEffect, useRef, useState } from "react";

/**
 * True while the element is in the viewport and the tab is visible. Looping
 * demos use it to stop their timers (and the re-renders they cause) when
 * nobody can see them. Starts true so server render and first paint are
 * unchanged; it only flips once the observer has measured.
 */
export function useOnScreen<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [intersecting, setIntersecting] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      const last = entries[entries.length - 1];
      if (last) setIntersecting(last.isIntersecting);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onChange = () => setTabVisible(!document.hidden);
    onChange();
    document.addEventListener("visibilitychange", onChange);
    return () => document.removeEventListener("visibilitychange", onChange);
  }, []);

  return { ref, active: intersecting && tabVisible };
}
