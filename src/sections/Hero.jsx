import { Button } from "../components/Button";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

// Skills
const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "GraphQL",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "AWS",
  "Vercel",
  "Tailwind CSS",
  "Prisma",
  "Jest",
  "Cypress",
  "Figma",
  "Git",
  "GitHub Actions",
];

// Consistent decorative dots
const dots = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 53 + 19) % 100}%`,
  duration: `${15 + (i % 10) * 2}s`,
  delay: `${(i % 6) * 0.7}s`,
}));

// Arrow Icon
const ArrowRight = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

// Download Icon
const Download = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="m7 10 5 5 5-5" />
    <path d="M12 15V3" />
  </svg>
);

// Scroll Icon
const ChevronDown = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

// GitHub Icon
const GithubIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.02-.7.08-.69.08-.69 1.12.08 1.72 1.15 1.72 1.15 1 1.72 2.63 1.22 3.27.93.1-.72.39-1.22.71-1.5-2.48-.28-5.08-1.24-5.08-5.53 0-1.22.44-2.22 1.15-3-.12-.29-.5-1.43.11-2.98 0 0 .94-.3 3.08 1.14a10.7 10.7 0 0 1 5.6 0c2.14-1.44 3.08-1.14 3.08-1.14.61 1.55.23 2.69.11 2.98.72.78 1.15 1.78 1.15 3 0 4.3-2.6 5.25-5.09 5.52.4.35.76 1.04.76 2.1v3.06c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
  </svg>
);

// LinkedIn Icon
const LinkedinIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20.45 2H3.55C2.7 2 2 2.68 2 3.52v16.96c0 .84.7 1.52 1.55 1.52h16.9c.85 0 1.55-.68 1.55-1.52V3.52c0-.84-.7-1.52-1.55-1.52ZM8 18H5V9h3v9ZM6.5 7.77a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 18h-3v-4.38c0-1.04-.02-2.38-1.45-2.38-1.45 0-1.67 1.13-1.67 2.3V18h-3V9h2.88v1.23h.04c.4-.7 1.37-1.45 2.82-1.45C18.64 8.78 19 10.64 19 13v5Z" />
  </svg>
);

// Twitter / X Icon
const TwitterIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M22 5.92a8.2 8.2 0 0 1-2.36.65 4.12 4.12 0 0 0 1.8-2.27 8.2 8.2 0 0 1-2.6.99 4.1 4.1 0 0 0-7 3.74 11.65 11.65 0 0 1-8.46-4.29 4.1 4.1 0 0 0 1.27 5.48 4.08 4.08 0 0 1-1.86-.51v.05a4.1 4.1 0 0 0 3.29 4.02 4.1 4.1 0 0 1-1.85.07 4.11 4.11 0 0 0 3.83 2.85A8.24 8.24 0 0 1 2 18.4a11.62 11.62 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.68l-.01-.53A8.35 8.35 0 0 0 22 5.92Z" />
  </svg>
);

// Social Links
const socialLinks = [
  { icon: GithubIcon, href: "#", label: "GitHub" },
  { icon: LinkedinIcon, href: "#", label: "LinkedIn" },
  { icon: TwitterIcon, href: "#", label: "Twitter" },
];

export const Hero = () => {
  // Contact scroll
  const handleContact = () => {
    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden pt-28 sm:pt-32"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {dots.map((dot) => (
          <span
            key={dot.id}
            className="absolute h-1.5 w-1.5 rounded-full opacity-40"
            style={{
              backgroundColor: "#A78BFA",
              left: dot.left,
              top: dot.top,
              animation: `slow-drift ${dot.duration} ease-in-out infinite`,
              animationDelay: dot.delay,
            }}
          />
        ))}
      </div>

      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-primary/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-primary/10 blur-[140px]" />

      {/* Main Container - Same Width as Navbar and About */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pb-20 pt-10 sm:px-10 sm:pb-24 lg:pb-28">
        {/* Hero Content */}
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 xl:gap-16">
          {/* Left Column */}
          <div className="min-w-0">
            {/* Introduction Badge */}
            <div className="mb-7 animate-fade-in">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold tracking-wide text-primary sm:text-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                Software Developer • Frontend Specialist
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl xl:text-[5.2rem]">
              <span className="animate-fade-in">
                Crafting <span className="text-primary glow-text">digital</span>
              </span>

              <span className="block animate-fade-in animation-delay-100">
                experiences with
              </span>

              <span className="mt-1 block font-serif font-normal italic text-white animate-fade-in animation-delay-200">
                precision.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:mt-8 sm:text-lg">
              Hi, I'm{" "}
              <span className="font-semibold text-foreground">
                Rafiza Kanak
              </span>{" "}
              — a software developer passionate about React, Next.js, and
              TypeScript. I enjoy creating modern, responsive, and user-friendly
              web experiences.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4 animate-fade-in animation-delay-300">
              <Button size="lg" onClick={handleContact}>
                <span className="flex items-center gap-3">
                  Contact Me
                  <ArrowRight />
                </span>
              </Button>

              <AnimatedBorderButton>
                <span className="flex items-center gap-3">
                  <Download />
                  Download CV
                </span>
              </AnimatedBorderButton>
            </div>

            {/* Social Links */}
            <div className="mt-9 flex flex-wrap items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">Follow me:</span>

              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="rounded-full border border-white/10 bg-white/5 p-3 text-muted-foreground transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column - Profile Card */}
          <div className="relative mx-auto w-full max-w-[390px] animate-fade-in animation-delay-300 lg:ml-auto">
            {/* Profile Glow */}
            <div className="absolute -inset-5 rounded-[2rem] bg-primary/20 blur-3xl" />

            {/* Main Profile Card */}
            <div className="relative rounded-3xl border border-white/10 bg-white/[0.06] p-2 shadow-2xl shadow-purple-950/30 backdrop-blur-xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.3rem] bg-gradient-to-br from-[#35245c] via-[#211832] to-[#100D1C]">
                {/* Fallback */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-8xl font-bold tracking-tighter text-white/15">
                    RK.
                  </span>
                </div>

                {/* Profile Image */}
                <img
                  src="/profile-photo.jpg"
                  alt="Rafiza Kanak"
                  className="absolute inset-0 h-full w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#100D1C]/50 via-transparent to-transparent" />
              </div>

              {/* Profile Badge */}
              <div className="absolute -left-4 top-8 rounded-2xl border border-white/10 bg-[#211832]/95 px-5 py-4 shadow-xl backdrop-blur-xl sm:-left-7">
                <div className="text-xl font-bold text-primary">RK.</div>

                <div className="text-xs text-muted-foreground">Developer</div>
              </div>

              {/* Availability Badge */}
              <div className="absolute -bottom-5 right-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#211832]/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:-right-6">
                <span className="h-3 w-3 rounded-full bg-green-500 shadow-[0_0_12px_rgba(34,197,94,0.7)]" />

                <span className="text-sm font-medium text-white">
                  Open to opportunities
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-24 animate-fade-in animation-delay-600 sm:mt-28">
          <p className="mb-6 text-center text-sm font-medium tracking-wide text-muted-foreground">
            TECHNOLOGIES I WORK WITH
          </p>

          <div className="relative overflow-hidden">
            {/* Left Gradient */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-32" />

            {/* Right Gradient */}
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-32" />

            {/* Marquee */}
            <div className="flex w-max animate-marquee">
              {[...skills, ...skills].map((skill, index) => (
                <div
                  key={`${skill}-${index}`}
                  className="shrink-0 px-5 py-3 sm:px-8"
                >
                  <span className="whitespace-nowrap text-base font-semibold text-muted-foreground/50 transition-colors hover:text-primary sm:text-lg">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-primary sm:flex"
      >
        <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>

        <ChevronDown />
      </a>
    </section>
  );
};
