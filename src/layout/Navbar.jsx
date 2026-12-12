import { useEffect, useState } from "react";
import { Button } from "../components/Button";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Testimonials" },
];

const ArrowUpRight = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M7 7h10v10" />
  </svg>
);

const MenuIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

const CloseIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  >
    <path d="m18 6-12 12M6 6l12 12" />
  </svg>
);

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("keydown", handleKeyDown);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close mobile menu
  const closeMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Smooth scroll to contact section
  const handleContact = () => {
    closeMenu();

    document.getElementById("contact")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      {/* Navbar Container - Matches About Section */}
      <nav
        className={`
          mx-auto w-full max-w-[1400px]
          rounded-2xl
          border border-white/10
          transition-all duration-300 ease-in-out
          ${
            isScrolled
              ? "bg-[#100D1C]/95 shadow-xl shadow-purple-950/20 backdrop-blur-2xl"
              : "bg-[#100D1C]/75 backdrop-blur-xl"
          }
        `}
      >
        {/* Navbar Inner Content */}
        <div className="flex items-center justify-between px-6 py-3 sm:px-10 md:py-4">
          {/* Logo */}
          <a
            href="#"
            onClick={closeMenu}
            aria-label="Rafiza Kanak - Home"
            className="text-2xl font-bold tracking-tight text-white transition-all duration-300 hover:opacity-80"
          >
            RK<span className="text-primary">.</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="
                  rounded-full px-4 py-2
                  text-sm font-medium text-white/80
                  transition-all duration-300
                  hover:bg-white/5
                  hover:text-primary
                "
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Contact Button */}
          <div className="hidden md:block">
            <Button onClick={handleContact}>
              <span className="flex items-center gap-2">
                Let's Talk
                <ArrowUpRight />
              </span>
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="
              rounded-lg p-2
              text-white
              transition-all duration-300
              hover:bg-white/10
              hover:text-primary
              md:hidden
            "
          >
            {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="
              border-t border-white/10
              px-6 py-5
              animate-fade-in
              md:hidden
            "
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="
                    flex items-center justify-between
                    rounded-xl px-4 py-3
                    text-sm font-medium text-white/85
                    transition-all duration-300
                    hover:bg-white/5
                    hover:text-primary
                  "
                >
                  {link.label}
                  <ArrowUpRight />
                </a>
              ))}

              {/* Mobile Contact Button */}
              <div className="pt-3">
                <Button onClick={handleContact}>
                  <span className="flex items-center justify-center gap-2">
                    Let's Talk
                    <ArrowUpRight />
                  </span>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
