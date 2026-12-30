"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export function BrandScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const mode = matchMedia(
      "(min-width: 861px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let generation = 0;
    let dispose: (() => void) | undefined;
    function clear() {
      generation++;
      dispose?.();
      dispose = undefined;
      canvas.style.opacity = "0";
    }
    async function start() {
      clear();
      const id = generation;
      if (!mode.matches || !window.WebGL2RenderingContext) return;
      if (!canvas.getContext("webgl2", { alpha: true, antialias: true })) return;
      try {
        const { mountEmblem } = await import("./emblem");
        if (id !== generation) return;
        dispose = mountEmblem(canvas);
        canvas.style.opacity = "1";
      } catch {
        clear();
      }
    }
    canvas.addEventListener("webglcontextlost", clear);
    mode.addEventListener("change", start);
    void start();
    return () => {
      mode.removeEventListener("change", start);
      canvas.removeEventListener("webglcontextlost", clear);
      clear();
    };
  }, []);
  return (
    <div aria-hidden="true" className="scene">
      <div className="assembly">
        <svg className="traces" viewBox="0 0 900 600" fill="none">
          <defs>
            <pattern id="grid" width="90" height="52" patternUnits="userSpaceOnUse">
              <path d="M0 0L90 52M0 52L90 0" stroke="currentColor" strokeOpacity=".18" />
            </pattern>
          </defs>
          <rect width="900" height="600" fill="url(#grid)" />
          <g stroke="currentColor" strokeWidth="1.25">
            <path d="M450 477L190 327H98L0 270M450 503L190 353H135M450 531L257 419H149L28 489M450 544L285 448H180L110 489" />
            <path d="M450 477L700 333H802L900 276M450 503L693 363H765M450 531L622 432H725L900 533M450 546L618 453H697L795 510" />
            <path
              d="M207 275L285 230V137M650 285L748 229V160M450 516L190 566M450 516L758 580"
              strokeDasharray="4 5"
            />
          </g>
          {[
            [135, 353],
            [180, 448],
            [765, 363],
            [725, 432],
            [285, 137],
            [748, 160],
            [207, 275],
            [795, 510],
          ].map(([cx, cy]) => (
            <circle
              key={cx}
              cx={cx}
              cy={cy}
              r="4"
              fill={cx === 765 || cx === 207 ? "#bc1237" : "#2563eb"}
            />
          ))}
        </svg>
        <Image
          src="/images/emblem.webp"
          width={1440}
          height={1152}
          alt=""
          unoptimized
          loading="eager"
          fetchPriority="high"
        />
        <canvas ref={ref} />
        <div className="satellites">
          {["Security", "Software", "Intelligence"].map((label, i) => (
            <span key={label}>
              <i />0{i + 1} / {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
