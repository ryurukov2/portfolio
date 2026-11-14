import { useCallback, useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import projectData from "../config/projectsData.json";
import { useReveal } from "../hooks/useReveal";

const projects = projectData.map((p) => ({
  ...p,
  image: new URL(`../images/${p.image}`, import.meta.url).href,
}));

const Projects = () => {
  const [selected, setSelected] = useState(null);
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
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={() => setSelected(project)} />
          ))}
        </div>
      </div>
      {selected && <ProjectModal project={selected} onClose={close} />}
    </section>
  );
};

export default Projects;
