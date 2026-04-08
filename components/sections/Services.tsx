import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/data";

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Services"
          title="What I can do for you"
          description="From product UX to polished UI—here are the main ways I can help your business."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="card p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[rgba(245,124,0,0.12)] text-brand">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-extrabold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

