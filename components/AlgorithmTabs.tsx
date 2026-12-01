"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AlgorithmKey } from "@/lib/types";

// Ordered from the slowest family to the fastest, so reading left to
// right is also a sensible order to learn them in.
export const ALGORITHMS: { key: AlgorithmKey; label: string }[] = [
    { key: "bubble", label: "Bubble" },
    { key: "insertion", label: "Insertion" },
    { key: "shell", label: "Shell" },
    { key: "merge", label: "Merge" },
    { key: "heap", label: "Heap" },
    { key: "quick", label: "Quick" },
    { key: "counting", label: "Counting" },
    { key: "radix", label: "Radix" },
    { key: "bucket", label: "Bucket" },
];

interface AlgorithmTabsProps {
    value: AlgorithmKey;
    onChange: (key: AlgorithmKey) => void;
    label: string;
}

export default function AlgorithmTabs({ value, onChange, label }: AlgorithmTabsProps) {
    const listRef = useRef<HTMLDivElement>(null);
    const buttons = useRef<Partial<Record<AlgorithmKey, HTMLButtonElement | null>>>({});
    const [lineX, setLineX] = useState<number | null>(null);
    const mounted = useRef(false);

    // Measure where the active line should sit; re-measure when fonts load
    // or the list reflows.
    useLayoutEffect(() => {
        const measure = () => {
            const el = buttons.current[value];
            if (el) setLineX(el.offsetLeft);
        };
        measure();
        const ro = new ResizeObserver(measure);
        if (listRef.current) ro.observe(listRef.current);
        return () => ro.disconnect();
    }, [value]);

    useEffect(() => {
        if (!mounted.current) {
            mounted.current = true;
            return;
        }
        buttons.current[value]?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
    }, [value]);

    return (
        <nav aria-label={label} className="-mx-5 px-5 overflow-x-auto no-scrollbar">
            <div ref={listRef} className="relative flex w-max gap-7 md:gap-8">
                {ALGORITHMS.map((a) => {
                    const active = a.key === value;
                    return (
                        <button
                            key={a.key}
                            ref={(el) => {
                                buttons.current[a.key] = el;
                            }}
                            type="button"
                            aria-pressed={active}
                            onClick={() => onChange(a.key)}
                            className={`h-11 text-label transition-colors duration-[140ms] ${
                                active ? "text-ink" : "text-ink-3 hover:text-ink"
                            }`}
                        >
                            {a.label}
                        </button>
                    );
                })}
                {lineX !== null && (
                    <span
                        aria-hidden="true"
                        className="absolute bottom-1.5 left-0 h-0.5 w-5 rounded-[1px] bg-paint-text transition-transform duration-[220ms] ease-glide"
                        style={{ transform: `translateX(${lineX}px)` }}
                    />
                )}
            </div>
        </nav>
    );
}
