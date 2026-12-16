import { Skills as SkillGroups, sectionNumber } from "@/constants";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section
      id="competencias"
      className="mx-auto flex max-w-page flex-wrap gap-x-16 gap-y-8 px-5 pt-32 sm:px-8 lg:px-12"
    >
      <div className="flex-[0_0_280px]">
        <SectionHeading index={sectionNumber("competencias")} title="Competências" />
      </div>
      <div className="min-w-0 flex-[999_1_560px] border-t border-line">
        {SkillGroups.map((group) => (
          <div
            key={group.group}
            className="flex flex-wrap gap-x-8 gap-y-3 border-b border-line py-6"
          >
            <h3 className="flex-[0_0_150px] font-mono text-[13px] uppercase leading-[2.6] tracking-[0.04em] text-dim">
              {group.group}
            </h3>
            <ul className="flex min-w-0 flex-[999_1_360px] flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-[10px] bg-chip px-3.5 py-2 text-[15px]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
