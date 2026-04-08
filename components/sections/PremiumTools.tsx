import { SectionHeading } from "@/components/SectionHeading";
import { tools } from "@/lib/data";

export function PremiumTools() {
  return (
    <section id="tools" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Premium tools"
          title="Tools I use to craft premium UI"
          description="A focused toolkit to design, prototype, animate, and ship polished experiences."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <div key={t.title} className="card p-7">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(245,124,0,0.12)] text-brand">
                  <t.icon className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-lg font-extrabold">{t.title}</div>
                  <div className="mt-1 text-sm text-muted">{t.description}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

