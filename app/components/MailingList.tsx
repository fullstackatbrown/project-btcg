"use client";

import { useState, type FormEvent } from "react";

export default function MailingList() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (loading) return;

        if (!/^[^@\s]+@brown\.edu$/i.test(email.trim())) {
            setError("Please use your Brown email (@brown.edu).");
            return;
        }

        setError("");
        setLoading(true);

        try {
            const response = await fetch("/api/subscribe", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email: email.trim().toLowerCase(),
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                setError(data.error || "Something went wrong. Please try again.");
                return;
            }

            setSubmitted(true);
            setEmail("");
        } catch {
            setError("Unable to subscribe. Please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="bg-white px-6 py-14 lg:px-24 lg:py-20">
            <div className="mx-auto flex w-4/5 max-w-[1260px] flex-col gap-8 rounded-3xl bg-[#a11d12] px-6 py-10 lg:flex-row lg:items-center lg:justify-between lg:px-14 lg:py-12">
                <div className="max-w-md">
                    <p className="text-[11px] font-medium tracking-[0.2em] text-white/80 uppercase">
                        Get involved
                    </p>

                    <h2 className="mt-2 text-3xl font-semibold text-white lg:text-4xl">
                        Join our mailing list.
                    </h2>

                    <p className="mt-3 font-jakarta text-sm leading-6 text-white/90">
                        Sign up with your Brown email to hear about events,
                        recruiting, and client showcases.
                    </p>
                </div>

                <div className="w-full lg:max-w-[520px]">
                    {submitted ? (
                        <p className="text-lg text-white" role="status">
                            Thanks for subscribing!
                        </p>
                    ) : (
                        <form onSubmit={handleSubmit} noValidate>
                            <div className="flex items-center rounded-full bg-white p-1.5 ring-2 ring-white">
                                <label htmlFor="mailing-email" className="sr-only">
                                    Brown email address
                                </label>

                                <input
                                    id="mailing-email"
                                    type="email"
                                    required
                                    maxLength={254}
                                    autoComplete="email"
                                    disabled={loading}
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        setError("");
                                    }}
                                    placeholder="yourname@brown.edu"
                                    aria-invalid={error !== ""}
                                    aria-describedby="mailing-message"
                                    className="h-11 min-w-0 flex-1 bg-transparent px-4 text-base text-black placeholder:text-btcg-placeholder focus:outline-none"
                                />

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="h-11 shrink-0 rounded-full bg-btcg-brown px-6 text-sm font-medium text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {loading ? "Subscribing..." : "Subscribe"}
                                </button>
                            </div>

                            <p
                                id="mailing-message"
                                className={`mt-2 px-2 text-xs ${
                                    error
                                        ? "font-medium text-white"
                                        : "text-white/80"
                                }`}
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