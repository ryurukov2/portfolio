import { FaGithub } from "react-icons/fa";
import { GITHUB_URL } from "./Header";

const Hero = () => (
  <section id="about" className="relative overflow-hidden">
    <div className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
    <div className="relative mx-auto max-w-6xl px-4 pb-8 pt-20 sm:px-6 sm:pb-12 sm:pt-28">
      <p className="mb-4 font-semibold text-accent">Hi! I&apos;m</p>
      <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl">Radoslav Yurukov</h1>
      <p className="mt-3 text-xl font-medium text-slate-400 sm:text-2xl">Software engineer · Embedded C &amp; web</p>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
        I&apos;m a software engineer currently working in embedded systems, writing C close to the
        hardware. Before that I built full-stack web apps in Clojure and ClojureScript, with re-frame
        and React on the frontend. I also write some Go, and I still build React projects in my spare
        time. A few of them are below.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <a href="#projects" className="btn-primary px-5 py-3">View projects</a>
        <a href="#contact" className="btn-ghost px-5 py-3">Get in touch</a>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn-ghost px-5 py-3">
          <FaGithub /> GitHub
        </a>
      </div>
    </div>
  </section>
);

export default Hero;
