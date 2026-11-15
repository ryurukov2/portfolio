import { useCallback, useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { useReveal } from "../hooks/useReveal";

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

  useEffect(() => {
    // no-cache: always revalidate so edits to projects.json show up on the next visit.
    fetch(DATA_URL, { cache: "no-cache" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setProjects(data.map(normalize)))
      .catch((err) => {
        console.error("Failed to load projects.json:", err);
        setError(true);
      });
  }, []);
  // The browser jumps to a URL hash (e.g. /#contact) before the cards exist, and their
  // arrival pushes the target down. Re-scroll once they've rendered.
  useEffect(() => {
    if (!projects) return;
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target && target.id !== "about") target.scrollIntoView({ behavior: "auto" });
  }, [projects]);

  const close = useCallback(() => setSelected(null), []);
  const ref = useReveal();

  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div ref={ref} className="reveal">
        <h2 className="section-title">
          Some of my <span className="text-accent">projects</span>
        </h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          Click a project to read more about how it works, try a demo, or browse the code.
        </p>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {projects?.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={() => setSelected(project)} />
          ))}
          {!projects &&
            !error &&
            [0, 1].map((i) => <div key={i} className="h-[28rem] animate-pulse rounded-2xl border border-line bg-surface" />)}
        </div>
        {error && (
          <p className="mt-6 text-slate-400">
            Projects couldn&apos;t be loaded right now. Please refresh, or see them on{" "}
            <a href="https://github.com/ryurukov2" className="text-accent underline">GitHub</a>.
          </p>
        )}
      </div>
      {selected && <ProjectModal project={selected} onClose={close} />}
    </section>
  );
};

export default Projects;
