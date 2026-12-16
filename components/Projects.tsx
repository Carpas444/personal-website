import { Fragment } from "react";
import {
  GithubProfile,
  Projects as ProjectList,
  sectionNumber,
  type Project,
} from "@/constants";
import { ArrowUpRightIcon, CheckIcon, SearchIcon } from "./Icons";
import SectionHeading from "./SectionHeading";

type Bucket = "idle" | "active" | "filled" | "empty";

const hashRows: Bucket[][] = [
  ["idle", "idle"],
  ["active", "active", "filled"],
  ["empty"],
  ["idle"],
];

const bucketStyles: Record<Bucket, string> = {
  idle: "border-faint",
  active: "border-accent",
  filled: "border-accent bg-accent",
  empty: "border-dashed border-edge",
};

function HashCover() {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[16/10] items-center justify-center border-b border-line bg-well p-7 font-mono text-xs text-ghost"
    >
      <div className="flex flex-col gap-2.5">
        {hashRows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex items-center gap-2">
            <span className="w-[18px]">{rowIndex}</span>
            {row.map((bucket, bucketIndex) => (
              <Fragment key={bucketIndex}>
                {bucketIndex > 0 && (
                  <span className={bucket === "idle" ? undefined : "text-accent"}>
                    →
                  </span>
                )}
                <span
                  className={`h-5 w-[34px] rounded-[5px] border ${bucketStyles[bucket]}`}
                />
              </Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function BrowserCover() {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[16/10] border-b border-line bg-well px-7 py-6"
    >
      <div className="flex flex-1 flex-col overflow-hidden rounded-[10px] border border-edge bg-ink">
        <div className="flex h-[22px] items-center gap-[5px] border-b border-edge px-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-faint" />
          <span className="h-1.5 w-1.5 rounded-full bg-faint" />
          <span className="h-1.5 w-1.5 rounded-full bg-faint" />
        </div>
        <div className="flex flex-1 flex-col justify-center gap-2 p-4">
          <span className="h-3 w-[58%] rounded-[3px] bg-paper" />
          <span className="h-3 w-[42%] rounded-[3px] bg-[#4A4F5C]" />
          <span className="mt-1 h-[5px] w-[76%] rounded-[3px] bg-edge" />
          <span className="h-[5px] w-[64%] rounded-[3px] bg-edge" />
          <span className="mt-1.5 h-3.5 w-[52px] rounded-full bg-accent" />
        </div>
      </div>
    </div>
  );
}

const foundItems = [false, true, false];

function FoundCover() {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[16/10] flex-col justify-center gap-3 border-b border-line bg-well px-7 py-6"
    >
      <div className="flex h-8 shrink-0 items-center gap-2 rounded-full border border-edge bg-ink px-3">
        <SearchIcon className="h-3.5 w-3.5 text-ghost" />
        <span className="h-[5px] w-24 rounded-[3px] bg-edge" />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {foundItems.map((highlighted, index) => (
          <div
            key={index}
            className={`flex flex-col gap-2 rounded-[10px] border bg-ink p-2 ${highlighted ? "border-accent" : "border-edge"}`}
          >
            <span
              className={`aspect-square rounded-md ${highlighted ? "bg-accent/25" : "bg-chip"}`}
            />
            <span className="h-[5px] w-3/4 rounded-[3px] bg-faint" />
            <span className="h-[5px] w-1/2 rounded-[3px] bg-edge" />
          </div>
        ))}
      </div>
    </div>
  );
}

const jobCards = [false, true, false];

function PhoneCover() {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[16/10] justify-center overflow-hidden border-b border-line bg-well px-7 pt-6"
    >
      <div className="flex w-[46%] min-w-[150px] max-w-[210px] flex-col gap-2 overflow-hidden rounded-t-[22px] border border-b-0 border-edge bg-ink px-3 pt-3">
        <span className="mx-auto h-1 w-10 shrink-0 rounded-full bg-faint" />
        {jobCards.map((highlighted, index) => (
          <div
            key={index}
            className={`flex shrink-0 flex-col gap-1.5 rounded-lg border p-2 ${highlighted ? "border-accent" : "border-edge"}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="h-[5px] w-3/5 rounded-[3px] bg-paper" />
              <span className="flex h-3 w-3 items-center justify-center rounded-full bg-accent">
                <CheckIcon className="h-2 w-2 text-ink" />
              </span>
            </div>
            <span className="h-1 w-2/5 rounded-[3px] bg-faint" />
            {highlighted ? (
              <span className="mt-0.5 h-3 w-14 rounded-full bg-accent" />
            ) : (
              <div className="mt-0.5 flex gap-1">
                <span className="h-3 w-8 rounded-full border border-faint" />
                <span className="h-3 w-6 rounded-full border border-faint" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function RoadCover() {
  return (
    <div
      aria-hidden="true"
      className="relative aspect-[16/10] overflow-hidden border-b border-line bg-well"
    >
      <div className="absolute -inset-x-[15%] top-1/2 flex h-[46%] -translate-y-1/2 -rotate-[10deg] flex-col">
        <span className="h-[16%] bg-chip" />
        <div className="relative flex-1 bg-[#1A1D25]">
          <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-faint" />
          <div className="absolute inset-x-[24%] top-1/2 flex -translate-y-1/2 justify-between">
            {[0, 1, 2].map((node) => (
              <span
                key={node}
                className="h-2.5 w-2.5 rounded-full border-2 border-accent bg-ink"
              />
            ))}
          </div>
        </div>
        <span className="h-[14%] bg-accent/40" />
        <span className="h-[16%] bg-chip" />
      </div>
    </div>
  );
}

const covers: Record<Project["cover"], () => React.JSX.Element> = {
  hash: HashCover,
  browser: BrowserCover,
  found: FoundCover,
  phone: PhoneCover,
  road: RoadCover,
};

function ProjectCard({ project }: { project: Project }) {
  const Cover = covers[project.cover];

  return (
    <article className="flex flex-col overflow-hidden rounded-[18px] border border-line bg-surface">
      <Cover />
      <div className="flex flex-1 flex-col gap-3.5 p-6">
        <p className="font-mono text-xs text-dim">{project.meta}</p>
        <h3 className="font-display text-[22px] font-semibold leading-[1.2]">
          {project.title}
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
        {(project.website || project.link) && (
          <div className="mt-auto flex flex-wrap gap-x-6">
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center gap-2 text-[15px] font-medium text-accent hover:underline hover:underline-offset-4"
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
                className="flex min-h-11 items-center gap-2 text-[15px] font-medium text-accent hover:underline hover:underline-offset-4"
              >
                {project.link.label}
                <ArrowUpRightIcon className="h-4 w-4" />
              </a>
            )}
          </div>
        )}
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
