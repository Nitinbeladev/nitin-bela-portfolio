"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const INTERESTS = ["Join a training batch", "Corporate / team training", "Ads & SEO consulting", "Website project"];

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [interest, setInterest] = useState(INTERESTS[0]);
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    // Honeypot: real people never fill this hidden field.
    if (data.get("_honey")) return;
    data.set("_subject", `New enquiry from nitinbela.com: ${interest}`);
    data.set("_template", "table");
    data.set("_captcha", "false");

    setStatus("sending");
    try {
      // FormSubmit forwards each submission to the inbox in the URL.
      const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      const json = (await res.json().catch(() => null)) as { success?: string | boolean } | null;
      if (!res.ok || json?.success === false || json?.success === "false") throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="px-5 pb-16 pt-24 md:pt-32">
      <div className="mx-auto max-w-[1180px] overflow-hidden rounded-[40px] bg-blue p-7 text-white md:p-14">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div className="flex flex-col">
            <p className="eyebrow !text-white/60">Contact</p>
            <h2 className="section-title mt-5 text-5xl md:text-[76px]">
              Let&apos;s turn clicks into <span className="font-hand font-bold tracking-normal text-lime">customers.</span>
            </h2>
            <p className="mt-6 max-w-[440px] text-lg text-white/80">
              Want to join a batch, train your team or get help with your ads? Tell me a bit about it and
              I&apos;ll reply within 24 hours.
            </p>

            <div className="mt-auto flex flex-col gap-3 pt-10">
              <a href={`mailto:${site.email}`} className="group flex items-center gap-3 text-lg font-medium">
                <span className="grid size-10 place-items-center rounded-full bg-white/15">
                  <Mail className="size-4" />
                </span>
                {site.email}
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-lg font-medium"
              >
                <span className="grid size-10 place-items-center rounded-full bg-white/15">
                  <LinkedInIcon />
                </span>
                LinkedIn
                <ArrowUpRight className="size-4 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          <div className="rounded-[28px] bg-white p-6 text-ink md:p-8">
            {status === "sent" ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center text-center">
                <span className="grid size-14 place-items-center rounded-full bg-lime">
                  <Check className="size-6" strokeWidth={3} />
                </span>
                <h3 className="mt-5 font-display text-3xl font-bold tracking-tight">Message sent</h3>
                <p className="mt-2 text-ink-soft">Thanks! I&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-5">
                <fieldset>
                  <legend className="mb-3 text-sm font-semibold">I&apos;m interested in</legend>
                  <div className="flex flex-wrap gap-2">
                    {INTERESTS.map((it) => (
                      <button
                        key={it}
                        type="button"
                        aria-pressed={interest === it}
                        onClick={() => setInterest(it)}
                        className={cn(
                          "rounded-full border-2 px-3.5 py-1.5 text-sm font-semibold transition-colors",
                          interest === it ? "border-ink bg-ink text-white" : "border-line hover:border-ink",
                        )}
                      >
                        {it}
                      </button>
                    ))}
                  </div>
                  <input type="hidden" name="interest" value={interest} />
                </fieldset>

                <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                <Field label="Name" name="name" autoComplete="name" />
                <Field label="Email" name="email" type="email" autoComplete="email" />
                <Field label="Phone (optional)" name="phone" type="tel" autoComplete="tel" required={false} />
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold">Message</span>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    placeholder="What do you want to learn or grow?"
                    className="resize-y rounded-2xl border-2 border-line bg-paper px-4 py-3 outline-none transition-colors focus:border-ink"
                  />
                </label>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="pill pill-press h-12 justify-center bg-ink text-white disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
                {status === "error" && (
                  <p role="alert" className="text-sm text-pink">
                    Something went wrong. Please email me at {site.email}.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-semibold">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="h-12 rounded-2xl border-2 border-line bg-paper px-4 outline-none transition-colors focus:border-ink"
      />
    </label>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}
