"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AlgorithmKey, Step } from "./types";
import { runAlgorithm } from "./algorithms";

export type Speed = "slow" | "normal" | "fast" | "turbo";
export const SPEEDS: Speed[] = ["slow", "normal", "fast", "turbo"];
export const SPEED_MS: Record<Speed, number> = { slow: 260, normal: 120, fast: 55, turbo: 18 };

function randomArray(size: number): number[] {
    return Array.from({ length: size }, () => Math.floor(Math.random() * 100) + 1);
}

// The first array is shuffled from a fixed seed, so the server-rendered page
// and the browser agree on it. Every shuffle after that is truly random.
function seededArray(size: number, seed = 7): number[] {
    let s = seed;
    return Array.from({ length: size }, () => {
        s = (s * 1103515245 + 12345) % 2147483648;
        return ((s >>> 16) % 100) + 1; // high bits: the low ones repeat
    });
}

/**
 * Every algorithm is recorded once, up front, as a list of steps.
 * This hook just plays that list back like a video: play, pause, step,
 * scrub. Nothing is re-computed while playing.
 */
export function usePlayer(algorithm: AlgorithmKey, initialSize = 24) {
    const [size, setSize] = useState(initialSize);
    const [input, setInput] = useState<number[]>(() => seededArray(initialSize));
    const [index, setIndex] = useState(0);
    const [wantsPlay, setWantsPlay] = useState(false);
    const [speed, setSpeed] = useState<Speed>("normal");

    const steps: Step[] = useMemo(() => runAlgorithm(algorithm, input), [algorithm, input]);
    const last = steps.length - 1;
    const playing = wantsPlay && index < last;

    // A new story (other algorithm or other data) starts from the top.
    const [shown, setShown] = useState(steps);
    if (shown !== steps) {
        setShown(steps);
        setIndex(0);
        setWantsPlay(false);
    }

    useEffect(() => {
        if (!playing) return;
        const id = setTimeout(() => setIndex((i) => Math.min(i + 1, last)), SPEED_MS[speed]);
        return () => clearTimeout(id);
    }, [playing, index, last, speed]);

    const togglePlay = useCallback(() => {
        if (!playing && index >= last) setIndex(0);
        setWantsPlay(!playing);
    }, [playing, index, last]);

    const seek = useCallback(
        (i: number) => {
            setWantsPlay(false);
            setIndex(Math.max(0, Math.min(i, last)));
        },
        [last]
    );

    const stepBy = useCallback(
        (delta: number) => {
            setWantsPlay(false);
            setIndex((i) => Math.max(0, Math.min(i + delta, last)));
        },
        [last]
    );

    const shuffle = useCallback(() => setInput(randomArray(size)), [size]);

    const resize = useCallback((n: number) => {
        setSize(n);
        setInput(randomArray(n));
    }, []);

    return {
        step: steps[index] as Step | undefined,
        index,
        last,
        playing,
        speed,
        size,
        setSpeed,
        togglePlay,
        seek,
        stepBy,
        shuffle,
        resize,
    };
}
