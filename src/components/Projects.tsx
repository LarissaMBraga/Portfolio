
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Container from "./Container";
import ScrollReveal from "./ScrollRevel";
import { Button } from "./ui/Button";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  github: string;
  demo: string;
  images: string[];
}

const projects: Project[] = [
  {
    title: "Code Atlas",
    description:
      "A GitHub repository analysis platform that helps developers understand codebases through interactive architecture visualization, code exploration, dependency analysis, and code health insights. I built it to make large, unfamiliar codebases easier to explore visually instead of reading file by file.",
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Supabase",
      "GitHub API",
      "React Flow",
      "Shiki",
    ],
    github: "https://github.com/LarissaMBraga/CodeAtlas",
    demo: "https://code-atlas-kohl.vercel.app/",
    images: [
      "/projects/code-atlas/image1.webp",
      "/projects/code-atlas/image2.webp",
      "/projects/code-atlas/image3.webp",
      "/projects/code-atlas/image4.webp",
      "/projects/code-atlas/image5.webp",
      "/projects/code-atlas/image6.webp",
      "/projects/code-atlas/image7.webp",
      "/projects/code-atlas/image8.webp",
      "/projects/code-atlas/image9.webp",
      "/projects/code-atlas/image10.webp",
      "/projects/code-atlas/image11.webp",
      "/projects/code-atlas/image12.webp",
    ],
  },
  {
    title: "HabitFlow",
    description:
      "A mobile habit-tracking app built with React Native and Expo, helping users build consistent routines with flexible scheduling, reminders, calendar, statistics and streaks, categories, and light and dark themes, in English, Portuguese and Spanish. I designed it around flexible schedules because fixed daily reminders do not fit every routine.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Expo Router",
      "Firebase",
      "AsyncStorage",
      "Expo Notifications",
    ],
    github: "https://github.com/LarissaMBraga/HabitFlow",
    demo: "https://larissambraga.github.io/HabitFlow/",
    images: [
      "/projects/habitflow/image1.webp",
      "/projects/habitflow/image2.webp",
      "/projects/habitflow/image3.webp",
      "/projects/habitflow/image4.webp",
      "/projects/habitflow/image5.webp",
    ],
  },
  {
    title: "Hotel Booking Platform",
    description:
      "A hotel booking and management platform featuring dedicated experiences for guests, receptionists, and administrators, with room management, reservations, checkout, analytics, and PDF invoices. I separated the guest, receptionist and admin flows so each role only sees what it needs.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "React Query",
      "Recharts",
      "Zustand",
    ],
    github: "https://github.com/LarissaMBraga/Hotel-Booking-Platform",
    demo: "https://larissambraga.github.io/Hotel-Booking-Platform/",
    images: [
      "/projects/hotel/image1.webp",
      "/projects/hotel/image2.webp",
      "/projects/hotel/image3.webp",
      "/projects/hotel/image4.webp",
      "/projects/hotel/image5.webp",
      "/projects/hotel/image6.webp",
      "/projects/hotel/image7.webp",
      "/projects/hotel/image8.webp",
    ],
  },
  {
    title: "Botanica",
    description:
      "A personal plant journal application built with React and TypeScript, allowing users to organize their plant collections, track watering routines, upload photos, and document each plant's growth. I kept the data local and simple so the journal works without an account.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "CSS",
      "Framer Motion",
      "LocalStorage",
    ],
    github: "https://github.com/LarissaMBraga/botanica",
    demo: "https://larissambraga.github.io/Botanica/",
    images: [
      "/projects/botanica/image1.webp",
      "/projects/botanica/image2.webp",
      "/projects/botanica/image3.webp",
    ],
  },
  {
    title: "Pokémon Explorer",
    description:
      "An interactive Pokémon exploration experience featuring Pokémon discovery, detailed information, and evolution navigation. I focused on fast search and clear detail pages so exploring feels immediate.",
    technologies: ["React", "TypeScript","Vite", "Framer Motion", "Tailwind CSS", "REST API"],
    github: "https://github.com/LarissaMBraga/Pokemon-Explorer",
    demo: "https://pokeverselarissa.netlify.app/",
    images: [
      "/projects/pokemon/image1.webp",
      "/projects/pokemon/image2.webp",
      "/projects/pokemon/image3.webp",
    ],
  },
  {
    title: "LoveCycle",
    description:
      "A menstrual cycle tracking app built with Angular and TypeScript, allowing users to track cycle phases, symptoms, mood, and personal notes. I built it in Angular to practice a different framework from my usual React work.",
    technologies: [
      "Angular",
      "TypeScript",
      "SCSS",
      "Firebase Authentication",
      "LocalStorage",
    ],
    github: "https://github.com/LarissaMBraga/LoveCycle",
    demo: "https://larissambraga.github.io/LoveCycle/",
    images: [
      "/projects/lovecycle/image2.webp",
      "/projects/lovecycle/image3.webp",
      "/projects/lovecycle/image4.webp",
    ],
  },
];

