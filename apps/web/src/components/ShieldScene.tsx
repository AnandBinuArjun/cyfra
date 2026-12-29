"use client";

import Image from "next/image";
import type { PointerEvent } from "react";

function orient(event: PointerEvent<HTMLDivElement>) {
  const scene = event.currentTarget;
  if (event.pointerType === "touch" || matchMedia("(prefers-reduced-motion: reduce)").matches)
    return;
  const bounds = scene.getBoundingClientRect();
  scene.style.setProperty(
    "--yaw",
    `${((event.clientX - bounds.left) / bounds.width - 0.5) * 14}deg`,
  );
  scene.style.setProperty(
    "--pitch",
    `${(0.5 - (event.clientY - bounds.top) / bounds.height) * 10}deg`,
  );
}

export function ShieldScene() {
  return (
    <div
      className="scene"
      aria-hidden="true"
      onPointerMove={orient}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty("--yaw");
        currentTarget.style.removeProperty("--pitch");
      }}
    >
      <div className="assembly">
        <svg className="traces" viewBox="0 0 900 600" fill="none">
          <defs>
            <pattern id="grid" width="90" height="52" patternUnits="userSpaceOnUse">
              <path d="M0 0L90 52M0 52L90 0" stroke="currentColor" strokeOpacity=".18" />
            </pattern>
            <clipPath id="shield" clipPathUnits="objectBoundingBox">
              <path d="M.495 .011 Q.61 .08 .78 .107 Q.82 .11 .81 .19 C.8 .42 .73 .54 .52 .69 Q.49 .71 .455 .68 C.25 .52 .21 .43 .198 .175 Q.195 .13 .23 .124 Q.36 .1 .495 .011 M.49 .665 L.8 .73 L.81 .87 L.5 .96 L.17 .87 L.17 .73 Z" />
            </clipPath>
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
          src="/images/guard.webp"
          alt=""
          fetchPriority="high"
          width="1254"
          height="1254"
          loading="eager"
        />
        {["west", "east", "near"].map((position) => (
          <div key={position} className={`node ${position}`}>
            {[0, 1, 2, 3, 4, 5].map((face) => (
              <i key={face} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
