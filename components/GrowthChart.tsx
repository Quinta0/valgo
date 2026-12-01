"use client";

import { useRef } from "react";
import { COMPLEXITY_ORDER, complexityCurves, complexityLabel } from "@/lib/complexity";
import { ComplexityClass } from "@/lib/types";
import { useSize } from "@/lib/useSize";

interface GrowthChartProps {
    active: ComplexityClass;
    n: number;
    maxN: number;
}

const H = 260;
const PAD = { top: 12, right: 104, bottom: 32, left: 0 };
const SAMPLES = 60;

/**
 * All four curves share one honest vertical scale (the work n² does at
 * maxN), so the gap between them is the real gap. The active curve is
 * drawn in paint; the others recede to steel.
 */
export default function GrowthChart({ active, n, maxN }: GrowthChartProps) {
    const ref = useRef<HTMLDivElement>(null);
    const { width } = useSize(ref);

    const plotW = Math.max(width - PAD.left - PAD.right, 0);
    const plotH = H - PAD.top - PAD.bottom;
    const maxY = complexityCurves.n2(maxN);
    const x = (v: number) => PAD.left + (v / maxN) * plotW;
    const y = (v: number) => PAD.top + plotH * (1 - v / maxY);
    const baseline = PAD.top + plotH;

    const path = (k: ComplexityClass) =>
        Array.from({ length: SAMPLES + 1 }, (_, i) => {
            const v = Math.max((i / SAMPLES) * maxN, 1);
            return `${i ? "L" : "M"} ${x(v).toFixed(1)} ${y(complexityCurves[k](v)).toFixed(1)}`;
        }).join(" ");

    // Label each curve at its right end, nudged apart so they never collide.
    const labelY: Record<string, number> = {};
    let floor = Infinity;
    [...COMPLEXITY_ORDER].reverse().forEach((k) => {
        const yy = Math.min(y(complexityCurves[k](maxN)), floor - 18);
        labelY[k] = Math.min(yy, baseline - 2);
        floor = labelY[k];
    });

    const nx = x(n);
    const ny = y(complexityCurves[active](n));

    return (
        <div ref={ref} className="w-full">
            {width > 0 && (
                <svg width={width} height={H} role="img" aria-label="Growth of work as the array gets bigger">
                    <defs>
                        <linearGradient id="growth-fade" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0" stopColor="var(--paint-text)" stopOpacity={0.08} />
                            <stop offset="1" stopColor="var(--paint-text)" stopOpacity={0} />
                        </linearGradient>
                    </defs>

                    <path d={`${path(active)} L ${x(maxN)} ${baseline} L ${x(1)} ${baseline} Z`} fill="url(#growth-fade)" />

                    {COMPLEXITY_ORDER.filter((k) => k !== active).map((k) => (
                        <path key={k} d={path(k)} fill="none" stroke="var(--steel)" strokeWidth={1.5} />
                    ))}
                    <path d={path(active)} fill="none" stroke="var(--paint-text)" strokeWidth={1.5} />

                    {COMPLEXITY_ORDER.map((k) => (
                        <text
                            key={k}
                            x={x(maxN) + 12}
                            y={labelY[k]}
                            dominantBaseline="middle"
                            className="text-label"
                            fill={k === active ? "var(--paint-text)" : "var(--text-tertiary)"}
                            fontWeight={k === active ? 500 : 400}
                        >
                            {complexityLabel[k]}
                        </text>
                    ))}

                    <line x1={PAD.left} x2={x(maxN)} y1={baseline} y2={baseline} stroke="var(--steel)" />
                    {[0, maxN / 2, maxN].map((v) => (
                        <text
                            key={v}
                            x={x(v)}
                            y={baseline + 22}
                            textAnchor={v === 0 ? "start" : v === maxN ? "end" : "middle"}
                            className="text-label tabular-nums"
                            fill="var(--text-tertiary)"
                        >
                            {v === 0 ? "n = 0" : v}
                        </text>
                    ))}

                    {/* Where your array sits right now. */}
                    <line x1={nx} x2={nx} y1={ny} y2={baseline} stroke="var(--text)" style={{ transition: "all 220ms var(--ease-glide)" }} />
                    <circle cx={nx} cy={ny} r={3} fill="var(--paint-text)" stroke="var(--canvas)" strokeWidth={2} style={{ transition: "all 220ms var(--ease-glide)" }} />
                </svg>
            )}
        </div>
    );
}
