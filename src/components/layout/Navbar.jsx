import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useActiveSection } from "../../hooks/useActiveSection.js";
import { Sparkle } from "../ui/Glyphs.jsx";
import { profile } from "../../data/portfolio.js";
import { cn, easeOut } from "../../lib/utils.js";

const LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
];
const SECTION_IDS = ["home", ...LINKS.map((l) => l.id)];

export default function Navbar() {
  const active = useActiveSection(SECTION_IDS);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: stop the page scrolling behind it,
  // and let Escape close it.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4">
      <nav
        aria-label="Main"
        className={cn(
          "relative z-10 mx-auto flex max-w-5xl items-center justify-between rounded-full py-2 pl-5 pr-2 transition-all duration-500",
          scrolled || open
            ? "glass bg-paper/60 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]"
            : "border border-transparent",
        )}
      >
        <a href="#home" className="flex items-center gap-1.5 font-wide text-lg" onClick={() => setOpen(false)}>
          <span aria-hidden="true">{profile.initials}</span>
          <Sparkle className="size-3.5 text-volt" />
          <span className="sr-only">{profile.name}, back to top</span>
        </a>

        <ul className="hidden items-center gap-0.5 md:flex">
          {LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative block rounded-full px-4 py-2 text-sm transition-colors duration-200",
                    isActive ? "text-fg" : "text-muted hover:text-fg",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/[0.08] ring-1 ring-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <a
          href="#contact"
          className="hidden items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-white md:inline-flex"
        >
          Let's talk <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="glass grid size-11 place-items-center rounded-full md:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 flex flex-col justify-center bg-paper/95 px-6 backdrop-blur-xl md:hidden"
          >
            <ul className="space-y-1">
              {LINKS.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.5, ease: easeOut }}
                >
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-baseline gap-4 py-2 font-wide text-[clamp(2.2rem,11vw,3.5rem)] uppercase",
                      active === link.id ? "text-fg" : "text-muted",
                    )}
                  >
                    <span className="font-mono text-xs font-normal text-volt-soft">0{i + 1}</span>
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
