// The theme is a class on <html>. It's set twice: by an inline script
// before first paint, and again right after hydration, because React
// resets <html>'s attributes when it takes over the document.

export function prefersDark(): boolean {
    try {
        const saved = localStorage.getItem("theme");
        if (saved) return saved === "dark";
    } catch {}
    return matchMedia("(prefers-color-scheme: dark)").matches;
}

export function applyTheme(dark: boolean) {
    document.documentElement.classList.toggle("dark", dark);
}

// Same logic as prefersDark(), as a string for the inline <head> script.
export const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)}catch(e){}`;
