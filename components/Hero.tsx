"use client";

import { motion } from "framer-motion";

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl">
      <div className="text-2xl font-semibold">{value}</div>
      <div className="mt-1 text-sm text-white/60">{label}</div>
    </div>
  );
}

export default function Hero() {
  return (
     <>
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* Background: different from the reference (moving glow + stars) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#0b1220_0%,#000_60%)]" />
      <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl" />
      <motion.div
        aria-hidden
        className="absolute -top-56 right-[-120px] h-[520px] w-[520px] rounded-full bg-indigo-500/10 blur-3xl"
        animate={{ y: [0, 28, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:30px_30px]" />
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:90px_90px]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-12">
          {/* LEFT: copy + stats (vertical) */}
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70 backdrop-blur-xl"
            >
              <span className="h-2 w-2 rounded-full bg-sky-400" />
              Available for freelance & full-time
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="mt-6 text-5xl font-bold leading-tight tracking-tight md:text-6xl"
            >
              Muhammad Jasim
              <span className="block text-white/70 text-2xl md:text-3xl font-medium mt-3">
                Full-Stack Developer (Next.js • Clerk • APIs)
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-6 max-w-xl text-white/70"
            >
              I build modern web apps with clean UI, fast performance, and real authentication.
              Currently crafting an original space-themed portfolio with a private dashboard and AI assistant.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="#projects"
                className="rounded-full bg-white text-black px-7 py-3 text-sm font-semibold hover:bg-white/90 transition"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                Let’s Talk
              </a>

              <a
                href="/dashboard"
                className="rounded-full border border-sky-400/30 bg-sky-500/10 px-7 py-3 text-sm font-semibold text-sky-200 hover:bg-sky-500/15 transition"
              >
                Private Dashboard
              </a>
            </motion.div>

            {/* Vertical stats */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 md:grid-cols-1 md:max-w-xs"
            >
              <Stat value="25+" label="Projects shipped" />
              <Stat value="3+" label="Years building" />
              <Stat value="Houston, TX" label="Based in" />
            </motion.div>
          </div>

          {/* RIGHT: floating profile card */}
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
              className="relative"
            >
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-sky-500/25 to-indigo-500/20 blur-xl" />

              <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                <div className="flex items-center gap-4">
                  <div className="h-24 w-24 overflow-hidden rounded-2xl border border-white/15 bg-black shadow-lg">
                    <img
                      src="/profile/jasim.png"
                      alt="Muhammad Jasim"
                      className="h-full w-full object-cover"
                    />
                    </div>


                  <div>
                    <div className="text-lg font-semibold">Muhammad Jasim</div>
                    <div className="text-sm text-white/60">
                      Web • Auth • APIs • AI Integrations
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                    <div className="text-xs text-white/50">Stack</div>
                    <div className="mt-1 text-sm">Next.js + Tailwind</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                    <div className="text-xs text-white/50">Auth</div>
                    <div className="mt-1 text-sm">Clerk</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                    <div className="text-xs text-white/50">Deploy</div>
                    <div className="mt-1 text-sm">Vercel</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                    <div className="text-xs text-white/50">AI</div>
                    <div className="mt-1 text-sm">Vapi (soon)</div>
                  </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-black/30 px-4 py-4">
                  <div className="text-sm font-semibold">Now building</div>
                  <div className="mt-1 text-sm text-white/60">
                    Actively building and shipping production-ready apps with Next.js, Clerk authentication,
                    and real-world API integrations.
                  </div>
                </div>
              </div>

              <motion.div
                className="absolute -bottom-6 right-6 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/70 backdrop-blur-xl"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                Smooth UI • Clean code • Real features
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>

    {/* Projects Section */}
<section id="projects" className="bg-black text-white">
  <div className="mx-auto max-w-6xl px-6 py-24">
    <div className="flex items-end justify-between gap-6 flex-wrap">
      <div>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Projects
        </h2>
        <p className="mt-3 text-white/60 max-w-2xl">
          Selected work — real apps with authentication, APIs, dashboards, and clean UI.
        </p>
      </div>

      <a
        href="#contact"
        className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white/80 hover:bg-white/10 transition"
      >
        Want something similar? Let’s talk →
      </a>
    </div>

    <div className="mt-12 grid gap-6 lg:grid-cols-12">
      {/* Featured */}
      <a
        className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-xl lg:col-span-7 hover:border-sky-400/30 transition"
        href="/projects/jumofit"
      >
        {/* glow */}
        <div className="pointer-events-none absolute -inset-1 opacity-0 group-hover:opacity-100 transition duration-500">
          <div className="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-sky-500/25 blur-3xl" />
        </div>

        <div className="relative">
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-xs text-white/70">
              <span className="h-2 w-2 rounded-full bg-sky-400" />
              Featured
            </div>

            <div className="text-xs text-white/50">2026</div>
          </div>

          <div className="mb-6 overflow-hidden rounded-2xl border border-white/10">
            <img
              src="/projects/jumofit.png"
              alt="JumoFit preview"
              className="w-full object-cover opacity-90 group-hover:opacity-100 transition"
            />
          </div>

          <h3 className="mt-5 text-xl md:text-2xl font-semibold">
            Jumo Fit — Voice Powered AI Fitness
          </h3>

          <p className="mt-3 text-white/65 leading-relaxed">
            Interactive and innovative chabot thats helps yor turn your lifestyle around. Displaying a clean UI system,
            this project is built for performance and polish with a scalable structure.
          </p>

          {/* tags */}
          <div className="mt-6 flex flex-wrap gap-2">
            {["Next.js", "Tailwind", "UI/UX", "API-ready"].map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-sky-200">
            View details
            <span className="translate-x-0 group-hover:translate-x-1 transition">→</span>
          </div>
        </div>
      </a>

      {/* Right column cards */}
      <div className="grid gap-6 lg:col-span-5">
        <a
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl hover:border-indigo-400/30 transition"
          href="/projects/jumosync"
        >
          <div className="pointer-events-none absolute -inset-1 opacity-0 group-hover:opacity-100 transition duration-500">
            <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
          </div>

          <div className="relative">
            <div className="text-xs text-white/50">AI • Voice</div>
            <div className="mb-4 overflow-hidden rounded-xl border border-white/10">
          <img
            src="/projects/jumosync.png"
            alt="JumoSync preview"
            className="w-full object-cover opacity-85 group-hover:opacity-100 transition"
            />
          </div>

            <h3 className="mt-2 text-lg font-semibold">JumoSync — Live Interview Platform</h3>
            <p className="mt-2 text-sm text-white/65 leading-relaxed">
              Live interview platform concept with a clean structure and scalable design for real-time sessions.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {["Vapi", "Next.js", "Prompting"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 text-sm font-semibold text-white/80">
              See build <span className="group-hover:translate-x-1 inline-block transition">→</span>
            </div>
          </div>
        </a>

        <a
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl hover:border-sky-400/30 transition"
          href="/projects/credit-card-fraud-detection"
        >
          <div className="pointer-events-none absolute -inset-1 opacity-0 group-hover:opacity-100 transition duration-500">
            <div className="absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl" />
          </div>

          <div className="relative">
            <div className="text-xs text-white/50">Mobile • Productivity</div>
            <h3 className="mt-2 text-lg font-semibold">Credit Card Fraud Detection</h3>
            <p className="mt-2 text-sm text-white/65 leading-relaxed">
              Machine learning project focused on fraud detection using imbalanced datasets and evaluation metrics.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {["Flutter", "Dart", "UI/Design"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 text-sm font-semibold text-white/80">
              Explore <span className="group-hover:translate-x-1 inline-block transition">→</span>
            </div>
          </div>
        </a>
      </div>
    </div>

    {/* Bottom mini grid */}
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[
        { title: "Clerk Auth Setup", desc: "Production-ready auth flows and protected routes." },
        { title: "API Integration", desc: "REST APIs, fetch patterns, error states, loading UI." },
        { title: "Dashboards", desc: "Tables, filters, status chips, and clean layout systems." },
        { title: "Deploy & Polish", desc: "Vercel deploys, performance tuning, UI refinement." },
      ].map((item) => (
        <div
          key={item.title}
          className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm backdrop-blur-xl"
        >
          <div className="font-semibold">{item.title}</div>
          <div className="mt-1 text-white/60">{item.desc}</div>
        </div>
      ))}
    </div>
  </div>
</section>

    {/* About Section */}
    <section id="about" className="bg-black text-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold">About</h2>
        <p className="mt-3 text-white/70 max-w-3xl leading-relaxed">
          I’m Muhammad Jasim — a full-stack developer focused on building clean, modern web experiences.
          I enjoy working on authentication, dashboards, and products that feel fast and polished.
        </p>
      </div>
    </section>

    {/* Contact Section */}
    <section id="contact" className="bg-black text-white">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold">Contact</h2>
        <p className="mt-2 text-white/60 max-w-2xl">
          Want to work together? Send a message and I’ll reply.
        </p>

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl max-w-xl">
          <div className="text-sm text-white/60">Email</div>
          <div className="mt-1 font-semibold">jasimadnan292@gmail.com</div>

          <div className="mt-5 text-sm text-white/60">Next step</div>
          <div className="mt-1 text-white/70">
            We’ll add a real contact form (and later, Clerk-protected admin to edit projects).
          </div>
        </div>
      </div>
    </section>
  </>
  );
}
