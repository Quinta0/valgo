"use client";

import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from "react";
import { applyTheme, prefersDark } from "@/lib/theme";
import { Moon, Sun } from "lucide-react";
import { LanguageCode } from "@/lib/types";

const LANGUAGES: { code: LanguageCode; name: string }[] = [
    { code: "en", name: "English" },
    { code: "fr", name: "Français" },
    { code: "it", name: "Italiano" },
    { code: "de", name: "Deutsch" },
    { code: "es", name: "Español" },
    { code: "ja", name: "日本語" },
    { code: "no", name: "Norsk" },
    { code: "sv", name: "Svenska" },
    { code: "ua", name: "Українська" },
    { code: "ru", name: "Русский" },
];

// The theme lives on <html class="dark">, set before paint by the layout
// script; this just reads it (and re-reads when it changes).
function subscribeTheme(onChange: () => void) {
    const mo = new MutationObserver(onChange);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
}
const isDark = () => document.documentElement.classList.contains("dark");

function BrandMark() {
    return (
        <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
            <rect x="2" y="11" width="4" height="7" fill="var(--steel)" />
            <rect x="8" y="6" width="4" height="12" fill="var(--paint-text)" />
            <rect x="14" y="2" width="4" height="16" fill="var(--text)" />
        </svg>
    );
}

interface TopBarProps {
    brand: string;
    tagline: string;
    language: LanguageCode;
    onLanguage: (l: LanguageCode) => void;
    languageLabel: string;
    themeLabel: string;
}

export default function TopBar({ brand, tagline, language, onLanguage, languageLabel, themeLabel }: TopBarProps) {
    const dark = useSyncExternalStore(subscribeTheme, isDark, () => false);
    const [scrolled, setScrolled] = useState(false);

    // Restore the theme after hydration, before the browser paints.
    useLayoutEffect(() => applyTheme(prefersDark()), []);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 4);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const toggleTheme = () => {
        const next = !dark;
        applyTheme(next);
        try {
            localStorage.setItem("theme", next ? "dark" : "light");
        } catch {}
    };

    return (
        <header
            className={`sticky top-0 z-40 bg-canvas transition-[box-shadow] duration-[140ms] ${
                scrolled ? "shadow-[0_1px_0_var(--line-hair)]" : ""
            }`}
        >
            <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-10 md:h-16 lg:px-16">
                <div className="flex min-w-0 items-center gap-3">
                    <BrandMark />
                    <span className="text-title-s font-medium">{brand}</span>
                    <span className="hidden truncate text-body-s text-ink-3 md:inline">{tagline}</span>
                </div>
                <div className="flex items-center gap-1">
                    <label className="relative">
                        <span className="sr-only">{languageLabel}</span>
                        <select
                            value={language}
                            onChange={(e) => onLanguage(e.target.value as LanguageCode)}
                            className="h-11 cursor-pointer appearance-none rounded-full bg-transparent px-4 text-label text-ink-2 transition-colors duration-[140ms] hover:bg-sunken hover:text-ink"
                        >
                            {LANGUAGES.map((l) => (
                                <option key={l.code} value={l.code}>
                                    {l.name}
                                </option>
                            ))}
                        </select>
                    </label>
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={themeLabel}
                        title={themeLabel}
                        className="grid h-11 w-11 place-items-center rounded-full text-ink-2 transition-colors duration-[140ms] hover:bg-sunken hover:text-ink"
                    >
                        {dark ? <Sun size={18} strokeWidth={1.5} absoluteStrokeWidth /> : <Moon size={18} strokeWidth={1.5} absoluteStrokeWidth />}
                    </button>
                </div>
            </div>
        </header>
    );
}
