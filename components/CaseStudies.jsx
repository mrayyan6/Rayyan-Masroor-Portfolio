import { projects } from "@/data/projects";
import { caseStudies } from "@/data/caseStudies";
import SectionHeading from "./SectionHeading";

// Plain, server-rendered text with real headings so search engines and AI
// tools can read each project as a short factual write-up.
const PARTS = [
  ["Problem", "problem"],
  ["Architecture and tech stack", "architecture"],
  ["Key engineering decisions", "decisions"],
  ["Outcome", "outcome"],
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="scroll-mt-24 bg-bg py-12 md:py-16">
      <div className="mx-auto max-w-content px-6 md:px-10 lg:px-16">
        <SectionHeading
          eyebrow="In Detail"
          title="Project"
          italic="case studies"
          subtext="What each project was for, how it is built, and what came out of it."
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-4 md:grid-cols-2">
          {projects.map((p) => {
            const cs = caseStudies[p.id];
            if (!cs) return null;
            return (
              <details key={p.id} id={`case-${p.id}`} open={Boolean(p.video)} className="group scroll-mt-24 rounded-3xl border border-stroke bg-surface p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <h3 className="font-body text-xl font-medium text-text-primary">{p.title}</h3>
                  <span className="shrink-0 text-xs uppercase tracking-eyebrow text-muted">
                    {p.type}
                    <span className="ml-3 inline-block transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </span>
                </summary>

                <div className="mt-5 space-y-4 text-sm text-muted">
                  {p.video && (
                    <video
                      src={p.video}
                      poster={p.image}
                      controls
                      muted
                      loop
                      playsInline
                      preload="none"
                      aria-label={`${p.title} in use`}
                      className="w-full rounded-2xl border border-stroke"
                    />
                  )}
                  {PARTS.map(([label, key]) => (
                    <div key={key}>
                      <h4 className="mb-1 text-xs uppercase tracking-eyebrow text-text-primary">{label}</h4>
                      {Array.isArray(cs[key]) ? (
                        <ul className="list-disc space-y-1 pl-5">
                          {cs[key].map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      ) : (
                        <p>{cs[key]}</p>
                      )}
                    </div>
                  ))}
                  <p className="flex flex-wrap gap-4 pt-1 text-text-primary">
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                        Live site
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                        Source code
                      </a>
                    )}
                  </p>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
