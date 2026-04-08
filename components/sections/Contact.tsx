"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { useMemo, useState } from "react";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const contactItems = useMemo(
    () => [
      { label: "Email", value: "srkanna555@gmail.com", icon: HiOutlineMail },
      { label: "Phone", value: "+919080389853", icon: HiOutlinePhone },
      { label: "Location", value: "Chennai", icon: HiOutlineLocationMarker }
    ],
    []
  );

  return (
    <section id="contact" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Let’s design together"
          title="Tell me about your next project"
          description="Send a message and I’ll get back to you. (This form is UI-only for now.)"
        />

        <div className="grid gap-8 md:grid-cols-2">
          <div className="card p-7">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setStatus("sent");
              }}
            >
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <label className="text-sm font-semibold">Name</label>
                  <input
                    required
                    className="h-11 w-full rounded-xl border border-border bg-white/70 px-4 outline-none focus:border-brand"
                    placeholder="Your name"
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-semibold">Email</label>
                  <input
                    required
                    type="email"
                    className="h-11 w-full rounded-xl border border-border bg-white/70 px-4 outline-none focus:border-brand"
                    placeholder="you@email.com"
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-semibold">Message</label>
                  <textarea
                    required
                    rows={5}
                    className="w-full rounded-xl border border-border bg-white/70 px-4 py-3 outline-none focus:border-brand"
                    placeholder="Tell me what you want to build..."
                  />
                </div>

                <button type="submit" className="btn-primary">
                  {status === "sent" ? "Message sent (demo)" : "Send message"}
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-6">
            <div className="card p-7">
              <h3 className="text-lg font-extrabold">Contact details</h3>
              <div className="mt-5 space-y-4">
                {contactItems.map((c) => (
                  <div key={c.label} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl bg-[rgba(245,124,0,0.12)] text-brand">
                      <c.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{c.label}</div>
                      <div className="text-sm text-muted">{c.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-7">
              <h3 className="text-lg font-extrabold">Social</h3>
              <div className="mt-4 flex flex-wrap gap-3">
                <a className="btn-secondary" href="#" aria-label="Behance">
                  Behance
                </a>
                <a className="btn-secondary" href="#" aria-label="Dribbble">
                  Dribbble
                </a>
                <a className="btn-secondary" href="#" aria-label="LinkedIn">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

