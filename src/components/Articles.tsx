import Container from "./Container";
import ScrollReveal from "./ScrollRevel";
import { Button } from "./ui/Button";

interface Article {
  title: string;
  venue: string;
  date: string;
  description: string;
  url: string;
}

const articles: Article[] = [
  {
    title:
      "Artificial Intelligence as Support for Communication and Routine of Autistic People",
    venue: "Zenodo",
    date: "April 2, 2026",
    description:
      "I explore how artificial intelligence can support communication and daily routines for autistic people, with a focus on autonomy and accessibility.",
    url: "https://zenodo.org/records/19389337",
  },
  {
    title: "Inteligência Artificial e Acessibilidade",
    venue: "DIO",
    date: "December 4, 2026",
    description:
      "I write about how artificial intelligence can make digital products more accessible and inclusive for different people.",
    url: "https://www.dio.me/articles/inteligencia-artificial-e-acessibilidade-b233eb780895",
  },
];

export default function Articles() {
  return (
    <section
      id="articles"
      className="border-t border-black/10 bg-[#FFFCF9] py-20 dark:border-white/10 dark:!bg-[#0A0A0A] sm:py-28"
    >
      <Container>
        <ScrollReveal direction="left">
          <div className="mb-10">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#FF4D00]">
              Writing and research
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight dark:text-white sm:text-4xl">
              Articles I have published.
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {articles.map((article, index) => (
            <ScrollReveal
              key={article.url}
              direction="right"
              delay={index * 100}
            >
              <article className="mx-auto flex h-full w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-black/10 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03] sm:p-6">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-black/50 dark:text-white/50">
                  {article.venue} · {article.date}
                </p>

                <h3 className="mt-3 text-xl font-semibold tracking-tight dark:text-white">
                  {article.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-6 text-black/60 dark:text-white/60">
                  {article.description}
                </p>

                <div className="mt-5">
                  <Button
                    href={article.url}
                    target="_blank"
                    rel="noreferrer"
                    variant="primary"
                  >
                    Read article ↗
                  </Button>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