function ProjectCard({ project }: { project: Project }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (!isExpanded) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsExpanded(false);
      }

      if (event.key === "ArrowLeft") {
        setCurrentImage((current) =>
          current === 0 ? project.images.length - 1 : current - 1
        );
      }

      if (event.key === "ArrowRight") {
        setCurrentImage((current) =>
          current === project.images.length - 1 ? 0 : current + 1
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isExpanded, project.images.length]);

  const previousImage = () => {
    setCurrentImage((current) =>
      current === 0 ? project.images.length - 1 : current - 1
    );
  };

  const nextImage = () => {
    setCurrentImage((current) =>
      current === project.images.length - 1 ? 0 : current + 1
    );
  };

  const closeProject = () => {
    setIsExpanded(false);
  };

  return (
    <>
      <article
        onClick={() => setIsExpanded(true)}
        className="group mx-auto w-full max-w-2xl cursor-pointer overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03]"
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-[#0A0A0A]">
          <img
            src={project.images[currentImage]}
            alt={`${project.title} screenshot ${currentImage + 1}`}
            className="h-full w-full object-contain p-1 transition-transform duration-500 group-hover:scale-[1.01]"
          />

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              previousImage();
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-lg text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100 hover:bg-black/80"
          >
            ‹
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              nextImage();
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-lg text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100 hover:bg-black/80"
          >
            ›
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {project.images.map((_, index) => (
              <span
                key={index}
                className={`h-1.5 rounded-full transition-all ${
                  index === currentImage
                    ? "w-5 bg-white"
                    : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <h3 className="text-xl font-semibold tracking-tight dark:text-white">
            {project.title}
          </h3>

          <p className="mt-2 text-sm leading-6 text-black/60 dark:text-white/60">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-black/10 bg-black/[0.03] px-2.5 py-1 text-xs font-medium text-black/65 dark:border-white/10 dark:bg-white/[0.05] dark:text-white/65"
              >
                {technology}
              </span>
            ))}
          </div>

          <div className="mt-5 flex gap-3">
            <Button
              href={project.github}
              target="_blank"
              rel="noreferrer"
              variant="ghost"
              className="dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:border-white/30"
              onClick={(event) => event.stopPropagation()}
            >
              GitHub ↗
            </Button>

            <Button
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              variant="primary"
              onClick={(event) => event.stopPropagation()}
            >
              Live Demo ↗
            </Button>
          </div>
        </div>
      </article>

      {isExpanded &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] overflow-y-auto bg-black/75 backdrop-blur-sm"
            onClick={closeProject}
          >
            <div className="flex min-h-full items-center justify-center p-4 sm:p-6">
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`${project.title} project preview`}
                className="relative my-auto w-full max-w-5xl overflow-hidden rounded-3xl bg-[#FFFCF9] shadow-2xl dark:bg-[#111111]"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={closeProject}
                  aria-label="Close project"
                  className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-xl text-white backdrop-blur-sm transition hover:bg-black"
                >
                  ×
                </button>

                <div className="relative flex h-[65vh] min-h-[260px] max-h-[720px] items-center justify-center bg-[#0A0A0A]">
                  <img
                    src={project.images[currentImage]}
                    alt={`${project.title} screenshot ${currentImage + 1}`}
                    className="h-full w-full object-contain p-3 sm:p-6"
                  />

                  <button
                    type="button"
                    onClick={previousImage}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-2xl text-white backdrop-blur-sm transition hover:bg-black sm:left-5"
                  >
                    ‹
                  </button>

                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-2xl text-white backdrop-blur-sm transition hover:bg-black sm:right-5"
                  >
                    ›
                  </button>

                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                    {project.images.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setCurrentImage(index)}
                        aria-label={`Show image ${index + 1}`}
                        aria-current={index === currentImage}
                        className={`h-2 rounded-full transition-all ${
                          index === currentImage
                            ? "w-6 bg-white"
                            : "w-2 bg-white/50 hover:bg-white/80"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-semibold tracking-tight dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-black/65 dark:text-white/65">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-black/10 bg-black/[0.03] px-2.5 py-1 text-xs font-medium text-black/70 dark:border-white/10 dark:bg-white/[0.05] dark:text-white/70"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex gap-3">
                    <Button
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      variant="ghost"
                      className="dark:border-white/15 dark:bg-white/[0.05] dark:text-white dark:hover:border-white/30"
                    >
                      GitHub ↗
                    </Button>

                    <Button
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      variant="primary"
                    >
                      Live Demo ↗
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-black/10 bg-[#FFFCF9] py-20 dark:border-white/10 dark:!bg-[#0A0A0A] sm:py-28"
    >
      <Container>
        <ScrollReveal direction="left">
          <div className="mb-10">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#FF4D00]">
              Selected work
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight dark:text-white sm:text-4xl">
              Projects I've built.
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <ScrollReveal
              key={project.title}
              direction="right"
              delay={index * 100}
            >
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
