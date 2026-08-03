import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ProjectCard } from "@/features/projects/components/project-card";
import type { HomePageData } from "@/features/home/types/home.types";

type HomePageViewProps = {
  data: HomePageData;
};

export function HomePageView({ data }: HomePageViewProps) {
  return (
    <main>
      <section className="border-b bg-gradient-to-br from-primary via-[#0f4a49] to-[#0a3436]">
        <div className="mx-auto w-full max-w-7xl space-y-8 px-6 py-20 text-primary-foreground">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Klub Invest
          </p>
          <h1 className="max-w-3xl text-balance text-5xl leading-tight font-medium tracking-tight md:text-6xl">
            Build your future in the heart of Prishtina
          </h1>
          <p className="max-w-2xl text-base/7 text-primary-foreground/85 md:text-lg/8">
            Klub Invest develops modern apartments with long-term value, premium
            finishes, and transparent communication from first inquiry to
            handover.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition hover:opacity-90"
            >
              Explore Projects
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/apartments"
              className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/20 px-5 py-2.5 text-sm font-medium transition hover:bg-primary-foreground/10"
            >
              View Apartments
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-4 px-6 py-10 md:grid-cols-4">
        {data.stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-2xl border bg-card p-4 shadow-sm"
          >
            <p className="text-3xl font-semibold text-primary">{stat.value}</p>
            <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-6 px-6 py-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Featured
            </p>
            <h2 className="text-3xl font-medium tracking-tight">
              Highlighted developments
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-sm font-medium text-primary hover:opacity-75"
          >
            See all projects
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {data.featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {data.testimonials.length > 0 ? (
        <section className="mx-auto w-full max-w-7xl space-y-5 px-6 py-12">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Testimonials
            </p>
            <h2 className="text-3xl font-medium tracking-tight">
              Trusted by homeowners
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {data.testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="rounded-2xl border bg-card p-5 shadow-sm"
              >
                <p className="text-base leading-7 text-foreground/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-4 text-sm text-muted-foreground">
                  {item.author} - {item.role}
                </footer>
              </blockquote>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
