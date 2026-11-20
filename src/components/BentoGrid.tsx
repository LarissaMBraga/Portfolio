
import Container from "./Container";
import ScrollReveal from "./ScrollRevel";

const skills = [
  {
    title: "Backend",
    number: "03",
    description:
      "Building application logic, integrating external services and working with backend technologies, APIs and data.",
    technologies: [
      "Node.js",
      "Java",
      "C#",
      "Python",
      "REST APIs",
      "Supabase",
      "Firebase",
      "SQL",
      "Database Migrations",
    ],
  },
  {
    title: "Tools & Testing",
    number: "04",
    description:
      "Using development tools, version control, testing frameworks and debugging practices to build reliable software.",
    technologies: [
      "Git",
      "GitHub",
      "Bitbucket",
      "Azure",
      "Jira",
      "Postman",
      "Jest",
      "Playwright",
      "Vitest",
      "ESLint",
      "Vercel",
      "GitHub Pages",
      "Netlify",
      "Debugging",
      "Production Support",
      "Code Review",
      "Agile",
      "Scrum",
    ],
  },
];

const frontendTechnologies = [
  "React",
  "TypeScript",
  "JavaScript",
  "Next.js",
  "Angular",
  "Vue.js",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Vite",
  "Framer Motion",
  "React Query",
  "Zustand",
  "Axios",
  "React Hook Form",
  "Zod",
];

const primaryTechnologies = ["React", "TypeScript", "Next.js", "Angular"];

