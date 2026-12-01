import { AlgorithmKey, ComplexityClass } from "./types";

export const complexityClass: Record<AlgorithmKey, ComplexityClass> = {
    bubble: "n2",
    insertion: "n2",
    heap: "nlogn",
    quick: "nlogn",
    merge: "nlogn",
    radix: "n+k",
    counting: "n+k",
    bucket: "n+k",
    shell: "n2-adaptive",
};

const log2 = (n: number) => Math.log2(Math.max(n, 2));

export const complexityCurves: Record<ComplexityClass, (n: number) => number> = {
    n2: (n) => n * n,
    "n2-adaptive": (n) => n * log2(n) ** 2,
    nlogn: (n) => n * log2(n),
    "n+k": (n) => n,
};

// Ordered from most work to least, which is also the order the labels
// stack in on the chart.
export const COMPLEXITY_ORDER: ComplexityClass[] = ["n2", "n2-adaptive", "nlogn", "n+k"];

export const complexityLabel: Record<ComplexityClass, string> = {
    n2: "O(n²)",
    "n2-adaptive": "O(n log² n)",
    nlogn: "O(n log n)",
    "n+k": "O(n + k)",
};

// The formula as it reads next to a concrete value: "n² = 576".
export const complexityFormula: Record<ComplexityClass, string> = {
    n2: "n²",
    "n2-adaptive": "n log² n",
    nlogn: "n log n",
    "n+k": "n",
};
