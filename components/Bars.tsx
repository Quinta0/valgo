"use client";

import { CSSProperties, useRef } from "react";
import { ActionType, Step } from "@/lib/types";
import { useSize } from "@/lib/useSize";

type BarState = "idle" | "compare" | "move" | "pivot" | "sorted";

const MOVING: ActionType[] = ["swap", "shift", "merge-write", "overwrite"];

function stateOf(i: number, step: Step | undefined, sorted: Set<number>, pivot?: number): BarState {
    if (!step) return "idle";
    if (sorted.has(i)) return "sorted";
    if (pivot === i) return "pivot";
    if (step.indices.includes(i)) return MOVING.includes(step.action) ? "move" : "compare";
    return "idle";
}

function barStyle(state: BarState): CSSProperties {
    switch (state) {
        case "compare":
            return { backgroundColor: "var(--bar-compare)" };
        case "move":
            return { backgroundColor: "var(--bar-move)" };
        case "sorted":
            return { backgroundColor: "var(--bar-sorted)" };
        case "pivot":
            // Hollow until it lands: it fills in ink once it's placed.
            return { backgroundColor: "transparent", boxShadow: "inset 0 0 0 1.5px var(--text)" };
        default:
            return { backgroundColor: "var(--bar-idle)" };
    }
}

interface BarsProps {
    values: number[];
    step: Step | undefined;
    durationMs: number;
}

export default function Bars({ values, step, durationMs }: BarsProps) {
    const areaRef = useRef<HTMLDivElement>(null);
    const { width, height } = useSize(areaRef);

    const n = values.length;
    const max = Math.max(...values, 1);
    const sorted = new Set(step?.sorted ?? []);
    const pivot =
        step?.meta?.pivotAt ??
        (step && (step.action === "select-pivot" || step.action === "pivot-placed") ? step.indices[0] : undefined);
    const range = step?.range;

    const slot = n > 0 && width > 0 ? width / n : 0;
    const gap = slot >= 12 ? Math.min(8, slot * 0.2) : slot >= 5 ? 1 : 0;
    const barWidth = Math.max(slot - gap, 1);
    const showValues = slot >= 28;
    const ms = Math.max(60, Math.min(280, durationMs));
    const xOf = (i: number) => (i + 0.5) * slot;
    const topOf = (i: number) => height * (1 - values[i] / max);

    // An arc says "these two trade places" without needing a second colour.
    const [a, b] = step?.indices ?? [];
    const showArc =
        slot > 0 && (step?.action === "swap" || step?.action === "shift") && a !== undefined && b !== undefined && a !== b;
    let arc: string | null = null;
    const arcY = showArc ? Math.min(topOf(a), topOf(b)) - (showValues ? 32 : 10) : 0;
    if (showArc) {
        const y = arcY;
        const lift = Math.max(12, Math.min(showValues ? 30 : 52, Math.abs(xOf(b) - xOf(a)) * 0.45));
        arc = `M ${xOf(a)} ${y} Q ${(xOf(a) + xOf(b)) / 2} ${y - lift * 2} ${xOf(b)} ${y}`;
    }

    const focus = Array.from(new Set(step?.indices ?? [])).slice(0, 2);

    return (
        <figure className="select-none" aria-hidden="true">
            <div className="pt-20">
                <div ref={areaRef} className="relative h-[220px] sm:h-[300px] lg:h-[340px] flex items-end" style={{ gap }}>
                    {values.map((value, i) => {
                        const state = stateOf(i, step, sorted, pivot);
                        const outside = range && (i < range[0] || i > range[1]);
                        return (
                            <div
                                key={i}
                                className="relative flex-1 min-w-px"
                                style={{
                                    ...barStyle(state),
                                    height: `${(value / max) * 100}%`,
                                    opacity: outside ? 0.28 : 1,
                                    transition: `height ${ms}ms var(--ease-glide), background-color 140ms var(--ease-glide), opacity 220ms var(--ease-glide)`,
                                }}
                            >
                                {showValues && (
                                    <span
                                        className={`absolute -top-6 left-1/2 -translate-x-1/2 text-label tabular-nums ${
                                            state === "idle" ? "text-ink-3" : "text-ink"
                                        }`}
                                    >
                                        {value}
                                    </span>
                                )}
                            </div>
                        );
                    })}

                    {arc && (
                        <svg className="absolute inset-0 overflow-visible pointer-events-none" width={width} height={height}>
                            <path d={arc} fill="none" stroke="var(--text-tertiary)" strokeWidth={1.5} />
                            <circle cx={xOf(a)} cy={arcY} r={2.5} fill="var(--text-tertiary)" />
                            <circle cx={xOf(b)} cy={arcY} r={2.5} fill="var(--text-tertiary)" />
                        </svg>
                    )}
                </div>
            </div>

            {/* The one steel baseline. */}
            <div className="h-px bg-steel" />

            {/* Active lines: the signature light, sliding under whatever the algorithm is looking at. */}
            <div className="relative h-3">
                {focus.map((idx, k) => (
                    <div
                        key={k}
                        className="absolute top-2 h-0.5 rounded-[1px]"
                        style={{
                            width: Math.min(20, barWidth),
                            backgroundColor: "var(--bar-compare)",
                            transform: `translateX(${xOf(idx) - Math.min(20, barWidth) / 2}px)`,
                            transition: `transform ${ms}ms var(--ease-glide)`,
                        }}
                    />
                ))}
            </div>
        </figure>
    );
}

interface LegendProps {
    labels: Record<BarState, string>;
    withPivot: boolean;
}

export function Legend({ labels, withPivot }: LegendProps) {
    const order: BarState[] = withPivot
        ? ["idle", "compare", "move", "pivot", "sorted"]
        : ["idle", "compare", "move", "sorted"];
    return (
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-label text-ink-2">
            {order.map((s) => (
                <li key={s} className="flex items-center gap-2">
                    <span className="inline-block h-3 w-2 rounded-xs" style={barStyle(s)} />
                    {labels[s]}
                </li>
            ))}
        </ul>
    );
}
