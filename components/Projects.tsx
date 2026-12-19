type Project = {
  title: string;
  description: string;
  tech: string[];
  href: string;
  site?: string;
};

export function Projects() {
  const projects: Project[] = [
    {
      title: "HokieEats",
      description:
        "A web application for Virginia Tech students to request or fulfill meal requests for other students from VT dining halls.",
      tech: ["Next.js", "React", "Typescript", "Tailwind CSS", "PostgreSQL"],
      href: "https://github.com/BrianMuhic/HokieEats",
    },
    {
      title: "Hindsight",
      description:
        "A daily guess-the-year game. Read a real headline, guess the year, and bet on how sure you are.",
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Cloudflare"],
      href: "https://github.com/BrianMuhic/hindsight",
      site: "https://hindsightplay.com/",
    },
    {
      title: "Pickonomics",
      description:
        "A weekly football pick'em for NFL, ACC, SEC, and Big Ten leagues, with live scores and season leaderboards.",
      tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma"],
      href: "https://github.com/BrianMuhic/Pickonomics",
      site: "https://www.pickonomics.com/",
    },
    {
      title: "SweatItOn",
      description:
        "A fitness competition where friends compare calories, miles, and pace synced from Apple Watch and Garmin through Strava.",
      tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
      href: "https://github.com/BrianMuhic/SweatItOn",
      site: "https://www.sweatiton.fit/",
    },
  ];

  return (
    <section id="projects" className="border-t border-[var(--border)] py-24 px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <li
              key={project.title}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 transition hover:border-[var(--muted)]"
            >
              <h3 className="font-medium">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {project.description}
              </p>
              <p className="mt-3 text-xs text-[var(--muted)]">
                {project.tech.join(" · ")}
              </p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                {project.site ? (
                  <a
                    href={project.site}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[var(--accent)] hover:underline"
                  >
                    Visit site →
                  </a>
                ) : null}
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[var(--accent)] hover:underline"
                >
                  View project →
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
