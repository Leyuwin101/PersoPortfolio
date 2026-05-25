import { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { FiGithub, FiMenu, FiX } from "react-icons/fi";
import { navItems } from "../data/portfolioData";
import useActiveSection from "../hooks/useActiveSection";

const sectionIds = navItems.map((item) => item.href.replace("#", ""));

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  const navLink = (item) => {
    const isActive = activeSection === item.href.replace("#", "");

    return (
      <a
        key={item.href}
        href={item.href}
        onClick={() => setOpen(false)}
        className={`rounded-full px-4 py-2 text-sm font-bold transition ${
          isActive
            ? "bg-sage-800 text-white shadow-sm"
            : "text-zinc-600 hover:bg-sage-100 hover:text-zinc-950"
        }`}
      >
        {item.label}
      </a>
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-sage-200/80 bg-sage-50/85 backdrop-blur-xl">
      <div className="mx-auto flex min-h-20 w-[min(1180px,calc(100%_-_32px))] items-center justify-between gap-4">
        <a href="#home" className="text-base font-black tracking-normal text-zinc-950" aria-label="Go to home">
          Leeuwin<span className="text-sage-700">.dev</span>
        </a>

        <nav className="hidden items-center gap-1 rounded-full border border-zinc-200 bg-white/80 p-1 shadow-sm lg:flex" aria-label="Primary navigation">
          {navItems.map(navLink)}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            className="hidden h-11 w-11 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:-translate-y-0.5 hover:border-sage-300 hover:text-zinc-950 sm:grid"
            aria-label="Open GitHub profile"
          >
            <FiGithub />
          </a>
          <a
            href="#contact"
            className="hidden rounded-full bg-sage-800 px-5 py-3 text-sm font-extrabold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-sage-900 md:inline-flex"
          >
            Contact Me
          </a>
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="grid h-11 w-11 place-items-center rounded-full border border-zinc-200 bg-white text-zinc-800 shadow-sm lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <Motion.nav
            className="absolute left-4 right-4 top-full z-50 grid gap-2 rounded-2xl border border-zinc-200 bg-white p-3 shadow-soft lg:hidden"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {navItems.map(navLink)}
          </Motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
