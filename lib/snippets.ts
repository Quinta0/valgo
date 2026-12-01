import { AlgorithmKey, Step } from "./types";

export type CodeLanguage = "python" | "javascript";

/*
 * Each snippet mirrors its recorder in algorithms.ts line for line, so the
 * line lit up while playing is the line that produced the step.
 *
 * A trailing "# @marker" (or "// @marker") ties a line to steps. A marker
 * is a step's action, optionally qualified by its label ("swap.extract").
 * Markers are stripped before display.
 */
const SOURCES: Record<AlgorithmKey, Record<CodeLanguage, string>> = {
    bubble: {
        python: `
def bubble_sort(a):  # @init
    n = len(a)
    for i in range(n):
        swapped = False
        for j in range(n - i - 1):
            if a[j] > a[j + 1]:  # @compare
                a[j], a[j + 1] = a[j + 1], a[j]  # @swap
                swapped = True
        # the largest value has bubbled to the end  # @mark-sorted
        if not swapped:
            break
    return a  # @done`,
        javascript: `
function bubbleSort(a) {  // @init
  const n = a.length;
  for (let i = 0; i < n; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      if (a[j] > a[j + 1]) {  // @compare
        [a[j], a[j + 1]] = [a[j + 1], a[j]];  // @swap
        swapped = true;
      }
    }
    // the largest value has bubbled to the end  // @mark-sorted
    if (!swapped) break;
  }
  return a;  // @done
}`,
    },

    insertion: {
        python: `
def insertion_sort(a):  # @init
    for i in range(1, len(a)):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:  # @compare
            a[j + 1] = a[j]  # @shift
            j -= 1
        a[j + 1] = key  # @overwrite
        # a[0..i] is now sorted  # @mark-sorted
    return a  # @done`,
        javascript: `
function insertionSort(a) {  // @init
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > key) {  // @compare
      a[j + 1] = a[j];  // @shift
      j--;
    }
    a[j + 1] = key;  // @overwrite
    // a[0..i] is now sorted  // @mark-sorted
  }
  return a;  // @done
}`,
    },

    shell: {
        python: `
def shell_sort(a):  # @init
    n = len(a)
    gap = n // 2
    while gap > 0:  # @gap-set
        for i in range(gap, n):
            temp = a[i]
            j = i
            while j >= gap and a[j - gap] > temp:  # @compare
                a[j] = a[j - gap]  # @shift
                j -= gap
            a[j] = temp  # @overwrite
        gap //= 2
    return a  # @done`,
        javascript: `
function shellSort(a) {  // @init
  const n = a.length;
  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {  // @gap-set
    for (let i = gap; i < n; i++) {
      const temp = a[i];
      let j = i;
      while (j >= gap && a[j - gap] > temp) {  // @compare
        a[j] = a[j - gap];  // @shift
        j -= gap;
      }
      a[j] = temp;  // @overwrite
    }
  }
  return a;  // @done
}`,
    },

    merge: {
        python: `
def merge_sort(a, lo=0, hi=None):  # @init
    if hi is None:
        hi = len(a) - 1
    if lo < hi:
        mid = (lo + hi) // 2
        merge_sort(a, lo, mid)
        merge_sort(a, mid + 1, hi)
        merge(a, lo, mid, hi)
    return a  # @done,mark-sorted

def merge(a, lo, mid, hi):  # @merge-range
    left, right = a[lo:mid + 1], a[mid + 1:hi + 1]
    i = j = 0
    k = lo
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            a[k] = left[i]; i += 1  # @merge-write.left
        else:
            a[k] = right[j]; j += 1  # @merge-write.right
        k += 1
    for x in left[i:] + right[j:]:
        a[k] = x; k += 1  # @merge-write.rest`,
        javascript: `
function mergeSort(a, lo = 0, hi = a.length - 1) {  // @init
  if (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    mergeSort(a, lo, mid);
    mergeSort(a, mid + 1, hi);
    merge(a, lo, mid, hi);
  }
  return a;  // @done,mark-sorted
}

function merge(a, lo, mid, hi) {  // @merge-range
  const left = a.slice(lo, mid + 1);
  const right = a.slice(mid + 1, hi + 1);
  let i = 0, j = 0, k = lo;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) a[k++] = left[i++];  // @merge-write.left
    else a[k++] = right[j++];  // @merge-write.right
  }
  while (i < left.length) a[k++] = left[i++];  // @merge-write.rest
  while (j < right.length) a[k++] = right[j++];  // @merge-write.rest
}`,
    },

    heap: {
        python: `
def heap_sort(a):  # @init
    n = len(a)
    for i in range(n // 2 - 1, -1, -1):
        heapify(a, n, i)
    for end in range(n - 1, 0, -1):
        a[0], a[end] = a[end], a[0]  # @swap.extract
        # the max now sits at the end  # @mark-sorted
        heapify(a, end, 0)
    return a  # @done

def heapify(a, size, root):
    largest = root
    left, right = 2 * root + 1, 2 * root + 2
    if left < size and a[left] > a[largest]:  # @compare
        largest = left
    if right < size and a[right] > a[largest]:  # @compare.right
        largest = right
    if largest != root:
        a[root], a[largest] = a[largest], a[root]  # @swap
        heapify(a, size, largest)`,
        javascript: `
function heapSort(a) {  // @init
  const n = a.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(a, n, i);
  for (let end = n - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]];  // @swap.extract
    // the max now sits at the end  // @mark-sorted
    heapify(a, end, 0);
  }
  return a;  // @done
}

function heapify(a, size, root) {
  let largest = root;
  const left = 2 * root + 1, right = 2 * root + 2;
  if (left < size && a[left] > a[largest]) largest = left;  // @compare
  if (right < size && a[right] > a[largest]) largest = right;  // @compare.right
  if (largest !== root) {
    [a[root], a[largest]] = [a[largest], a[root]];  // @swap
    heapify(a, size, largest);
  }
}`,
    },

    quick: {
        python: `
def quick_sort(a, lo=0, hi=None):  # @init
    if hi is None:
        hi = len(a) - 1
    if lo < hi:  # @partition-range,mark-sorted.single
        p = partition(a, lo, hi)
        quick_sort(a, lo, p - 1)
        quick_sort(a, p + 1, hi)
    return a  # @done

def partition(a, lo, hi):
    pivot = a[hi]  # @select-pivot
    i = lo - 1
    for j in range(lo, hi):
        if a[j] < pivot:  # @compare
            i += 1
            a[i], a[j] = a[j], a[i]  # @swap
    a[i + 1], a[hi] = a[hi], a[i + 1]  # @swap.pivot
    return i + 1  # @pivot-placed,mark-sorted`,
        javascript: `
function quickSort(a, lo = 0, hi = a.length - 1) {  // @init
  if (lo < hi) {  // @partition-range,mark-sorted.single
    const p = partition(a, lo, hi);
    quickSort(a, lo, p - 1);
    quickSort(a, p + 1, hi);
  }
  return a;  // @done
}

function partition(a, lo, hi) {
  const pivot = a[hi];  // @select-pivot
  let i = lo - 1;
  for (let j = lo; j < hi; j++) {
    if (a[j] < pivot) {  // @compare
      i++;
      [a[i], a[j]] = [a[j], a[i]];  // @swap
    }
  }
  [a[i + 1], a[hi]] = [a[hi], a[i + 1]];  // @swap.pivot
  return i + 1;  // @pivot-placed,mark-sorted
}`,
    },

    counting: {
        python: `
def counting_sort(a):  # @init
    lo, hi = min(a), max(a)
    count = [0] * (hi - lo + 1)
    for x in a:
        count[x - lo] += 1  # @count
    for v in range(1, len(count)):
        count[v] += count[v - 1]
    out = [0] * len(a)
    for x in reversed(a):
        count[x - lo] -= 1
        out[count[x - lo]] = x
    for i, x in enumerate(out):
        a[i] = x  # @mark-sorted
    return a  # @done`,
        javascript: `
function countingSort(a) {  // @init
  const lo = Math.min(...a), hi = Math.max(...a);
  const count = new Array(hi - lo + 1).fill(0);
  for (const x of a) count[x - lo]++;  // @count
  for (let v = 1; v < count.length; v++) count[v] += count[v - 1];
  const out = new Array(a.length);
  for (let i = a.length - 1; i >= 0; i--) {
    out[--count[a[i] - lo]] = a[i];
  }
  for (let i = 0; i < a.length; i++) a[i] = out[i];  // @mark-sorted
  return a;  // @done
}`,
    },

    radix: {
        python: `
def radix_sort(a):  # @init
    exp = 1
    while max(a) // exp > 0:  # @gap-set
        count = [0] * 10
        for x in a:
            count[x // exp % 10] += 1  # @count
        for d in range(1, 10):
            count[d] += count[d - 1]
        out = [0] * len(a)
        for x in reversed(a):
            d = x // exp % 10
            count[d] -= 1
            out[count[d]] = x
        for i, x in enumerate(out):
            a[i] = x  # @overwrite
        exp *= 10
    return a  # @done`,
        javascript: `
function radixSort(a) {  // @init
  const max = Math.max(...a);
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {  // @gap-set
    const count = new Array(10).fill(0);
    for (const x of a) count[Math.floor(x / exp) % 10]++;  // @count
    for (let d = 1; d < 10; d++) count[d] += count[d - 1];
    const out = new Array(a.length);
    for (let i = a.length - 1; i >= 0; i--) {
      out[--count[Math.floor(a[i] / exp) % 10]] = a[i];
    }
    for (let i = 0; i < a.length; i++) a[i] = out[i];  // @overwrite
  }
  return a;  // @done
}`,
    },

    bucket: {
        python: `
def bucket_sort(a, size=5):  # @init
    lo = min(a)
    buckets = [[] for _ in range((max(a) - lo) // size + 1)]
    for x in a:
        buckets[(x - lo) // size].append(x)  # @bucket-place
    for b in buckets:
        b.sort()  # @bucket-sorted
    i = 0
    for b in buckets:
        for x in b:
            a[i] = x; i += 1  # @mark-sorted
    return a  # @done`,
        javascript: `
function bucketSort(a, size = 5) {  // @init
  const lo = Math.min(...a), hi = Math.max(...a);
  const buckets = Array.from({ length: Math.floor((hi - lo) / size) + 1 }, () => []);
  for (const x of a) buckets[Math.floor((x - lo) / size)].push(x);  // @bucket-place
  for (const b of buckets) b.sort((x, y) => x - y);  // @bucket-sorted
  let i = 0;
  for (const b of buckets) {
    for (const x of b) a[i++] = x;  // @mark-sorted
  }
  return a;  // @done
}`,
    },
};

