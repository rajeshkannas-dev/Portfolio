import { SectionHeading } from "@/components/SectionHeading";

const skills = [
  { label: "UI Design", value: 92 },
  { label: "UX Research", value: 80 },
  { label: "Prototyping", value: 88 },
  { label: "Visual Design", value: 86 }
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="About me"
          title="Designing experiences that feel effortless"
          description="I focus on clarity, strong visual hierarchy, and interaction details that make products feel premium."
        />

        <div className="grid gap-8 md:grid-cols-2">
          <div className="card p-7">
            <h3 className="text-xl font-extrabold tracking-tight">A little bit about me</h3>
            <p className="mt-3 text-muted">
              I’m Rajeshkanna, a UI/UX Designer who enjoys crafting modern interfaces and meaningful user journeys.
              I work from early discovery to final UI—wireframes, flows, design systems, and prototypes.
            </p>
            <p className="mt-3 text-muted">
              My goal is always the same: make things simple to understand, easy to use, and visually delightful.
            </p>
          </div>

          <div className="card p-7">
            <h3 className="text-xl font-extrabold tracking-tight">Core skills</h3>
            <div className="mt-6 space-y-5">
              {skills.map((s) => (
                <div key={s.label}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold">{s.label}</span>
                    <span className="text-muted">{s.value}%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-[rgba(2,6,23,0.06)]">
                    <div
                      className="h-2 rounded-full bg-gradient-to-r from-brand to-brand2"
                      style={{ width: `${s.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

