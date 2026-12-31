import { projects } from "./projects";

// Everything the "Ask Rayyan" chat is allowed to know. Keep it factual: the
// bot is told to answer only from this text and to say so when it does not know.
export const PROFILE_FACTS = [
  "Name: Muhammad Rayyan Masroor. Based in Islamabad, Pakistan.",
  "Role: Full-Stack Developer and AI Automation Engineer. Final-year BS Computer Science student at FAST NUCES (Islamabad), graduating in 2027.",
  "Main tools: TypeScript, React, Next.js, Node.js, Supabase and PostgreSQL, Tailwind CSS, Python, n8n automation workflows, and LLM APIs.",
  "Open source: contributed to Taskdesk (github.com/taskdeskdev/taskdesk). PR #2026 (a fix for a flaky Slack slash command test) was approved and merged. A second change, a plain 'Claude Code is too old' message, was merged as PR #2309 with Rayyan credited as co-author.",
  "Email: contact@rayyanmasroor.com. LinkedIn: linkedin.com/in/muhammad-rayyan6. GitHub: github.com/mrayyan6.",
].join("\n");

export function projectFacts() {
  return projects
    .map(
      (p) =>
        `- ${p.title} (${p.type}, ${p.status}): ${p.description.trim()} Stack: ${p.stack.join(", ")}. Live: ${p.link || "none, it is not a website"}. Code: ${p.github || "not public"}`
    )
    .join("\n");
}
