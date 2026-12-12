const CodeIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6"
  >
    <path d="m16 18 6-6-6-6M8 6l-6 6 6 6M14 4l-4 16" />
  </svg>
);

const RocketIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6"
  >
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.07 2.07 0 0 0-2.91-.09Z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6.05 11a22 22 0 0 1-3.95 2Z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>
);

const UsersIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6"
  >
    <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="10" cy="7" r="4" />
    <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const LightbulbIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6"
  >
    <path d="M9 18h6M10 22h4M8 14.5a6 6 0 1 1 8 0c-.8.7-1 1.5-1 2.5h-6c0-1-.2-1.8-1-2.5Z" />
  </svg>
);

// About section highlights
const highlights = [
  {
    icon: CodeIcon,
    number: "01",
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that is easy to understand and built to last.",
  },
  {
    icon: RocketIcon,
    number: "02",
    title: "Performance",
    description:
      "Creating fast, responsive applications with smooth and enjoyable user experiences.",
  },
  {
    icon: UsersIcon,
    number: "03",
    title: "Collaboration",
    description:
      "Working with others, sharing ideas, and turning creative concepts into reality.",
  },
  {
    icon: LightbulbIcon,
    number: "04",
    title: "Innovation",
    description:
      "Exploring modern technologies and finding smarter ways to solve problems.",
  },
];

export const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-primary/10 blur-[120px]" />

      {/* Main Container - Aligned With Navbar */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 sm:px-10">
        {/* Section Heading */}
        <div className="mb-14 text-center animate-fade-in">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Get to know me
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            A little about{" "}
            <span className="font-serif font-normal italic text-primary">
              myself.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-muted-foreground">
            The person behind the code, the ideas, and the experiences.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 xl:gap-16">
          {/* LEFT COLUMN - About Me */}
          <div className="min-w-0 animate-fade-in animation-delay-100">
            <h3 className="mb-7 text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
              Building the future,
              <span className="font-serif font-normal italic text-primary">
                {" "}
                one component at a time.
              </span>
            </h3>

            {/* Description */}
            <div className="space-y-5 text-base leading-8 text-muted-foreground">
              <p>
                I'm a passionate software engineer with over 5 years of
                experience crafting digital products that make a difference. My
                journey started with a curiosity for how things work on the web,
                and it has evolved into a deep expertise in modern frontend
                technologies.
              </p>

              <p>
                I specialize in React, Next.js, and TypeScript, building
                everything from sleek landing pages to complex enterprise
                applications. My approach combines technical excellence with a
                keen eye for design and user experience.
              </p>

              <p>
                When I'm not coding, you'll find me exploring new technologies,
                contributing to open-source projects, or sharing knowledge with
                the developer community.
              </p>
            </div>

            {/* Quote Card */}
            <div className="relative mt-9 overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 to-transparent p-6 sm:p-7">
              <span className="absolute -right-2 -top-8 font-serif text-9xl text-primary/10">
                "
              </span>

              <div className="relative z-10">
                <div className="mb-4 text-3xl font-serif text-primary">“</div>

                <p className="text-base font-medium italic leading-8 text-foreground sm:text-lg">
                  My mission is to create digital experiences that are not just
                  functional, but truly delightful — products that users love to
                  use and developers love to maintain.
                </p>

                <div className="mt-5 h-1 w-12 rounded-full bg-primary" />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Highlight Cards */}
          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((item, idx) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group relative min-h-[220px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-primary/[0.06] animate-fade-in"
                  style={{
                    animationDelay: `${(idx + 1) * 100}ms`,
                  }}
                >
                  {/* Card Number */}
                  <span className="absolute right-5 top-5 text-sm font-semibold tracking-widest text-primary/40">
                    {item.number}
                  </span>

                  {/* Card Icon */}
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
                    <Icon />
                  </div>

                  {/* Card Title */}
                  <h4 className="mb-3 text-lg font-semibold text-foreground">
                    {item.title}
                  </h4>

                  {/* Card Description */}
                  <p className="text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>

                  {/* Bottom Hover Accent */}
                  <div className="absolute bottom-0 left-6 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-12" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
