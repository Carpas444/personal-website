import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";
import ProjectCover from "@/components/ProjectCover";
import ProjectLinks from "@/components/ProjectLinks";
import SectionHeading from "@/components/SectionHeading";
import { ProjectPages } from "@/constants";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return ProjectPages.map(({ slug }) => ({ slug }));
}

function findProject(slug: string) {
  return ProjectPages.find((project) => project.slug === slug);
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const project = findProject((await params).slug);

  if (!project) {
    return {};
  }

  return {
    title: `${project.title} · Afonso Carpinteiro`,
    description: project.text,
  };
}

function splitLead(text: string) {
  const index = text.indexOf(": ");

  if (index === -1 || index > 70) {
    return { lead: null, rest: text };
  }

  return { lead: text.slice(0, index), rest: text.slice(index + 2) };
}

function DetailSection({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-wrap gap-x-16 gap-y-6 pt-24">
      <div className="flex-[0_0_280px]">
        <SectionHeading index={index} title={title} />
      </div>
      <div className="min-w-0 flex-[999_1_560px]">{children}</div>
    </section>
  );
}

function DetailList({
  items,
  withLeads = false,
}: {
  items: string[];
  withLeads?: boolean;
}) {
  return (
    <ul className="border-t border-line">
      {items.map((item) => {
        const { lead, rest } = withLeads
          ? splitLead(item)
          : { lead: null, rest: item };

        return (
          <li
            key={item}
            className="border-b border-line py-5 text-[17px] leading-[1.6] text-muted"
          >
            {lead && <strong className="font-semibold text-paper">{lead}: </strong>}
            {rest}
          </li>
        );
      })}
    </ul>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = findProject((await params).slug);

  if (!project) {
    notFound();
  }

  const { details } = project;
  const otherProjects = ProjectPages.filter(({ slug }) => slug !== project.slug);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-page px-5 sm:px-8 lg:px-12">
        <Link
          href="/#projetos"
          className="inline-flex min-h-11 items-center gap-2 text-[15px] text-muted transition-colors hover:text-paper"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Todos os projetos
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-x-14 gap-y-10">
          <div className="flex min-w-0 flex-[999_1_440px] flex-col gap-5">
            <p className="font-mono text-[13px] text-dim">{project.meta}</p>
            <h1 className="font-display text-[clamp(40px,5vw,60px)] font-semibold leading-[1.05] tracking-[-0.03em]">
              {project.title}
            </h1>
            <p className="max-w-[620px] text-lg text-muted">{details.intro}</p>
            <ProjectLinks project={project} />
          </div>
          <div className="w-full max-w-[520px] flex-[1_1_420px] overflow-hidden rounded-[18px] border border-line">
            <ProjectCover cover={project.cover} />
          </div>
        </div>

        <DetailSection index="01" title="Funcionalidades">
          <DetailList items={details.features} />
        </DetailSection>

        <DetailSection index="02" title="Decisões técnicas">
          <DetailList items={details.decisions} withLeads />
        </DetailSection>

        <DetailSection index="03" title="Tecnologias">
          <ul className="flex flex-wrap gap-2 border-t border-line pt-6">
            {details.stack.map((item) => (
              <li
                key={item}
                className="rounded-[10px] bg-chip px-3.5 py-2 text-[15px]"
              >
                {item}
              </li>
            ))}
          </ul>
        </DetailSection>

        <section className="pt-28">
          <h2 className="font-mono text-[13px] uppercase tracking-[0.04em] text-dim">
            Outros projetos
          </h2>
          <ul className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-4">
            {otherProjects.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/projetos/${other.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-[14px] border border-line bg-surface px-6 py-5 transition-colors hover:border-edge"
                >
                  <span className="flex flex-col gap-1">
                    <span className="font-display text-xl font-semibold">
                      {other.title}
                    </span>
                    <span className="font-mono text-xs text-dim">{other.meta}</span>
                  </span>
                  <ArrowRightIcon className="h-5 w-5 shrink-0 text-dim transition-colors group-hover:text-accent" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
