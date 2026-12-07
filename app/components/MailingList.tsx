"use client";

import { useState, type FormEvent } from "react";

/**
 * Red "Join our mailing list." card on a white background. Also appears on the Team and
 * Clients pages, so it is its own component.
 * It's a client component ("use client") because it holds form state with useState.
 */
export default function MailingList() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault(); // stop the browser from reloading the page

        // The design says "Brown email addresses only (@brown.edu)", so check for that.
        // TODO: confirm with the PM that this restriction is real before launch.
        if (!/^[^@\s]+@brown\.edu$/i.test(email.trim())) {
            setError("Please use your Brown email (@brown.edu).");
            return;
        }

        setError("");
        // TODO: send `email` to the real mailing-list service once the team picks one
        setSubmitted(true);
    }

    return (
        <section className="bg-white px-6 py-14 lg:px-24 lg:py-20">
            {/* TODO: check the exact red in Figma (Dev Mode). #a11d12 matches the header hover color. */}
            <div className="mx-auto flex w-4/5 max-w-[1260px] flex-col gap-8 rounded-3xl bg-[#a11d12] px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-12">
                <div className="max-w-md">
                    <p className="text-[11px] font-medium tracking-[0.2em] text-white/80 uppercase">
                        Get involved
                    </p>
                    <h2 className="mt-2 text-3xl font-semibold text-white lg:text-4xl">
                        Join our mailing list.
                    </h2>
                    <p className="mt-3 font-jakarta text-sm leading-6 text-white/90">
                        Sign up with your Brown email to hear about events, recruiting, and client showcases.
                    </p>
                </div>

                <div className="w-full lg:max-w-[520px]">
                    {submitted ? (
                        <p className="text-lg text-white" role="status">
                            Thanks for subscribing!
                        </p>
                    ) : (
                        <form onSubmit={handleSubmit} noValidate>
                            {/* The button sits inside the white pill, like the design */}
                            <div className="flex items-center rounded-full bg-white p-1.5 ring-2 ring-white">
                                <label htmlFor="mailing-email" className="sr-only">
                                    Brown email address
                                </label>
                                <input
                                    id="mailing-email"
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="yourname@brown.edu"
                                    aria-invalid={error !== ""}
                                    className="h-11 min-w-0 flex-1 bg-transparent px-4 text-base text-black placeholder:text-btcg-placeholder focus:outline-none"
                                />
                                <button
                                    type="submit"
                                    className="h-11 shrink-0 rounded-full bg-btcg-brown px-6 text-sm font-medium text-white transition-colors hover:bg-black"
                                >
                                    Subscribe
                                </button>
                            </div>
                            <p
                                className={`mt-2 px-2 text-xs ${error ? "font-medium text-white" : "text-white/80"}`}
                                role={error ? "alert" : undefined}
                            >
                                {error || "Brown email addresses only (@brown.edu)."}
                            </p>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}