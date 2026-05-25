import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { FiGithub, FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#certificates", label: "Certificates" },
  { href: "#contact", label: "Contact" },
];

const TopBar = () => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const renderNavLink = (item) => {
    const isActive = activeSection === item.href.replace("#", "");

    return (
      <a
        key={item.href}
        className={isActive ? "active" : ""}
        href={item.href}
        onClick={() => setOpen(false)}
      >
        {item.label}
      </a>
    );
  };

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="logo" href="#about" aria-label="Go to home section">
          Leeuwin<span>DEV</span>
        </a>

        <nav className="nav" aria-label="Primary navigation">
          {navItems.map(renderNavLink)}
        </nav>

        <div className="actions">
          <a
            className="icon"
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Open GitHub profile"
          >
            <FiGithub />
          </a>
          <a className="hire-btn" href="#contact">
            Hire Me
          </a>
          <button
            className="menu-btn"
            onClick={() => setOpen((current) => !current)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <Motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
          >
            {navItems.map(renderNavLink)}
          </Motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default TopBar;
