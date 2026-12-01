"use client";

import { ChevronLeft, ChevronRight, Pause, Play, Shuffle } from "lucide-react";
import { SPEEDS, Speed } from "@/lib/usePlayer";
import { cn } from "@/lib/utils";

const ICON = { size: 18, strokeWidth: 1.5, absoluteStrokeWidth: true } as const;

interface TransportProps {
    playing: boolean;
    index: number;
    last: number;
    speed: Speed;
    size: number;
    onTogglePlay: () => void;
    onSeek: (i: number) => void;
    onStep: (delta: number) => void;
    onSpeed: (s: Speed) => void;
    onResize: (n: number) => void;
    onShuffle: () => void;
    t: (key: TransportKey) => string;
}

type TransportKey =
    | "play" | "pause" | "stepBack" | "stepForward" | "step" | "of" | "speed"
    | "speedSlow" | "speedNormal" | "speedFast" | "speedTurbo" | "arraySize" | "elements" | "shuffle";

const SPEED_KEY: Record<Speed, TransportKey> = {
    slow: "speedSlow",
    normal: "speedNormal",
    fast: "speedFast",
    turbo: "speedTurbo",
};

const iconButton =
    "grid place-items-center h-11 w-11 shrink-0 rounded-full text-ink-2 transition-colors duration-[140ms] hover:bg-sunken hover:text-ink active:scale-[0.98] disabled:text-ink-4 disabled:hover:bg-transparent";

export default function Transport(p: TransportProps) {
    const progress = p.last > 0 ? (p.index / p.last) * 100 : 0;
    const sizeFill = ((p.size - 5) / 95) * 100;

    return (
        <div className="space-y-6">
            {/* Playback: the one primary action, plus frame-by-frame stepping. */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <button
                    type="button"
                    onClick={p.onTogglePlay}
                    className="inline-flex h-11 min-w-[120px] items-center justify-center gap-2 rounded-full bg-ink px-6 text-label text-canvas transition-[background-color,scale] duration-[80ms] hover:bg-[color-mix(in_srgb,var(--text)_94%,var(--canvas))] active:scale-[0.98]"
                >
                    {p.playing ? <Pause {...ICON} size={16} /> : <Play {...ICON} size={16} />}
                    {p.playing ? p.t("pause") : p.t("play")}
                </button>
                <button type="button" className={iconButton} onClick={() => p.onStep(-1)} disabled={p.index <= 0} aria-label={p.t("stepBack")} title={p.t("stepBack")}>
                    <ChevronLeft {...ICON} />
                </button>
                <button type="button" className={iconButton} onClick={() => p.onStep(1)} disabled={p.index >= p.last} aria-label={p.t("stepForward")} title={p.t("stepForward")}>
                    <ChevronRight {...ICON} />
                </button>

                <label className="flex min-w-[200px] flex-1 items-center gap-4 basis-full sm:basis-auto">
                    <span className="sr-only">{p.t("step")}</span>
                    <input
                        type="range"
                        className="range"
                        min={0}
                        max={Math.max(p.last, 0)}
                        value={p.index}
                        onChange={(e) => p.onSeek(Number(e.target.value))}
                        style={{ ["--fill" as string]: `${progress}%` }}
                    />
                    <span className="shrink-0 text-label tabular-nums text-ink-3">
                        {p.t("step")} <span className="text-ink">{p.index}</span> {p.t("of")} {p.last}
                    </span>
                </label>
            </div>

            {/* Setup: quieter, secondary controls. */}
            <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
                <div className="flex items-center gap-3">
                    <span className="badge">{p.t("speed")}</span>
                    <div role="radiogroup" aria-label={p.t("speed")} className="flex rounded-full bg-sunken p-0.5 shadow-[0_0_0_1px_var(--line-hair)]">
                        {SPEEDS.map((s) => (
                            <button
                                key={s}
                                type="button"
                                role="radio"
                                aria-checked={p.speed === s}
                                onClick={() => p.onSpeed(s)}
                                className={cn(
                                    "h-9 rounded-full px-4 text-label transition-colors duration-[140ms]",
                                    p.speed === s
                                        ? "bg-surface text-ink shadow-[var(--elevation-1),0_0_0_1px_var(--line-hair)]"
                                        : "text-ink-3 hover:text-ink"
                                )}
                            >
                                {p.t(SPEED_KEY[s])}
                            </button>
                        ))}
                    </div>
                </div>

                <label className="flex min-w-[240px] flex-1 items-center gap-4">
                    <span className="badge shrink-0">{p.t("arraySize")}</span>
                    <input
                        type="range"
                        className="range"
                        min={5}
                        max={100}
                        value={p.size}
                        onChange={(e) => p.onResize(Number(e.target.value))}
                        style={{ ["--fill" as string]: `${sizeFill}%` }}
                    />
                    <span className="w-[92px] shrink-0 text-right text-label tabular-nums text-ink-2">
                        {p.size} {p.t("elements")}
                    </span>
                </label>

                <button
                    type="button"
                    onClick={p.onShuffle}
                    className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-label text-ink shadow-[inset_0_0_0_1px_var(--line-strong)] transition-colors duration-[140ms] hover:bg-sunken active:scale-[0.98]"
                >
                    <Shuffle {...ICON} size={16} />
                    {p.t("shuffle")}
                </button>
            </div>
        </div>
    );
}
