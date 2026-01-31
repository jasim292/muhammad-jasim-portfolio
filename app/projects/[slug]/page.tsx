import { getProjectBySlug, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

function LinkButton({
  href,
  label,
  variant = "light",
}: {
  href: string;
  label: string;
  variant?: "light" | "glass";
}) {
  const base =
    "inline-flex items-center justify-center rounded-2xl px-4 py-3 text-sm font-semibold transition";
  const styles =
    variant === "light"
      ? "bg-white text-black hover:bg-white/90"
      : "border border-white/15 bg-white/5 text-white hover:bg-white/10";

  return (
    <a className={`${base} ${styles}`} href={href} target="_blank" rel="noreferrer">
      {label} →
    </a>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);


  if (!project) {
    return (
      <main className="min-h-screen bg-black text-white px-6 py-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold">Project not found</h1>
          <p className="mt-3 text-white/70">This project doesn’t exist yet.</p>
          <a className="mt-8 inline-block text-sky-200" href="/">
            ← Back home
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <a className="text-sky-200 text-sm" href="/">
        <div className="mt-8 overflow-hidden rounded-3xl border border-white/10">
  <img
    src={`/projects/${project.slug === "credit-card-fraud-detection" ? "fraud" : project.slug}.png`}
    alt={project.title}
    className="w-full object-cover"
  />
</div>

          ← Back home
        </a>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Main */}
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70 backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-sky-400" />
              {project.year}
            </div>

            <h1 className="mt-5 text-4xl md:text-5xl font-bold tracking-tight">
              {project.title}
            </h1>

            <p className="mt-4 text-white/70 leading-relaxed">
              {project.summary}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <h2 className="text-lg font-semibold">Highlights</h2>
              <ul className="mt-4 space-y-2 text-white/70">
                {project.highlights.map((h) => (
                  <li key={h}>• {h}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <div className="text-sm text-white/50">Links</div>

              <div className="mt-4 grid gap-3">
                {project.links.liveDemo && (
                  <LinkButton
                    href={project.links.liveDemo}
                    label="Live Demo"
                    variant="light"
                  />
                )}

                {project.links.github && (
                  <LinkButton
                    href={project.links.github}
                    label="GitHub Repo"
                    variant="glass"
                  />
                )}

                {project.links.notebook && (
                  <LinkButton
                    href={project.links.notebook}
                    label="Colab Notebook"
                    variant="glass"
                  />
                )}
              </div>

              <div className="mt-8 text-sm text-white/60">
                Want a similar build?
              </div>
              <a
                className="mt-3 inline-flex w-full items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/10 px-4 py-3 text-sm font-semibold text-sky-200 hover:bg-sky-500/15 transition"
                href="/#contact"
              >
                Contact me →
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
