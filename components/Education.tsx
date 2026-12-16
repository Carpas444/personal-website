import { Education as EducationList, sectionNumber } from "@/constants";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section
      id="educacao"
      className="mx-auto flex max-w-page flex-wrap gap-x-16 gap-y-8 px-5 pt-32 sm:px-8 lg:px-12"
    >
      <div className="flex-[0_0_280px]">
        <SectionHeading index={sectionNumber("educacao")} title="Educação" />
      </div>
      <ol className="min-w-0 flex-[999_1_560px] border-t border-line">
        {EducationList.map((item) => (
          <li
            key={item.degree}
            className="flex flex-wrap gap-x-8 gap-y-2 border-b border-line py-7"
          >
            <p className="flex-[0_0_150px] font-mono text-[13px] leading-[1.9] text-dim">
              {item.period}
            </p>
            <div className="flex min-w-0 flex-[999_1_360px] flex-col gap-2">
              <h3 className="font-display text-[22px] font-semibold leading-[1.25]">
                {item.degree}
              </h3>
              <p className="text-[15px] font-medium text-soft">{item.school}</p>
              <p className="pt-2 font-mono text-xs uppercase tracking-[0.04em] text-dim">
                Unidades curriculares relevantes
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {item.courses.map((course) => (
                  <li
                    key={course}
                    className="rounded-full border border-rim px-2.5 py-1 text-xs text-muted"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
