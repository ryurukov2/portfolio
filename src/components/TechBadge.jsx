import { techIcons } from "../config/techIcons";

const TechBadge = ({ name }) => {
  const Icon = techIcons[name];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-2.5 py-1 text-xs font-medium text-slate-300">
      {Icon && <Icon className="h-3.5 w-3.5" />}
      {name}
    </span>
  );
};

export default TechBadge;
