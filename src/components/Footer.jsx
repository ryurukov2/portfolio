import { FaGithub, FaEnvelope } from "react-icons/fa";
import { GITHUB_URL, EMAIL } from "./Header";

const Footer = () => (
  <footer className="border-t border-line">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-6">
      <p>© {new Date().getFullYear()} Radoslav Yurukov. Built with React &amp; Tailwind.</p>
      <div className="flex gap-4">
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-white">
          <FaGithub className="h-5 w-5" />
        </a>
        <a href={`mailto:${EMAIL}`} aria-label="Email" className="hover:text-white">
          <FaEnvelope className="h-5 w-5" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
