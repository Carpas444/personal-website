import { Interests, sectionNumber } from "@/constants";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section
      id="sobre"
      className="mx-auto flex max-w-page flex-wrap gap-x-16 gap-y-8 px-5 pt-28 sm:px-8 lg:px-12"
    >
      <div className="flex-[0_0_280px]">
        <SectionHeading index={sectionNumber("sobre")} title="Sobre mim" />
      </div>
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-10">
        <p className="text-xl leading-[1.6] text-soft">
          O meu nome é Afonso e sou licenciado em Engenharia Informática na Universidade do Minho. Sou de Braga e desde muito pequeno que tenho um interesse particular por computadores. Gosto de desenvolver websites como este, sobretudo a parte de front-end, embora o back-end também me interesse.
        </p>
        <div className="flex flex-col gap-4">
          <h3 className="font-mono text-[13px] uppercase tracking-[0.04em] text-dim">
            Interesses
          </h3>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-3">
            {Interests.map(({ name, icon: InterestIcon }) => (
              <li
                key={name}
                className="flex flex-col gap-3.5 rounded-[14px] border border-line bg-surface p-5"
              >
                <InterestIcon className="h-[22px] w-[22px] text-accent" />
                <span className="font-medium">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
