import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils.js";

const HANDLES = [
  "left-0 top-0",
  "left-1/2 top-0",
  "left-full top-0",
  "left-0 top-1/2",
  "left-full top-1/2",
  "left-0 top-full",
  "left-1/2 top-full",
  "left-full top-full",
];

/**
 * Wraps its child in a browser-DevTools "inspect element" box: blue outline,
 * square handles and a tooltip with the element's live size in pixels.
 * (The developer's version of the selection box in the reference design.)
 */
export default function InspectFrame({ label, children, className }) {
  const ref = useRef(null);
  const [size, setSize] = useState(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: Math.round(width), h: Math.round(height) });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={cn("relative", className)}>
      <div ref={ref}>{children}</div>
      <div aria-hidden="true" className="pointer-events-none absolute -inset-3 border border-volt/80">
        {HANDLES.map((pos) => (
          <span
            key={pos}
            className={cn("absolute size-2.5 -translate-x-1/2 -translate-y-1/2 border border-volt bg-paper", pos)}
          />
        ))}
        <span className="absolute -top-3 left-0 flex -translate-y-full items-center gap-2 whitespace-nowrap rounded-[3px] bg-volt px-2 py-1 font-mono text-[11px] leading-none text-white shadow-lg">
          <span className="font-bold">{label}</span>
          {size && (
            <span className="opacity-80">
              {size.w} × {size.h}
            </span>
          )}
        </span>
      </div>
    </div>
  );
}
