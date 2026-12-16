import Link from "next/link";
import {
  GithubProfile,
  Projects as ProjectList,
  sectionNumber,
  type Project,
} from "@/constants";
import { ArrowUpRightIcon } from "./Icons";
import ProjectCover from "./ProjectCover";
import ProjectLinks from "./ProjectLinks";
import SectionHeading from "./SectionHeading";

function ProjectCard({ project }: { project: Project }) {
  const detailsHref =
    project.slug && project.details ? `/projetos/${project.slug}` : undefined;

  return (
    <article className="flex flex-col overflow-hidden rounded-[18px] border border-line bg-surface">
      <div className="border-b border-line">
        <ProjectCover cover={project.cover} />
      </div>
      <div className="flex flex-1 flex-col gap-3.5 p-6">
        <p className="font-mono text-xs text-dim">{project.meta}</p>
        <h3 className="font-display text-[22px] font-semibold leading-[1.2]">
          {detailsHref ? (
            <Link href={detailsHref} className="hover:text-accent">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>
        <p className="text-[15px] text-muted">{project.text}</p>
        <ul className="flex flex-wrap gap-1.5 pt-0.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-rim px-2.5 py-1 text-xs text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
        <ProjectLinks project={project} showDetails className="mt-auto" />
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projetos"
      className="mx-auto flex max-w-page flex-col gap-10 px-5 pt-32 sm:px-8 lg:px-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading index={sectionNumber("projetos")} title="Projetos" />
        <a
          href={GithubProfile}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center gap-2 text-[15px] text-muted transition-colors hover:text-paper"
        >
          Ver tudo no GitHub
          <ArrowUpRightIcon className="h-4 w-4" />
        </a>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-6">
        {ProjectList.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
