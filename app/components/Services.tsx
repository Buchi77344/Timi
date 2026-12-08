import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

type Module = {
  tag: string;
  title: string;
  description: string;
  items: string[];
};

const modules: Module[] = [
  {
    tag: "01 — Automation",
    title: "AI Automation",
    description:
      "Give your team more time for customers. I build AI assistants and workflows that handle repetitive tasks and keep conversations moving.",
    items: [
      "AI assistants for customer questions & lead qualification",
      "Automated email replies with AI-assisted responses",
      "Lead follow-ups & appointment workflows",
      "Business workflows powered by n8n & AI APIs",
    ],
  },
  {
    tag: "02 — CRM",
    title: "CRM Development & Integration",
    description:
      "Keep your leads, conversations, and business tools connected with a CRM built around the way your team works.",
    items: [
      "Custom CRM systems & customer dashboards",
      "GoHighLevel setup, integrations & workflows",
      "API integrations across your existing tools",
      "Lead capture, pipeline management & follow-ups",
    ],
  },
  {
    tag: "03 — Development",
    title: "Full-Stack Web Development",
    description:
      "Turn your idea into a complete web product, with a clear interface, a reliable backend, and the integrations your business needs.",
    items: [
      "Business websites with React, Next.js or WordPress",
      "SaaS applications built from idea to launch",
      "Dashboards & customer portals",
      "Python / Django backends & REST APIs",
    ],
  },
];

export default function Services() {
  return (
    <section id="work" className="paper-grid border-t border-paper-line bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-widest text-patina">
            White-label development support
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Extra development capacity, when your agency needs it.
          </h2>
          <p className="mt-4 text-ink/70">
            Outsource a project or bring me in for a specific delivery sprint.
            I work behind the scenes under your agency brand, so you can take
            on more client work without hiring a full-time developer.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-sm border border-ink/10 bg-ink/10 lg:grid-cols-3">
          {modules.map((mod, i) => (
            <Reveal key={mod.title} delay={i * 0.08}>
              <TiltCard className="h-full bg-paper p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-patina">
                    {mod.tag}
                  </span>
                  <span className="h-px flex-1 mx-4 bg-ink/10" />
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink md:text-2xl">
                  {mod.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">
                  {mod.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-ink/10 pt-5">
                  {mod.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink/75"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass" />
                      {item}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
