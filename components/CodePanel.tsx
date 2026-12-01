"use client";

import { Fragment, ReactNode, useEffect, useRef, useState } from "react";
import { AlgorithmKey, Step } from "@/lib/types";
import { CodeLanguage, activeLines, getSnippet } from "@/lib/snippets";
import { cn } from "@/lib/utils";

const LANGUAGES: { key: CodeLanguage; label: string }[] = [
    { key: "python", label: "Python" },
    { key: "javascript", label: "JavaScript" },
];

const KEYWORDS: Record<CodeLanguage, RegExp> = {
    python: /^(def|return|for|in|if|else|while|not|and|is|None|break|lambda)$/,
    javascript: /^(function|return|for|of|if|else|while|const|let|new|break)$/,
};

// Monochrome on purpose: keywords in ink, comments recede, the rest is
// secondary text. Colour is saved for the line that's running.
function highlight(line: string, lang: CodeLanguage): ReactNode[] {
    const out: ReactNode[] = [];
    const comment = lang === "python" ? line.indexOf("#") : line.indexOf("//");
    const code = comment >= 0 ? line.slice(0, comment) : line;
    code.split(/(\b\w+\b)/).forEach((part, i) => {
        if (KEYWORDS[lang].test(part)) out.push(<span key={i} className="font-medium text-ink">{part}</span>);
        else if (/^\d+$/.test(part)) out.push(<span key={i} className="text-ink">{part}</span>);
        else out.push(<Fragment key={i}>{part}</Fragment>);
    });
    if (comment >= 0) out.push(<span key="c" className="text-ink-3">{line.slice(comment)}</span>);
    return out;
}

interface CodePanelProps {
    algorithm: AlgorithmKey;
    step: Step | undefined;
    copyLabel: string;
    copiedLabel: string;
    languageLabel: string;
}

export default function CodePanel({ algorithm, step, copyLabel, copiedLabel, languageLabel }: CodePanelProps) {
    const [lang, setLang] = useState<CodeLanguage>("python");
    const [copied, setCopied] = useState(false);
    const scroller = useRef<HTMLDivElement>(null);
    const snippet = getSnippet(algorithm, lang);
    const lit = activeLines(snippet, step);
    const firstLit = Math.min(...lit);

    // Keep the running line in view when the snippet scrolls sideways or
    // is taller than its box (it never scrolls the page itself).
    useEffect(() => {
        const box = scroller.current;
        const row = box?.querySelector<HTMLElement>(`[data-line="${firstLit}"]`);
        if (!box || !row) return;
        if (row.offsetTop < box.scrollTop || row.offsetTop + row.offsetHeight > box.scrollTop + box.clientHeight) {
            box.scrollTop = row.offsetTop - box.clientHeight / 2;
        }
    }, [firstLit]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(snippet.lines.join("\n"));
            setCopied(true);
            setTimeout(() => setCopied(false), 1600);
        } catch {}
    };

    return (
        <div className="rounded-m bg-sunken">
            <div className="flex items-center justify-between gap-4 px-4 pt-3">
                <div role="radiogroup" aria-label={languageLabel} className="flex gap-5">
                    {LANGUAGES.map((l) => (
                        <button
                            key={l.key}
                            type="button"
                            role="radio"
                            aria-checked={lang === l.key}
                            onClick={() => setLang(l.key)}
                            className={cn(
                                "relative h-9 text-label transition-colors duration-[140ms]",
                                lang === l.key ? "text-ink" : "text-ink-3 hover:text-ink"
                            )}
                        >
                            {l.label}
                            {lang === l.key && (
                                <span aria-hidden="true" className="absolute bottom-0.5 left-0 h-0.5 w-5 rounded-[1px] bg-paint-text" />
                            )}
                        </button>
                    ))}
                </div>
                <button
                    type="button"
                    onClick={copy}
                    aria-live="polite"
                    className="h-9 text-label text-ink-3 underline decoration-1 underline-offset-4 transition-colors duration-[140ms] hover:text-ink"
                >
                    {copied ? copiedLabel : copyLabel}
                </button>
            </div>

            <div ref={scroller} className="relative max-h-[440px] overflow-auto pt-2 pb-4 no-scrollbar">
                <pre className="font-mono text-[13px] leading-5 text-ink-2">
                    <code className="block min-w-max">
                        {snippet.lines.map((line, i) => {
                            const on = lit.has(i);
                            return (
                                <span
                                    key={`${lang}-${i}`}
                                    data-line={i}
                                    className={cn(
                                        "relative flex pr-4 transition-colors duration-[140ms]",
                                        on && "bg-highlight"
                                    )}
                                >
                                    {on && <span aria-hidden="true" className="absolute inset-y-0 left-0 w-0.5 bg-paint-text" />}
                                    <span className="w-10 shrink-0 select-none pr-4 text-right text-ink-4 tabular-nums">{i + 1}</span>
                                    <span className={on ? "text-ink" : undefined}>{highlight(line, lang)}</span>
                                </span>
                            );
                        })}
                    </code>
                </pre>
            </div>
        </div>
    );
}
