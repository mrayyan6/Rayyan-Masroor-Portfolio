import { projects } from "@/data/projects";
import { caseStudies } from "@/data/caseStudies";

export const SITE = "https://www.rayyanmasroor.com";
export const EMAIL = "contact@rayyanmasroor.com";
export const GITHUB = "https://github.com/mrayyan6";
export const LINKEDIN = "https://www.linkedin.com/in/muhammad-rayyan6/";

const SUMMARY =
  "Muhammad Rayyan Masroor is a Full-Stack Developer and AI Automation Engineer based in Islamabad, Pakistan. He is a final-year BS Computer Science student at FAST NUCES (Islamabad), graduating in 2027. He builds production web apps, machine learning projects and AI agent workflows.";

const SKILLS =
  "TypeScript, JavaScript, React, Next.js, Node.js, Tailwind CSS, Supabase, PostgreSQL, Python, pandas, scikit-learn, XGBoost, n8n, Transformers.js, ONNX Runtime, LLM APIs";

const header = `# Muhammad Rayyan Masroor

> ${SUMMARY}
`;

const contact = `## Contact

- Website: ${SITE}
- Email: ${EMAIL}
- GitHub: ${GITHUB}
- LinkedIn: ${LINKEDIN}
- Resume (PDF): ${SITE}/Muhammad_Rayyan_Resume.pdf
`;

export function llmsTxt() {
  const list = projects
    .map((p) => `- [${p.title}](${p.link || p.github || `${SITE}/#case-${p.id}`}): ${p.type}, ${p.status}. ${p.description.trim()}`)
    .join("\n");
  return `${header}
## Skills

${SKILLS}

## Projects

${list}

${contact}
## More

- [Full detail with case studies](${SITE}/llms-full.txt)
`;
}

export function llmsFullTxt() {
  const studies = projects
    .map((p) => {
      const cs = caseStudies[p.id];
      if (!cs) return "";
      return `### ${p.title}

- Type: ${p.type} (${p.status})
- Stack: ${p.stack.join(", ")}
- Live: ${p.link || "none"}
- Code: ${p.github || "not public"}

${p.description.trim()}

#### Problem

${cs.problem}

#### Architecture and tech stack

${cs.architecture}

#### Key engineering decisions

${cs.decisions.map((d) => `- ${d}`).join("\n")}

#### Outcome

${cs.outcome}
`;
    })
    .join("\n");
  return `${header}
## About

${SUMMARY}

Open source: contributed to Taskdesk (github.com/taskdeskdev/taskdesk). PR #2026, a fix for a flaky Slack slash command test, was approved and merged. A second change, a plain "Claude Code is too old" message, was merged as PR #2309 with Rayyan credited as co-author.

## Skills

${SKILLS}

## Project case studies

${studies}
${contact}`;
}
