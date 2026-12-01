"use client";

import { RefObject, useEffect, useState } from "react";

/** Tracks an element's content box so SVG can be drawn in real pixels. */
export function useSize(ref: RefObject<HTMLElement | null>) {
    const [size, setSize] = useState({ width: 0, height: 0 });
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const ro = new ResizeObserver(([entry]) => {
            const { width, height } = entry.contentRect;
            setSize({ width, height });
        });
        ro.observe(el);
        return () => ro.disconnect();
    }, [ref]);
    return size;
}
