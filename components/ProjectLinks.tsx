import Link from "next/link";
import type { Project } from "@/constants";
import { ArrowRightIcon, ArrowUpRightIcon } from "./Icons";

const linkClass =
  "flex min-h-11 items-center gap-2 text-[15px] font-medium text-accent hover:underline hover:underline-offset-4";

type ProjectLinksProps = {
  project: Project;
  showDetails?: boolean;
  className?: string;
};

export default function ProjectLinks({
  project,
  showDetails = false,
  className = "",
}: ProjectLinksProps) {
  const hasDetails = showDetails && project.slug && project.details;

  if (!hasDetails && !project.website && !project.link) {
    return null;
  }

  return (
    <div className={`flex flex-wrap gap-x-6 ${className}`}>
      {hasDetails && (
        <Link href={`/projetos/${project.slug}`} className={linkClass}>
          Ver projeto
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      )}
      {project.website && (
        <a
          href={project.website}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {new URL(project.website).hostname}
          <ArrowUpRightIcon className="h-4 w-4" />
        </a>
      )}
      {project.link && (
        <a
          href={project.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          {project.link.label}
          <ArrowUpRightIcon className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}
