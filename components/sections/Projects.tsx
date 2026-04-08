"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/lib/data";
import { FiArrowUpRight } from "react-icons/fi";
import Image from "next/image";
import { useMemo, useState } from "react";

export function Projects() {
  const tabs = useMemo(
    () =>
      [
        { key: "all", label: "All" },
        { key: "website", label: "Website" },
        { key: "app", label: "App" },
        { key: "graphic", label: "Graphic Design" },
        { key: "dashboard", label: "Dashboard" }
      ] as const,
    []
  );
  const [active, setActive] = useState<(typeof tabs)[number]["key"]>("all");

  const visible = useMemo(() => {
    if (active === "all") return projects;
    return projects.filter((p) => p.category === active);
  }, [active]);

  return (
    <section id="projects" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="My projects"
          title="A few selected works"
          description="A snapshot of recent UI/UX work—landing pages, app concepts, and design systems."
        />

        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {tabs.map((t) => {
            const selected = active === t.key;
            return (
              <button
                key={t.key}
                type="button"
                className={[
                  "rounded-full px-4 py-2 text-sm font-semibold transition",
                  selected ? "bg-brand text-white" : "border border-border bg-white/70 text-text hover:bg-white"
                ].join(" ")}
                onClick={() => setActive(t.key)}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {visible.map((p) => (
            <a
              key={p.title}
              className="card group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-[0_18px_38px_rgba(16,24,40,0.10)]"
              href={p.href}
              target="_blank"
              rel="noreferrer"
            >
              <div className="relative h-44 overflow-hidden bg-[rgba(2,6,23,0.04)]">
                <Image
                  src={p.imageUrl}
                  alt={p.title}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent" />
              </div>

              <div className="p-7">
                <div className="mb-3 inline-flex items-center rounded-full border border-border bg-white/70 px-3 py-1 text-xs font-semibold text-muted">
                  {p.category === "website"
                    ? "Website"
                    : p.category === "app"
                      ? "App"
                      : p.category === "graphic"
                        ? "Graphic Design"
                        : "Dashboard"}
                </div>
                <h3 className="text-lg font-extrabold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.description}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                  Open link <FiArrowUpRight className="h-5 w-5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

