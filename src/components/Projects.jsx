import { useCallback, useEffect, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { useReveal } from "../hooks/useReveal";
import { finishInitialScroll } from "../lib/initialScroll";

// Loaded at runtime from public/projects.json (served as /projects.json), so links,
// text and screenshots in public/images/ can be changed on the server without a rebuild.
const DATA_URL = `${import.meta.env.BASE_URL}projects.json`;
const IMAGE_BASE = `${import.meta.env.BASE_URL}images/`;

const isAbsolute = (src) => /^(https?:)?\/\//.test(src) || src.startsWith("/");

// projects.json is edited by hand, so tolerate missing optional fields.
const normalize = (p, i) => ({
  ...p,
  id: p.id ?? i,
  technologies: p.technologies ?? [],
  repos: p.repos ?? [],
  image: p.image ? (isAbsolute(p.image) ? p.image : IMAGE_BASE + p.image) : undefined,
});

const Projects = () => {
  const [projects, setProjects] = useState(null);
  const [error, setError] = useState(false);
  const [selected, setSelected] = useState(null);

  const load = useCallback(() => {
    setError(false);
    // no-cache: always revalidate so edits to projects.json show up on the next visit.
    fetch(DATA_URL, { cache: "no-cache" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      // a half-edited entry without a title would render as an empty card: skip it
      .then((data) => setProjects(data.filter((p) => p?.title).map(normalize)))
      .catch((err) => {
        console.error("Failed to load projects.json:", err);
        setError(true);
      });
  }, []);
  useEffect(load, [load]);
  // Once the cards are in (or failed to load), the page has its final height:
  // scroll to the section from the URL the page was opened with. See lib/initialScroll.js.
  useEffect(() => {
    if (projects || error) finishInitialScroll();
  }, [projects, error]);

  // The card's title button that opened the modal gets focus back when it closes.
  const opener = useRef(null);
  const open = (project, el) => {
    opener.current = el;
    setSelected(project);
  };
  const close = useCallback(() => setSelected(null), []);
  const ref = useReveal();

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6">
      <div ref={ref} className="reveal">
        <h2 className="section-title">
          Some of my <span className="text-accent">projects</span>
        </h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          Click a project to read more about how it works, try a demo, or browse the code.
        </p>
        <div className="project-grid mt-12">
          {projects?.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={(el) => open(project, el)} />
          ))}
          {!projects &&
            !error &&
            [0, 1].map((i) => <div key={i} className="h-[28rem] animate-pulse rounded-2xl border border-line bg-surface" />)}
        </div>
        {error && (
          <p className="mt-6 text-slate-400">
            Projects couldn&apos;t be loaded right now.{" "}
            <button type="button" onClick={load} className="text-accent underline">
              Try again
            </button>
            , or see them on <a href="https://github.com/ryurukov2" className="text-accent underline">GitHub</a>.
          </p>
        )}
      </div>
      {selected && <ProjectModal project={selected} onClose={close} returnFocus={opener} />}
    </section>
  );
};

export default Projects;
