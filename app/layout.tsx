import { ReactNode } from "react";
import { Geist_Mono, Instrument_Serif, Jost } from "next/font/google";
import { cn } from "@/lib/utils";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const display = Instrument_Serif({
    subsets: ["latin"],
    weight: "400",
    display: "swap",
    variable: "--font-instrument-serif",
});

const sans = Jost({
    subsets: ["latin", "cyrillic"],
    weight: ["400", "500"],
    display: "swap",
    variable: "--font-jost",
});

const mono = Geist_Mono({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-geist-mono",
});

export const metadata = {
    title: "Valgo — Watch how sorting actually works",
    description: "An animated, narrated visualizer for nine classic sorting algorithms.",
};


export default function Layout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            {/* <html>'s class belongs to the theme (see lib/theme.ts). */}
            <body className={cn(display.variable, sans.variable, mono.variable)}>{children}</body>
        </html>
    );
}