export interface Snippet {
    lines: string[];
    markers: string[][];
}

const MARKER = /\s*(?:#|\/\/) @([\w.,-]+)$/;

function parse(source: string): Snippet {
    const lines: string[] = [];
    const markers: string[][] = [];
    for (const raw of source.replace(/^\n/, "").split("\n")) {
        const m = raw.match(MARKER);
        lines.push(m ? raw.slice(0, m.index) : raw);
        markers.push(m ? m[1].split(",") : []);
    }
    return { lines, markers };
}

const PARSED = Object.fromEntries(
    Object.entries(SOURCES).map(([k, langs]) => [
        k,
        { python: parse(langs.python), javascript: parse(langs.javascript) },
    ])
) as Record<AlgorithmKey, Record<CodeLanguage, Snippet>>;

export function getSnippet(algo: AlgorithmKey, lang: CodeLanguage): Snippet {
    return PARSED[algo][lang];
}

/** The lines that produced this step: its labelled marker first, then the plain action. */
export function activeLines(snippet: Snippet, step: Step | undefined): Set<number> {
    const hits = new Set<number>();
    if (!step) return hits;
    const keys = step.label ? [`${step.action}.${step.label}`, step.action] : [step.action];
    for (const key of keys) {
        snippet.markers.forEach((m, i) => m.includes(key) && hits.add(i));
        if (hits.size) break;
    }
    return hits;
}
