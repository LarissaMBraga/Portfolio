
import Container from "./Container";
import ScrollReveal from "./ScrollRevel";
import { EXPERIENCE } from "../lib/constants";

export default function Experience() {
  const experiences = [
    {
      company: "Zenvio Solutions",
      role: "Frontend Web Development Intern",
      period: "Oct 15, 2026 – Nov 24, 2026",
      description:
        "Completed a six-week remote internship focused on Frontend Web Development, with one practical project deliverable per week. Developed multiple applications, including CODE ATLAS, BOTANICA, Pokémon Explorer, LoveCycle, and Hotel Booking Platform. Gained hands-on experience building responsive interfaces, reusable components, interactive features, and complete frontend applications. Worked with modern React ecosystems, TypeScript, API integration, application architecture, data visualization, animations, and UI development. Strengthened problem-solving, independent development, project organization, and the ability to turn requirements into functional applications.",
      
technologies: [
  "JavaScript",
  "TypeScript",
  "React",
  "Angular",
  "Next.js",
  "Vite",
  "Tailwind CSS",
  "CSS",
  "SCSS",
  "React Router",
  "Zustand",
  "React Query",
  "Axios",
  "React Hook Form",
  "Zod",
  "REST APIs",
  "GitHub API",
  "Supabase",
  "Firebase Authentication",
  "LocalStorage",
  "JSON Server",
  "React Flow",
  "Recharts",
  "Framer Motion",
  "Lucide React",
  "Shiki",
  "Tree-sitter",
  "date-fns",
  "jsPDF",
  "Playwright",
  "Vitest",
  "React Testing Library",
  "ESLint",
  "Git",
  "GitHub",
  "Vercel",
  "GitHub Pages",
  "Netlify",
],
    },
    {
      company: "CI&T",
      role: "Full Stack Developer Jr, frontend focus",
      period: "Jan 2025 – Apr 2026",
      description:
        "Contributed to international software development projects, working across frontend and backend activities in collaborative development environments. Developed and maintained application features, integrated REST APIs, used API testing tools, supported database migrations, implemented chatbot functionality, and investigated production issues. Collaborated with international teams throughout the software development lifecycle, working with established codebases, technical requirements, and development workflows. Gained professional experience in frontend and full-stack development, component-based architecture, software testing, system integration, debugging, and collaborative project delivery.",
     
technologies: [
  "JavaScript",
  "TypeScript",
  "HTML5",
  "CSS3",
  "React",
  "Vue.js",
  "REST APIs",
  "Postman",
  "Jest",
  "Git",
  "GitHub",
  "Azure",
  "Jira",
  "SQL",
  "Database Migrations",
  "Chatbot Development",
  "Agile",
  "Scrum",
  "Code Review",
],
    },
    ...EXPERIENCE.filter((job) => job.company !== "CI&T"),
  ];

  return (
    <section id="experience" className="bg-[#F5F1EC] py-20 sm:py-28">
      <Container>
        <ScrollReveal direction="left">
          <div className="mb-12">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#FF4D00]">
              Experience
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Where I've worked.
            </h2>
          </div>
        </ScrollReveal>

        <div className="space-y-6">
          {experiences.map((job, index) => (
            <ScrollReveal
              key={`${job.company}-${job.period}`}
              direction={index % 2 === 0 ? "right" : "left"}
              delay={index * 100}
            >
              <article className="rounded-3xl border border-black/5 bg-[#FFFCF9] p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-10">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <p className="text-sm font-medium text-[#FF4D00]">
                      {job.company}
                    </p>

                    <h3 className="mt-2 text-2xl font-semibold">
                      {job.role}
                    </h3>
                  </div>

                  <p className="text-sm text-black/55">
                    {job.period}
                  </p>
                </div>

                <p className="mt-6 max-w-3xl leading-7 text-black/70">
                  {job.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {job.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-black/10 px-3 py-1.5 text-xs text-black/70 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF4D00]/40 hover:bg-[#FF4D00]/5"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
