import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge the Kanso type scale, so `text-label` is read as a
// font size and isn't dropped in favour of a colour like `text-ink`.
const twMerge = extendTailwindMerge({
    extend: {
        classGroups: {
            "font-size": [
                { text: ["display-l", "display-m", "headline", "title-s", "body-l", "body-m", "body-s", "label", "badge"] },
            ],
        },
    },
});

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}
