import Image from "next/image";
import revacorePreview from "../../public/projects/revacore.png";
import Reveal from "./Reveal";
import TiltCard from "./TiltCard";
import { NYREDEALS_URL, REVACORE_LIVE_URL } from "./config";

// Public GitHub repos for projects whose code can be shared.
const GH = "https://github.com/Buchi77344";

type Project = {
  attribution: "Client delivery" | "Personal concept" | "Personal project";
  anchorId?: string;
  tag: string;
  title: string;
  stack: string[];
  description: string;
  highlights: string[];
  liveUrl?: string;
  codeUrl?: string;
  /** Optional preview screenshot shown at the top of the card. */
  image?: string;
  imageKind?: "concept";
};

// Entries where `liveUrl` or `codeUrl` is omitted simply won't render that
// button — add the link here once it's ready to share.
const projects: Project[] = [
  {
    attribution: "Personal project",
    tag: "Flagship · AI-powered CRM",
    title: "RevaCore",
    stack: [
      "React",
      "TypeScript",
      "Next.js",
      "Supabase",
      "Paddle",
      "Twilio",
      "Groq/Gemini/OpenRouter",
    ],
    description:
      "An AI-powered real estate CRM that brings full-stack development, AI integration, and CRM automation together in one product. Built solo from architecture to production.",
    highlights: [
      "Synced 4,300+ live Dubai property listings into a public marketplace via the Bayut API",
      "Built a multi-provider AI lead-scoring cascade (Groq → Gemini → OpenRouter fallback) so scoring keeps working if one provider goes down",
      "Shipped WhatsApp + email inbox (Twilio/Resend) with AI-drafted replies and market-specific follow-up sequencing",
    ],
    liveUrl: REVACORE_LIVE_URL,
    codeUrl: `${GH}/GetRevacore`,
    image: revacorePreview.src,
  },
  {
    attribution: "Client delivery",
    anchorId: "nyre-deals",
    tag: "Real estate investment platform",
    title: "NYRE Deals",
    stack: ["WordPress", "PHP", "Custom Theme"],
    description:
      "Off-market property investment platform connecting serious buyers to income-producing NYC deals.",
    highlights: [
      "Built a custom WordPress/PHP theme geared toward discretion and exclusivity for off-market investment listings",
      "Added a news and articles section (custom post types) to build investor trust and authority",
      "Manage hosting, deployment and ongoing site updates for the live client",
    ],
    liveUrl: NYREDEALS_URL,
    codeUrl: `${GH}/NYRE-Deals`,
    image: "/projects/nyredeals.png",
  },
  {
    attribution: "Client delivery",
    anchorId: "so-collab-able",
    tag: "Creator-brand collaboration platform",
    title: "So Collab-able",
    stack: ["Django", "Python", "JavaScript", "Render"],
    description:
      "Creator-brand collaboration marketplace for campaign management, creator discovery, and brand partnerships.",
    highlights: [
      "Built the full frontend: dashboard, messaging system, multi-step campaign wizard, and profile pages",
      "Designed the core navigation and UI architecture from scratch",
      "Deployed and configured for production on Render",
    ],
    liveUrl: "https://socollabable.com/",
    image: "/projects/previews/socollab.png",
    imageKind: "concept",
  },
  {
    attribution: "Personal concept",
    tag: "AI automation",
    title: "Landwiz",
    stack: ["n8n", "REST APIs", "UK Land Registry", "Automation"],
    description:
      "Property-intelligence workflow that scores seller propensity for UK real estate agents.",
    highlights: [
      "Aggregated and normalized data from ~21 external APIs into a single automated n8n pipeline",
      "Built a predictive propensity model to flag likely sellers for proactive agent outreach",
      "Grounded scoring in UK Land Registry data for national coverage and accuracy",
    ],
    image: "/projects/previews/landwiz.png",
    imageKind: "concept",
  },
  {
    attribution: "Client delivery",
    tag: "Rental platform",
    title: "UK Rental Platform",
    // TODO: fill in the real stack — left empty rather than guessed so
    // you don't ship an inaccurate stack list to a client.
    stack: [],
    description:
      "Rental listings and management platform delivered for a UK-based client.",
    highlights: [
      "Delivered a full rental platform from requirements to launch for the client",
      // TODO: add 1-2 more concrete highlights, e.g. tenant/landlord
      // flows, listing search & filters, payments, or admin tooling —
      // whatever this build actually shipped.
    ],
    // liveUrl: "", // add once you can share it (check client permission first)
    image: "/projects/previews/ukrental.png",
    imageKind: "concept",
  },
  {
    attribution: "Personal concept",
    tag: "Web app",
    title: "Fundraising Platform",
    stack: ["Django", "Python", "JavaScript", "HTML/CSS"],
    description:
      "Campaign fundraising site with featured, trending, and recent campaigns, live donation totals, and newsletter capture.",
    highlights: [
      "Homepage surfaces featured, trending, and active campaigns with live funding percentages",
      "Donation flow with per-campaign totals and progress tracking",
      "Auth + newsletter subscription with duplicate-email handling",
    ],
    codeUrl: `${GH}/Feed`,
    image: "/projects/previews/fundraising-theme.png",
    imageKind: "concept",
  },
  {
    attribution: "Personal concept",
    tag: "Web app",
    title: "Experiences Booking Platform",
    stack: ["Django", "Python", "Payments", "SQLite"],
    description:
      "Two-sided booking marketplace for experiences — vendor listings, bookings, and payments handled end to end.",
    highlights: [
      "Vendor onboarding with managed profiles and listings",
      "Booking flow wired to payment processing",
      "Admin tooling for experiences, vendors, and orders",
    ],
    codeUrl: `${GH}/booking`,
    image: "/projects/previews/booking.png",
    imageKind: "concept",
  },
  {
    attribution: "Personal concept",
    tag: "EdTech",
    title: "Edusmart",
    stack: ["Django", "Python", "HTML/CSS"],
    description:
      "School and e-learning platform combining a content-managed school site with an online training stream.",
    highlights: [
      "School website managed through Django admin — no dev needed for updates",
      "E-learning stream for courses, materials, and student access",
      "Role-based dashboards for admins, staff, and students",
    ],
    codeUrl: `${GH}/edusmart`,
    image: "/projects/previews/edusmart.png",
    imageKind: "concept",
  },
  {
    attribution: "Personal concept",
    tag: "EdTech",
    title: "CBT Exam Platform",
    stack: ["Django", "Python", "CSV Import"],
    description:
      "Computer-based testing system for creating, scheduling, and marking exams at scale.",
    highlights: [
      "Question-bank management with bulk CSV import",
      "Timed exam mode that mimics real CBT conditions",
      "Automatic scoring with instant results and review",
    ],
    codeUrl: `${GH}/cbt`,
    image: "/projects/previews/cbt-exam.png",
    imageKind: "concept",
  },
  {
    attribution: "Personal concept",
    tag: "E-commerce",
    title: "E-commerce Store",
    stack: ["Django", "Python", "JavaScript", "Payments"],
    description:
      "Full online store — catalog, cart, checkout, and order management built as one connected system.",
    highlights: [
      "Product catalog with categories, search, and detail pages",
      "Cart and checkout flow backed by order management",
      "Admin panel for products, orders, and customers",
    ],
    codeUrl: `${GH}/ecommerce`,
    image: "/projects/previews/ecommerce.png",
    imageKind: "concept",
  },
  {
    attribution: "Client delivery",
    tag: "Church website",
    title: "Church Website",
    stack: ["Django", "Python", "HTML/CSS"],
    description:
      "Content-managed church website for sermons, events, and announcements — updatable by non-technical staff.",
    highlights: [
      "Sermons, events, and announcements managed from the admin",
      "Mobile-first design built for congregation traffic",
      "Fast, low-maintenance hosting setup",
    ],
    codeUrl: `${GH}/churchweb`,
    image: "/projects/previews/churchweb.png",
    imageKind: "concept",
  },
  {
    attribution: "Personal concept",
    tag: "Portfolio",
    title: "Festus — Developer Portfolio",
    stack: ["React", "TypeScript", "Vite"],
    description:
      "Interactive portfolio presenting full-stack and AI automation work, deployed on Vercel.",
    highlights: [
      "Component-driven UI designed and built from scratch",
      "Type-safe React + TypeScript codebase",
      "Deployed and served from Vercel",
    ],
    liveUrl: "https://festus-murex.vercel.app",
    codeUrl: `${GH}/Festus`,
    image: "/projects/festus-portfolio.png",
  },
];

