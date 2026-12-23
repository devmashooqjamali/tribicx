"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type Props = {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /** Largest tilt in degrees, reached at the card's edges */
  amplitude?: number;
  /** Scale while the pointer is over the card */
  scale?: number;
};

/*
  A card that tilts in 3D toward the pointer and grows slightly on hover.
  Children are laid out in a preserve-3d layer, so a child can float above the
  card with `transform: translateZ(...)`. Keep `overflow-hidden` and rounded
  corners on a child, not on this card, or the 3D depth is flattened.
  Touch screens and reduced-motion users get a still card.
*/
export default function TiltCard({ children, className = "", style, amplitude = 12, scale = 1.05 }: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const tween = useRef<{ rx: gsap.QuickToFunc; ry: gsap.QuickToFunc; s: (v: number) => void } | null>(null);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || calm) return;
    const opts = { duration: 0.7, ease: "power3.out" };
    // quickTo needs single properties, so scale is driven as scaleX and scaleY
    const sx = gsap.quickTo(el, "scaleX", opts);
    const sy = gsap.quickTo(el, "scaleY", opts);
    tween.current = {
      rx: gsap.quickTo(el, "rotationX", opts),
      ry: gsap.quickTo(el, "rotationY", opts),
      s: (v) => {
        sx(v);
        sy(v);
      },
    };
    return () => {
      tween.current = null;
      gsap.killTweensOf(el);
      gsap.set(el, { clearProps: "transform" });
    };
  }, []);

  const move = (e: React.PointerEvent) => {
    const t = tween.current;
    const outer = outerRef.current;
    if (!t || !outer) return;
    const rect = outer.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    t.rx(-y * amplitude);
    t.ry(x * amplitude);
  };

  const enter = () => tween.current?.s(scale);

  const leave = () => {
    const t = tween.current;
    if (!t) return;
    t.rx(0);
    t.ry(0);
    t.s(1);
  };

  return (
    <div
      ref={outerRef}
      className={className}
      style={{ perspective: 800, ...style }}
      onPointerMove={move}
      onPointerEnter={enter}
      onPointerLeave={leave}
    >
      <div ref={innerRef} className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </div>
  );
}
