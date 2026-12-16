import { useEffect, useRef } from "react";
import { FaGithub, FaExternalLinkAlt, FaTimes, FaLock } from "react-icons/fa";
import TechBadge from "./TechBadge";

const ProjectModal = ({ project, onClose, returnFocus }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const opener = returnFocus?.current;
    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll("a[href], button, [tabindex]:not([tabindex='-1'])");
        if (!focusables.length) return;
        // Focus starts on the dialog itself; wrap from there too.
        const onDialog = document.activeElement === dialogRef.current;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || onDialog)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      (opener ?? previouslyFocused)?.focus?.();
    };
  }, [onClose, returnFocus]);

  const { title, image, extendedSummary, exampleData, hostedOn, technologies, liveLink, repos } = project;

  return (
    <div
      className="fixed inset-0 z-50 flex animate-fade-in items-stretch justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        tabIndex={-1}
        className="relative flex h-full w-full animate-sheet-in flex-col overflow-hidden bg-surface shadow-2xl focus:outline-none sm:h-auto sm:max-h-[92vh] sm:max-w-3xl sm:animate-pop-in sm:rounded-2xl sm:border sm:border-line 2xl:max-w-5xl"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2 text-slate-200 transition hover:bg-black/80 hover:text-white"
        >
          <FaTimes className="h-4 w-4" />
        </button>

        <div className="flex-1 overflow-y-auto">
          {image && <img src={image} alt={`${title} screenshot`} decoding="async" className="max-h-[50vh] w-full border-b border-line bg-surface-2 object-contain" />}
          <div className="space-y-6 p-5 sm:p-8">
            <h2 id="project-modal-title" className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>

            <div className="flex flex-wrap gap-2">
              {technologies.map((t) => (
                <TechBadge key={t} name={t} />
              ))}
            </div>

            <p className="leading-relaxed text-slate-300">{extendedSummary}</p>

            {exampleData && (
              <div className="rounded-xl border border-accent/30 bg-accent/5 p-4">
                <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-accent">Try it out</h3>
                <p className="break-words text-sm leading-relaxed text-slate-300">{exampleData}</p>
              </div>
            )}

            {hostedOn && (
              <div>
                <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-slate-400">Hosted on</h3>
                <p className="text-slate-300">{hostedOn}</p>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 border-t border-line bg-surface p-4 sm:px-8">
          {liveLink && (
            <a href={liveLink} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <FaExternalLinkAlt className="h-3.5 w-3.5" /> {project.liveLabel ?? "View live"}
            </a>
          )}
          {repos.map((r) => (
            <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <FaGithub /> {r.label === "Code" ? "Source code" : `${r.label} repo`}
            </a>
          ))}
          {repos.length === 0 && project.sourceNote && (
            <span className="inline-flex items-center gap-2 px-2 text-sm text-slate-400">
              <FaLock className="h-3.5 w-3.5" /> {project.sourceNote}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;
