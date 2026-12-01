"use client";

import { useRef } from "react";

interface SiteFooterProps {
    rightsLabel: string;
    licenseLabel: string;
    viewLicenseLabel: string;
    closeLabel: string;
}

const link = "text-ink-3 transition-colors duration-[140ms] hover:text-ink";

export default function SiteFooter({ rightsLabel, licenseLabel, viewLicenseLabel, closeLabel }: SiteFooterProps) {
    const dialog = useRef<HTMLDialogElement>(null);

    return (
        <footer className="mt-24 border-t border-hair md:mt-32">
            <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-8 text-body-s sm:px-10 lg:px-16">
                <p className="text-ink-3">&copy; 2024 Quintavalle Pietro. {rightsLabel}</p>
                <nav className="flex items-center gap-6">
                    <button type="button" className={link} onClick={() => dialog.current?.showModal()}>
                        {viewLicenseLabel}
                    </button>
                    <a className={link} href="https://github.com/Quinta0/valgo" target="_blank" rel="noopener noreferrer">
                        GitHub
                    </a>
                    <a className={link} href="https://www.linkedin.com/in/pietro-quintavalle-996b96267/" target="_blank" rel="noopener noreferrer">
                        LinkedIn
                    </a>
                    <a className={link} href="mailto:0pietroquintavalle0@gmail.com">
                        Email
                    </a>
                </nav>
            </div>

            <dialog
                ref={dialog}
                onClick={(e) => e.target === dialog.current && dialog.current.close()}
                className="m-auto w-[calc(100%-40px)] max-w-[560px] rounded-l bg-surface p-0 text-ink shadow-[var(--elevation-3)] open:animate-enter"
            >
                <div className="space-y-4 p-8 text-body-s text-ink-2">
                    <h2 className="font-display text-headline text-ink">{licenseLabel}</h2>
                    <p className="text-ink">Copyright (c) 2024 Quintavalle Pietro</p>
                    <p>
                        Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
                        associated documentation files (the &quot;Software&quot;), to deal in the Software without restriction,
                        including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense,
                        and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so,
                        subject to the following conditions:
                    </p>
                    <p>
                        The above copyright notice and this permission notice shall be included in all copies or substantial
                        portions of the Software.
                    </p>
                    <p>
                        THE SOFTWARE IS PROVIDED &quot;AS IS&quot;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT
                        NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
                        NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
                        WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE
                        SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
                    </p>
                    <div className="flex justify-end pt-4">
                        <button
                            type="button"
                            onClick={() => dialog.current?.close()}
                            className="h-11 rounded-full bg-ink px-6 text-label text-canvas active:scale-[0.98]"
                        >
                            {closeLabel}
                        </button>
                    </div>
                </div>
            </dialog>
        </footer>
    );
}
