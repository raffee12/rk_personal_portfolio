const experiences = [
  {
    period: "2022 — Present",
    role: "Senior Frontend Engineer",
    company: "Tech Innovators Inc.",
    description:
      "Leading frontend architecture for a suite of fintech products. Implemented micro-frontend architecture, reduced bundle size by 40%, and mentored a team of 5 developers.",
    technologies: ["React", "TypeScript", "Next.js", "GraphQL"],
    current: true,
  },
  {
    period: "2020 — 2022",
    role: "Frontend Engineer",
    company: "Digital Solutions Co.",
    description:
      "Built and maintained multiple React applications for enterprise clients. Introduced automated testing practices that improved code coverage to 85%.",
    technologies: ["React", "Redux", "Jest", "Cypress"],
    current: false,
  },
  {
    period: "2019 — 2020",
    role: "Junior Developer",
    company: "StartUp Labs",
    description:
      "Contributed to the development of a SaaS platform from MVP to production. Collaborated with designers to implement pixel-perfect UI components.",
    technologies: ["React", "Node.js", "MongoDB", "AWS"],
    current: false,
  },
  {
    period: "2018 — 2019",
    role: "Freelance Developer",
    company: "Self-Employed",
    description:
      "Delivered custom web solutions for small businesses and startups. Built 15+ websites and applications, handling everything from design to deployment.",
    technologies: ["JavaScript", "PHP", "WordPress", "MySQL"],
    current: false,
  },
];

export const Experience = () => {
  return (
    <section
      id="experience"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-1/3 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 sm:px-10">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl sm:mb-16">
          <span className="animate-fade-in text-sm font-medium uppercase tracking-wider text-secondary-foreground">
            Career Journey
          </span>

          <h2 className="mt-4 mb-6 animate-fade-in animation-delay-100 text-4xl font-bold text-secondary-foreground md:text-5xl">
            Experience that{" "}
            <span className="font-serif font-normal italic text-white">
              speaks volumes.
            </span>
          </h2>

          <p className="max-w-2xl animate-fade-in animation-delay-200 leading-relaxed text-muted-foreground">
            A timeline of my professional growth, from curious beginner to
            senior engineer leading teams and building products at scale.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-gradient-to-b from-primary via-primary/40 to-transparent md:left-1/2 md:-translate-x-1/2" />

          {/* Experience Items */}
          <div className="space-y-10 md:space-y-14">
            {experiences.map((exp, idx) => (
              <div
                key={exp.role}
                className="relative grid grid-cols-1 gap-6 animate-fade-in md:grid-cols-2 md:gap-12"
                style={{ animationDelay: `${(idx + 1) * 150}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[7px] top-7 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-background bg-primary shadow-[0_0_15px_rgba(139,92,246,0.7)] md:left-1/2">
                  {exp.current && (
                    <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-60" />
                  )}
                </div>

                {/* Experience Card */}
                <div
                  className={`pl-8 md:pl-0 ${
                    idx % 2 === 0
                      ? "md:pr-14 md:text-right"
                      : "md:col-start-2 md:pl-14"
                  }`}
                >
                  <div
                    className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:bg-white/[0.06] hover:shadow-[0_15px_45px_rgba(139,92,246,0.12)] sm:p-7 ${
                      exp.current ? "border-primary/30" : ""
                    }`}
                  >
                    {/* Hover Glow */}
                    <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                    {/* Current Position Label */}
                    {exp.current && (
                      <span
                        className={`mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary ${
                          idx % 2 === 0 ? "md:ml-auto" : ""
                        }`}
                      >
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                        Current Position
                      </span>
                    )}

                    {/* Period */}
                    <span className="relative text-sm font-semibold tracking-wide text-primary">
                      {exp.period}
                    </span>

                    {/* Role */}
                    <h3 className="relative mt-3 text-xl font-semibold text-secondary-foreground transition-colors duration-300 group-hover:text-primary sm:text-2xl">
                      {exp.role}
                    </h3>

                    {/* Company */}
                    <p className="relative mt-1 text-sm font-medium text-muted-foreground">
                      {exp.company}
                    </p>

                    {/* Description */}
                    <p className="relative mt-5 text-sm leading-7 text-muted-foreground">
                      {exp.description}
                    </p>

                    {/* Technologies */}
                    <div
                      className={`relative mt-5 flex flex-wrap gap-2 ${
                        idx % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Bottom Accent */}
                    <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-primary to-highlight transition-all duration-500 group-hover:w-full" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
