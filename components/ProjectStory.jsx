"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/projects";

// Every line below restates what data/projects.js already says, nothing more. Written in plain first person on purpose.
const CHAPTERS = [
  {
    id: 9,
    what: "A gym log and calorie tracker in one app.",
    how: "It works out the next weight for every set and estimates calories from a photo of your food. An AI coach can suggest changes to your plan, but nothing changes until you approve it. Anyone can run their own copy.",
    proof: ["v1.0", "open source on GitHub"],
    proof2: ["Offline", "saves on the phone first"],
  },
  {
    id: 7,
    what: "A model that guesses what a footballer is worth from his season stats.",
    how: "It looks at Premier League and La Liga season stats and points out who the market seems to over or undervalue. Python, scikit-learn and pandas do the work, and it is live on Vercel.",
    proof: ["2", "leagues covered"],
    proof2: ["ML", "scikit-learn on season stats"],
  },
  {
    id: 3,
    what: "A system that finds local businesses and helps me write to them.",
    how: "It searches Google Maps, reads each business's website for contact details and drafts an email for me to review. Everything goes into a database, and I send the emails from a CRM I built.",
    proof: ["1000+", "leads in the CRM"],
    proof2: ["Local", "the AI runs on my own PC"],
  },
  {
    id: 8,
    what: "A voice translator for English and Russian that works without internet.",
    how: "Everything runs on the phone itself, so nothing you say is sent anywhere. You install it like an app on iOS or Android.",
    proof: ["0", "servers needed to translate"],
    proof2: ["2", "platforms: iOS and Android"],
  },
].map((c) => ({ ...c, project: projects.find((p) => p.id === c.id) }));

function Chips({ stack }) {
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {stack.slice(0, 6).map((s) => (
        <span key={s} className="rounded-full border border-stroke px-3 py-1 text-xs text-muted">
          {s}
        </span>
      ))}
    </div>
  );
}

function Proof({ chapter }) {
  return (
    <div className="mt-8 flex gap-10">
      {[chapter.proof, chapter.proof2].map(([v, l]) => (
        <div key={l}>
          <p className="font-display text-5xl italic text-text-primary">{v}</p>
          <p className="eyebrow mt-1 !tracking-[0.15em]">{l}</p>
        </div>
      ))}
    </div>
  );
}

function Shot({ project }) {
  // Show the whole screenshot (never crop it). A blurred copy fills any leftover space.
  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl border border-stroke bg-surface">
      {project.image && (
        <>
          <Image
            src={project.image}
            alt=""
            aria-hidden="true"
            fill
            sizes="200px"
            className="scale-125 object-cover opacity-40 blur-2xl"
          />
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain"
          />
        </>
      )}
    </div>
  );
}

// Phones, reduced motion and the first paint: a plain stack, no pinning.
function Stacked() {
  return (
    <div className="mx-auto max-w-content space-y-16 px-6 py-16 md:px-10 lg:px-16">
      {CHAPTERS.map((c, i) => (
        <article key={c.id} className="grid gap-6 md:grid-cols-2 md:items-center md:gap-12">
          <div className="aspect-[16/10]">
            <Shot project={c.project} />
          </div>
          <div>
            <p className="eyebrow">Chapter {String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 font-display text-4xl italic">{c.project.title}</h3>
            <p className="mt-4 text-lg text-text-primary">{c.what}</p>
            <p className="mt-3 text-sm text-muted">{c.how}</p>
            <Proof chapter={c} />
            <Chips stack={c.project.stack} />
          </div>
        </article>
      ))}
    </div>
  );
}

function Pinned() {
  const rootRef = useRef(null);
  const railRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const n = CHAPTERS.length;
    const st = ScrollTrigger.create({
      trigger: rootRef.current,
      start: "top top",
      end: () => `+=${window.innerHeight * n * 0.8}`,
      pin: true,
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        setActive(Math.min(n - 1, Math.floor(self.progress * n)));
        if (railRef.current) railRef.current.style.transform = `scaleY(${self.progress})`;
      },
    });
    return () => st.kill();
  }, []);

  return (
    <div ref={rootRef} className="relative h-screen overflow-hidden">
      <div className="mx-auto grid h-full max-w-[1560px] grid-cols-[minmax(0,0.8fr)_minmax(0,1.35fr)] items-center gap-10 px-8 lg:px-12">
        <div className="relative h-[30rem]">
          {CHAPTERS.map((c, i) => (
            <div
              key={c.id}
              aria-hidden={i !== active}
              className={`absolute inset-0 transition-all duration-700 ease-brand ${
                i === active ? "translate-y-0 opacity-100" : i < active ? "-translate-y-8 opacity-0" : "translate-y-8 opacity-0"
              }`}
            >
              <p className="eyebrow">
                Chapter {String(i + 1).padStart(2, "0")} / {String(CHAPTERS.length).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-4xl italic lg:text-5xl">{c.project.title}</h3>
              <p className="mt-5 text-lg text-text-primary">{c.what}</p>
              <p className="mt-3 max-w-md text-sm text-muted">{c.how}</p>
              <Proof chapter={c} />
              <Chips stack={c.project.stack} />
              <a
                href={c.project.link || c.project.github}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={i === active ? 0 : -1}
                className="mt-6 inline-flex rounded-full bg-text-primary px-5 py-2.5 text-sm text-bg transition-transform hover:scale-105"
              >
                Open {c.project.title} ↗
              </a>
            </div>
          ))}
        </div>

        <div className="relative ml-auto aspect-[16/10]" style={{ width: "min(100%, calc(80vh * 1.6))" }}>
          {CHAPTERS.map((c, i) => (
            <div
              key={c.id}
              aria-hidden={i !== active}
              className="absolute inset-0 transition-all duration-700 ease-brand"
              style={{
                opacity: i === active ? 1 : 0,
                transform: i === active ? "scale(1)" : i < active ? "scale(1.04) translateY(-24px)" : "scale(0.96) translateY(24px)",
                clipPath: i === active ? "inset(0% round 24px)" : "inset(8% round 24px)",
              }}
            >
              <Shot project={c.project} />
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute right-6 top-1/2 hidden h-48 w-px -translate-y-1/2 bg-stroke lg:block" aria-hidden="true">
        <div ref={railRef} className="h-full w-full origin-top bg-text-primary" style={{ transform: "scaleY(0)" }} />
      </div>
    </div>
  );
}

export default function ProjectStory() {
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <section id="story" aria-label="Project stories" className="bg-bg">
      <div className="mx-auto max-w-content px-6 pt-16 md:px-10 lg:px-16">
        <div className="mb-2 flex items-center gap-3">
          <span className="h-px w-8 bg-stroke" aria-hidden="true" />
          <span className="eyebrow">How things get built</span>
        </div>
        <h2 className="font-body text-3xl font-medium tracking-tight text-text-primary sm:text-4xl">
          Four builds, <span className="font-display italic">start to finish</span>
        </h2>
        {pinned && <p className="mt-3 text-sm text-muted">Keep scrolling, the story moves on its own.</p>}
      </div>
      {pinned ? <Pinned /> : <Stacked />}
    </section>
  );
}
