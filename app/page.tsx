"use client";

import { useEffect, useMemo, useState } from "react";
import { AlgorithmKey, LanguageCode } from "@/lib/types";
import { algorithmDescriptions } from "@/lib/descriptions";
import { COMPLEXITY_ORDER, complexityClass, complexityCurves, complexityFormula } from "@/lib/complexity";
import { narrate, t as translate, UIKey } from "@/lib/i18n";
import { SPEED_MS, usePlayer } from "@/lib/usePlayer";
import TopBar from "@/components/TopBar";
import AlgorithmTabs from "@/components/AlgorithmTabs";
import Bars, { Legend } from "@/components/Bars";
import Transport from "@/components/Transport";
import GrowthChart from "@/components/GrowthChart";
import CodePanel from "@/components/CodePanel";
import SiteFooter from "@/components/SiteFooter";

const LOCALE: Record<LanguageCode, string> = {
    en: "en", fr: "fr", it: "it", de: "de", es: "es", ja: "ja", no: "nb", sv: "sv", ua: "uk", ru: "ru",
};

const prettify = (s: string) => s.replace(/\^2/g, "²");

function isTyping(target: EventTarget | null) {
    return target instanceof HTMLElement && target.closest("input, select, textarea, button, a, [contenteditable]") !== null;
}

export default function Page() {
    const [algorithm, setAlgorithm] = useState<AlgorithmKey>("bubble");
    const [language, setLanguage] = useState<LanguageCode>("en");
    const player = usePlayer(algorithm);
    const { step, playing, togglePlay, stepBy } = player;

    const t = (key: UIKey) => translate(language, key);
    const fmt = useMemo(() => new Intl.NumberFormat(LOCALE[language]), [language]);
    const info = algorithmDescriptions[algorithm][language] ?? algorithmDescriptions[algorithm].en;
    const cclass = complexityClass[algorithm];
    const values = step?.array ?? [];
    const narration = step ? narrate(step, algorithm, info.title, language) : "";

    useEffect(() => {
        document.documentElement.lang = LOCALE[language];
    }, [language]);

    // Space plays and pauses; arrows step (Shift jumps ten).
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (isTyping(e.target) || e.metaKey || e.ctrlKey || e.altKey) return;
            if (e.key === " ") {
                e.preventDefault();
                togglePlay();
            } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                stepBy((e.key === "ArrowRight" ? 1 : -1) * (e.shiftKey ? 10 : 1));
            }
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [togglePlay, stepBy]);

    return (
        <div className="min-h-screen">
            <TopBar
                brand={t("brand")}
                tagline={t("tagline")}
                language={language}
                onLanguage={setLanguage}
                languageLabel={t("language")}
                themeLabel={t("toggleTheme")}
            />

            <main className="mx-auto max-w-[1200px] px-5 sm:px-10 lg:px-16">
                {/* Where am I: the algorithm, named large, after a long lead-in. */}
                <section className="pt-12 md:pt-24 lg:pt-32">
                    <AlgorithmTabs value={algorithm} onChange={setAlgorithm} label={t("pickAlgorithm")} />

                    <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-10 md:mt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
                        <div>
                            <h1 className="font-display text-display-m md:text-display-l">{info.title}</h1>
                            <p className="mt-4 max-w-[60ch] text-body-l text-ink-2">{info.description}</p>
                            <p className="mt-4 max-w-[60ch] font-mono text-[13px] leading-5 text-ink-3">
                                <span>{prettify(info.timeComplexity)}</span>
                                <span className="mx-2 text-ink-4">·</span>
                                <span className="whitespace-nowrap">{prettify(info.spaceComplexity)}</span>
                            </p>
                        </div>
                        {/* The same algorithm as code; the line that's running lights up. */}
                        <CodePanel
                            algorithm={algorithm}
                            step={step}
                            copyLabel={t("copy")}
                            copiedLabel={t("copied")}
                            languageLabel={t("codeLanguage")}
                        />
                    </div>

                    {/* The single character line. */}
                    <div className="mt-12 h-px bg-ink" />
                </section>

                {/* What matters: the array, and what's happening to it. */}
                <section className="mt-6">
                    <Bars values={values} step={step} durationMs={SPEED_MS[player.speed]} />

                    <div className="mt-2">
                        <Legend
                            withPivot={algorithm === "quick"}
                            labels={{
                                idle: t("unsorted"),
                                compare: t("comparing"),
                                move: t("moving"),
                                pivot: t("pivot"),
                                sorted: t("inPlace"),
                            }}
                        />
                    </div>

                    <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
                        <div>
                            <p className="badge">{t("narrationTitle")}</p>
                            <p
                                key={playing ? undefined : player.index}
                                aria-live={playing ? "off" : "polite"}
                                className={`mt-2 min-h-14 max-w-[60ch] text-body-l text-ink md:text-[20px] md:leading-7 ${
                                    playing ? "" : "animate-enter"
                                }`}
                            >
                                {narration}
                            </p>
                        </div>
                        <dl className="flex gap-10">
                            <div>
                                <dt className="badge">{t("comparisons")}</dt>
                                <dd className="mt-1 text-[24px] leading-8 font-medium tabular-nums">{fmt.format(step?.comparisons ?? 0)}</dd>
                            </div>
                            <div>
                                <dt className="badge">{t("writes")}</dt>
                                <dd className="mt-1 text-[24px] leading-8 font-medium tabular-nums">{fmt.format(step?.writes ?? 0)}</dd>
                            </div>
                        </dl>
                    </div>

                    {/* What next: the controls sit low, under everything they drive. */}
                    <div className="mt-10 border-t border-hair pt-6">
                        <Transport
                            playing={playing}
                            index={player.index}
                            last={player.last}
                            speed={player.speed}
                            size={player.size}
                            onTogglePlay={togglePlay}
                            onSeek={player.seek}
                            onStep={stepBy}
                            onSpeed={player.setSpeed}
                            onResize={player.resize}
                            onShuffle={player.shuffle}
                            t={t}
                        />
                        <p className="mt-4 hidden text-body-s text-ink-3 md:block">{t("keyboardHint")}</p>
                    </div>
                </section>

                {/* Why it matters: the same n, very different amounts of work. */}
                <section className="mt-24 grid gap-12 md:mt-32 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
                    <div>
                        <h2 className="font-display text-headline">{t("growthTitle")}</h2>
                        <p className="mt-3 max-w-[44ch] text-body-m text-ink-2">{t("growthCaption")}</p>

                        <p className="badge mt-10">
                            n = {player.size} {t("elements")}
                        </p>
                        <dl className="mt-3">
                            {COMPLEXITY_ORDER.map((k) => {
                                const isActive = k === cclass;
                                return (
                                    <div key={k} className="flex items-baseline justify-between border-b border-hair py-2.5 last:border-0">
                                        <dt className={`text-body-s ${isActive ? "text-ink" : "text-ink-3"}`}>
                                            {complexityFormula[k]}
                                        </dt>
                                        <dd className={`tabular-nums ${isActive ? "text-body-m font-medium text-ink" : "text-body-s text-ink-3"}`}>
                                            {k === "n+k" ? "" : "≈ "}
                                            {fmt.format(Math.round(complexityCurves[k](player.size)))}
                                        </dd>
                                    </div>
                                );
                            })}
                        </dl>
                    </div>
                    <GrowthChart active={cclass} n={player.size} maxN={100} />
                </section>
            </main>

            <SiteFooter
                rightsLabel={t("footerRights")}
                licenseLabel={t("license")}
                viewLicenseLabel={t("viewLicense")}
                closeLabel={t("close")}
            />
        </div>
    );
}