function TechnologyTag({
  technology,
  featured = false,
}: {
  technology: string;
  featured?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 ${
        featured
          ? "border-[#FF4D00]/30 bg-[#FF4D00]/10 text-[#FF4D00] dark:border-[#FF4D00]/40 dark:bg-[#FF4D00]/15 dark:text-[#ff8050]"
          : "border-black/[0.06] bg-black/[0.025] text-black/65 hover:border-[#FF4D00]/30 hover:bg-[#FF4D00]/5 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-white/75 dark:hover:border-[#FF4D00]/30 dark:hover:bg-[#FF4D00]/10"
      }`}
    >
      {featured && (
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
      )}
      {technology}
    </span>
  );
}

export default function BentoGrid() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 pt-16 pb-20 md:pt-24 md:pb-28"
    >
      <Container>
        <ScrollReveal direction="left">
          <div className="mb-10 md:mb-12">
            <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-8 bg-accent" />
              Skills & Expertise
            </p>

            <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <h2 className="max-w-2xl text-3xl font-bold tracking-tight dark:text-white md:text-5xl">
                A frontend-first{" "}
                <span className="text-accent">toolkit.</span>
              </h2>

              <p className="max-w-xs text-sm leading-6 text-black/50 dark:text-white/45">
                Technologies and tools I use to turn ideas into thoughtful,
                functional digital experiences.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {/* Frontend */}
          <ScrollReveal
            direction="left"
            delay={100}
            className="lg:col-span-7"
          >
            <div className="group relative h-full overflow-hidden rounded-4xl border border-black/[0.06] bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/[0.08] dark:bg-[#171717] md:p-9">
              <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#FF4D00]/[0.07] blur-3xl transition-opacity duration-500 group-hover:bg-[#FF4D00]/[0.12]" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-black/40 dark:text-white/45">
                    01 / Frontend
                  </p>

                  <span className="rounded-full border border-[#FF4D00]/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent">
                    Core focus
                  </span>
                </div>

                <h3 className="mt-10 text-2xl font-bold tracking-tight dark:text-white md:text-3xl">
                  Reusable components.
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-7 text-black/55 dark:text-white/55">
                  Building interfaces as reusable pieces makes products easier
                  to maintain, scale and improve.
                </p>

                <div className="mt-7">
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-black/35 dark:text-white/35">
                    Main technologies
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {primaryTechnologies.map((technology) => (
                      <TechnologyTag
                        key={technology}
                        technology={technology}
                        featured
                      />
                    ))}
                  </div>
                </div>

                <div className="my-6 h-px bg-black/[0.06] dark:bg-white/[0.08]" />

                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-black/35 dark:text-white/35">
                  Also working with
                </p>

                <div className="flex flex-wrap gap-2">
                  {frontendTechnologies
                    .filter(
                      (technology) =>
                        !primaryTechnologies.includes(technology)
                    )
                    .map((technology) => (
                      <TechnologyTag
                        key={technology}
                        technology={technology}
                      />
                    ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Responsive */}
          <ScrollReveal
            direction="right"
            delay={200}
            className="lg:col-span-5"
          >
            <div className="group relative h-full overflow-hidden rounded-4xl bg-[#171717] p-7 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-9">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FF4D00]/20 blur-3xl" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
                    02 / Responsive
                  </p>
                  <span className="text-xs text-white/35">All screens</span>
                </div>

                {/* Original animation structure preserved */}
                <div className="mt-10">
                  <div className="relative flex h-64 items-center justify-center overflow-hidden">
                    {/* Notebook */}
                    <div className="responsive-device absolute w-[230px] opacity-0">
                      <div className="rounded-xl border-4 border-white/20 bg-[#171717] p-2 shadow-2xl">
                        <div className="rounded-md bg-white p-3">
                          <div className="mb-3 h-2 w-16 rounded-full bg-black/10" />
                          <div className="grid grid-cols-3 gap-2">
                            <div className="col-span-2 h-20 rounded bg-black/5" />
                            <div className="h-20 rounded bg-[#FF4D00]/20" />
                          </div>
                          <div className="mt-2 h-2 w-24 rounded-full bg-black/10" />
                        </div>
                      </div>

                      <div className="mx-auto h-2 w-32 rounded-b-full bg-white/20" />
                    </div>

                    {/* Tablet */}
                    <div className="responsive-device absolute w-[150px] opacity-0">
                      <div className="rounded-2xl border-4 border-white/20 bg-[#171717] p-2 shadow-2xl">
                        <div className="rounded-xl bg-white p-3">
                          <div className="mb-3 h-2 w-12 rounded-full bg-black/10" />
                          <div className="grid grid-cols-3 gap-2">
                            <div className="col-span-2 h-24 rounded bg-black/5" />
                            <div className="h-24 rounded bg-[#FF4D00]/20" />
                          </div>
                          <div className="mt-2 h-2 w-20 rounded-full bg-black/10" />
                        </div>
                      </div>
                    </div>

                    {/* Mobile */}
                    <div className="responsive-device absolute w-[100px] opacity-0">
                      <div className="rounded-2xl border-4 border-white/20 bg-[#171717] p-1.5 shadow-2xl">
                        <div className="rounded-xl bg-white p-2">
                          <div className="mx-auto mb-3 h-1 w-6 rounded-full bg-black/10" />
                          <div className="h-24 rounded bg-black/5" />
                          <div className="mt-2 h-2 w-10 rounded-full bg-[#FF4D00]/30" />
                          <div className="mt-2 h-2 w-8 rounded-full bg-black/10" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-3xl font-bold tracking-tight md:text-4xl">
                      Responsive by design.
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-white/50">
                      Mobile-first layouts designed to adapt across phones,
                      tablets and large desktop screens, with attention to
                      accessibility and cross-browser compatibility.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {["Mobile-first", "Accessibility", "Cross-browser"].map(
                        (item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs text-white/65"
                          >
                            {item}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Backend and Tools */}
          {skills.map((skill, index) => (
            <ScrollReveal
              key={skill.title}
              direction={index % 2 === 0 ? "left" : "right"}
              delay={(index + 3) * 100}
              className={index === 0 ? "lg:col-span-5" : "lg:col-span-7"}
            >
              <div
                className={`group relative h-full overflow-hidden rounded-4xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-9 ${
                  index === 0
                    ? "border-[#FF4D00] bg-[#FF4D00] text-white"
                    : "border-black/[0.06] bg-white text-black/70 dark:border-white/[0.08] dark:bg-[#171717] dark:text-white"
                }`}
              >
                {index === 0 && (
                  <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
                )}

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <p
                      className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                        index === 0
                          ? "text-white/65"
                          : "text-black/40 dark:text-white/45"
                      }`}
                    >
                      {skill.number} / {skill.title}
                    </p>

                    <span
                      className={`text-xs ${
                        index === 0
                          ? "text-white/50"
                          : "text-black/25 dark:text-white/25"
                      }`}
                    >
                      {String(skill.technologies.length).padStart(2, "0")}{" "}
                      technologies
                    </span>
                  </div>

                  <h3 className="mt-10 text-2xl font-bold tracking-tight">
                    {skill.title}
                  </h3>

                  <p
                    className={`mt-3 max-w-xl text-sm leading-7 ${
                      index === 0
                        ? "text-white/75"
                        : "text-black/55 dark:text-white/55"
                    }`}
                  >
                    {skill.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-2">
                    {skill.technologies.map((technology) => (
                      <span
                        key={technology}
                        className={`rounded-full border px-3 py-2 text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 ${
                          index === 0
                            ? "border-white/20 bg-white/10 text-white/90 hover:bg-white/20"
                            : "border-black/[0.06] bg-black/[0.025] text-black/65 hover:border-[#FF4D00]/30 hover:bg-[#FF4D00]/5 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-white/75 dark:hover:border-[#FF4D00]/30 dark:hover:bg-[#FF4D00]/10"
                        }`}
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
