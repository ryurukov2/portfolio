import { FaGithub, FaExternalLinkAlt, FaLock } from "react-icons/fa";
import { useEffect, useRef, useState } from "react";
import TechBadge from "./TechBadge";

// Touch screens have no hover, so a tap plays the hover lift briefly before the modal opens.
const TAP_DELAY = 180;

const ProjectCard = ({ project, onOpen }) => {
  const { title, summary, technologies, repos, liveLink, image } = project;
  const [pressed, setPressed] = useState(false);
  const pointerType = useRef("mouse");
  const timer = useRef(null);
  const titleRef = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const open = () => {
    if (pointerType.current !== "touch") return onOpen(titleRef.current);
    setPressed(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setPressed(false);
      onOpen(titleRef.current);
    }, TAP_DELAY);
  };

  return (
    <article
      className={`group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-slate-500 hover:shadow-2xl hover:shadow-black/40 ${pressed ? "is-pressed -translate-y-1 border-slate-500 shadow-2xl shadow-black/40" : ""}`}
      onPointerDown={(e) => (pointerType.current = e.pointerType)}
      onClick={open}
    >
      <div className="aspect-video overflow-hidden border-b border-line bg-surface-2">
        {image && <img
          src={image}
          alt={`${title} screenshot`}
          loading="lazy"
          decoding="async"
          width="1280"
          height="720"
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105 group-[.is-pressed]:scale-105"
        />}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-white">
          <button
            ref={titleRef}
            type="button"
            className="text-left focus:outline-none focus-visible:underline"
            onClick={(e) => {
              e.stopPropagation();
              open();
            }}
          >
            {title}
          </button>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {technologies.map((t) => (
            <TechBadge key={t} name={t} />
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
          <span className="text-sm font-medium text-accent">View details →</span>
          <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
            {repos.length === 0 && project.sourceNote && (
              <span className="mr-1 inline-flex items-center gap-1.5 px-2 py-1.5 text-xs text-slate-500" title={project.sourceNote}>
                <FaLock className="h-3 w-3" /> Private source
              </span>
            )}
            {repos.map((r) => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`${r.label} repository`}
                aria-label={`${title} ${r.label} repository`}
                className="inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-medium text-slate-400 transition hover:bg-surface-2 hover:text-white"
              >
                <FaGithub className="h-4 w-4" />
                {r.label}
              </a>
            ))}
            {liveLink && <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              title={project.liveLabel ?? "Live project"}
              aria-label={`${title}: ${project.liveLabel ?? "live"}`}
              className="rounded-md p-2 text-slate-400 transition hover:bg-surface-2 hover:text-white"
            >
              <FaExternalLinkAlt className="h-4 w-4" />
            </a>}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