const [flagship, ...otherProjects] = projects;

const flagshipCapabilities = [
  { title: "Full-stack development", detail: "A real estate SaaS platform with a public property marketplace, a Supabase backend, and subscription payments." },
  { title: "AI integration", detail: "Multi-provider AI lead scoring with fallback support, plus AI-drafted replies for customer conversations." },
  { title: "CRM automation", detail: "A connected WhatsApp and email inbox, lead management, and market-specific follow-up sequences." },
];

export default function Work() {
  return (
    <section
      id="projects"
      className="paper-grid border-t border-paper-line bg-paper py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-xl">
          <p className="font-mono text-xs uppercase tracking-widest text-patina">
            Selected work
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            Selected client work and product concepts
          </h2>
          <p className="mt-4 text-ink/70">
            These projects show what I can deliver as an agency development
            partner. Each is marked as client delivery, a personal project, or
            a personal concept so the context is clear.
          </p>
        </Reveal>

        <nav aria-label="Featured projects" className="mt-6 flex flex-wrap gap-3">
          {[
            ["#revacore", "01 · RevaCore"],
            ["#nyre-deals", "02 · NYRE Deals"],
            ["#so-collab-able", "03 · So Collab-able"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="min-h-11 rounded-sm border border-ink/15 px-4 py-3 font-mono text-[11px] uppercase tracking-widest text-ink transition-colors hover:border-ink/50">
              {label}
            </a>
          ))}
        </nav>

        <article id="revacore" aria-labelledby="revacore-title" className="mt-12 overflow-hidden rounded-sm border border-blueprint-light/30 bg-ink text-paper">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2 lg:items-center lg:p-10">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-sm border border-brass/70 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-brass">{flagship.attribution}</span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-blueprint-light">{flagship.tag}</span>
              </div>
              <h3 id="revacore-title" className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{flagship.title}</h3>
              <p className="mt-4 leading-relaxed text-paper/70">{flagship.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {flagship.stack.map((item) => <span key={item} className="rounded-sm border border-paper/20 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-paper/70">{item}</span>)}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={flagship.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-sm bg-brass px-5 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:bg-paper">Explore RevaCore</a>
                <a href={flagship.codeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-sm border border-paper/30 px-5 py-3 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:border-paper">View code</a>
              </div>
            </div>
            {flagship.image && <div className="relative aspect-[3/2] overflow-hidden rounded-sm border border-blueprint-light/30 bg-paper/5">
              <Image src={revacorePreview} alt="RevaCore real estate CRM website preview" fill sizes="(min-width: 1024px) 500px, (min-width: 640px) 85vw, 90vw" className="object-contain" />
            </div>}
          </div>
          <figure className="border-t border-blueprint-light/20 p-6 sm:p-8 lg:p-10">
            <figcaption className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="font-display text-xl font-semibold">See RevaCore in action</h4>
                <p className="mt-1 text-sm text-paper/60">A quick walkthrough of the live website.</p>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-blueprint-light">28-second walkthrough</span>
            </figcaption>
            <video
              autoPlay
              muted
              loop
              controls
              playsInline
              preload="metadata"
              poster={revacorePreview.src}
              aria-label="RevaCore website walkthrough"
              className="aspect-[1439/857] w-full rounded-sm border border-blueprint-light/30 bg-black"
              width={1208}
              height={720}
            >
              <source src="/projects/revacore-demo.mp4" type="video/mp4" />
              Your browser does not support embedded video. <a href="/projects/revacore-demo.mp4">Watch the RevaCore walkthrough</a>.
            </video>
            <a href="/projects/revacore-demo.mp4" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-11 items-center text-sm text-blueprint-light underline underline-offset-4 hover:text-paper">Open video in a new tab</a>
          </figure>
          <div className="grid border-t border-blueprint-light/20 md:grid-cols-3">
            {flagshipCapabilities.map((capability, i) => (
              <div key={capability.title} className="border-b border-blueprint-light/20 p-6 last:border-b-0 md:border-r md:border-b-0 md:last:border-r-0 sm:p-8">
                <p className="font-mono text-[11px] uppercase tracking-widest text-brass">0{i + 1} — {capability.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-paper/70">{capability.detail}</p>
              </div>
            ))}
          </div>
        </article>

        <h3 className="mt-14 font-display text-2xl font-semibold tracking-tight text-ink">More selected work</h3>
        <div className="mt-6 grid gap-px overflow-hidden rounded-sm border border-ink/10 bg-ink/10 md:grid-cols-2">
          {otherProjects.map((p, i) => (
            <Reveal key={p.title} delay={Math.min(i, 6) * 0.06}>
              <article id={p.anchorId} className="h-full">
              <TiltCard className="h-full bg-paper p-8 md:p-10">
                {p.image && (
                  <figure className="mb-6">
                  <div className="relative aspect-[8/5] w-full overflow-hidden rounded-sm border border-ink/10 bg-ink/5">
                    <Image
                      src={p.image}
                      alt={`${p.imageKind === "concept" ? "Interface concept for" : "Screenshot of"} ${p.title}`}
                      loading="lazy"
                      fill
                      sizes="(min-width: 1152px) 472px, (min-width: 768px) 45vw, 90vw"
                      className="object-contain"
                    />
                  </div>
                  {p.imageKind === "concept" && <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-widest text-ink/55">Interface concept · illustrative preview</figcaption>}
                  </figure>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <span className={`rounded-sm border px-2 py-1 font-mono text-[10px] uppercase tracking-widest ${p.attribution === "Client delivery" ? "border-patina/40 text-patina" : "border-ink/20 text-ink/60"}`}>
                    {p.attribution}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-ink/60">
                    {p.tag}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-ink md:text-2xl">
                  {p.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/65">
                  {p.description}
                </p>

                {p.stack.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-sm border border-ink/15 px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-ink/70"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}

                <ul className="mt-6 space-y-2.5 border-t border-ink/10 pt-5">
                  {p.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-ink/75"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brass" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm bg-brass px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-ink transition-transform hover:-translate-y-0.5"
                    >
                      View live
                    </a>
                  )}
                  {p.codeUrl && (
                    <a
                      href={p.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-sm border border-ink/20 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:border-ink"
                    >
                      View code
                    </a>
                  )}
                </div>
              </TiltCard>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
