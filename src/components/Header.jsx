import { useEffect, useState } from "react";
import { FaGithub, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";
import { onInitialScrollDone } from "../lib/initialScroll";

const sections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const GITHUB_URL = "https://github.com/ryurukov2";
export const EMAIL = "radoslav.vy@gmail.com";

const Header = () => {
  const [active, setActive] = useState("about");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [syncHash, setSyncHash] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const mark = window.innerHeight / 3;
      let current = sections[0].id;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= mark) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const unsubscribe = onInitialScrollDone(() => {
      onScroll(); // re-read the section after the initial jump
      setSyncHash(true);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      unsubscribe();
    };
  }, []);

  // Keep the URL hash in sync with the section in view, so a refresh
  // returns to where the user actually is. The top section gets no hash.
  // Waits until the page has done its initial scroll (see lib/initialScroll.js), so
  // the hash can't be rewritten from a scroll position the page is still settling into.
  useEffect(() => {
    if (!syncHash) return;
    const hash = active === sections[0].id ? "" : `#${active}`;
    if (window.location.hash !== hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search + hash);
    }
  }, [active, syncHash]);

  const linkClass = (id) =>
    `relative px-1 py-1 text-sm font-medium transition hover:text-white ${
      active === id ? "text-accent" : "text-slate-400"
    }`;

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled || open ? "border-line bg-bg/85 backdrop-blur" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#about" className="flex items-center gap-2 font-bold text-white">
          <img src="/logo-64.png" alt="" width="32" height="32" className="h-8 w-8 rounded" />
          <span>Radoslav Yurukov</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={linkClass(id)} aria-current={active === id ? "true" : undefined}>
              {label}
            </a>
          ))}
          <span className="h-5 w-px bg-line" />
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-slate-400 hover:text-white">
            <FaGithub className="h-5 w-5" />
          </a>
          <a href={`mailto:${EMAIL}`} aria-label="Email" className="text-slate-400 hover:text-white">
            <FaEnvelope className="h-5 w-5" />
          </a>
        </nav>

        <button
          className="p-2 text-slate-300 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <FaTimes className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav className="animate-fade-in border-t border-line px-4 pb-4 md:hidden" aria-label="Mobile">
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={`block py-3 ${linkClass(id)}`}>
              {label}
            </a>
          ))}
          <div className="flex gap-5 pt-2">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-slate-400 hover:text-white">
              <FaGithub className="h-5 w-5" />
            </a>
            <a href={`mailto:${EMAIL}`} aria-label="Email" className="text-slate-400 hover:text-white">
              <FaEnvelope className="h-5 w-5" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
