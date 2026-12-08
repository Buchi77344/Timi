export default function Process() {
  return (
    <section id="process" className="border-t border-paper-line bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1fr_1fr] md:gap-20">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-patina">
            How I work
          </p>
          <p className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight text-ink md:text-3xl">
            An experienced developer working as an extension of your agency,
            behind your brand and alongside your team.
          </p>
        </div>

        <div className="space-y-8 border-t border-ink/10 pt-8 md:border-t-0 md:pt-0">
          <div className="flex gap-4">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brass" />
            <p className="text-ink/70">
              Bring me in for agency overflow, a defined project, or a delivery
              sprint. You can take on more client work without committing to a
              full-time hire.
            </p>
          </div>
          <div className="flex gap-4">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brass" />
            <p className="text-ink/70">
              I work white-label when needed, with direct communication and
              clear handoffs so your client gets a consistent experience
              through your agency.
            </p>
          </div>
          <div className="flex gap-4">
            <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brass" />
            <p className="text-ink/70">
              From web apps and client portals to CRM integrations and
              automation, I can own the development work your team needs to
              ship.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
