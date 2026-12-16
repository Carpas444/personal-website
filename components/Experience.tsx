import { sectionNumber, type ExperienceItem } from "@/constants";
import SectionHeading from "./SectionHeading";

type ExperienceProps = {
  id: string;
  title: string;
  items: ExperienceItem[];
};

const monthNames = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];

function formatMonth(value: string, withYear = true) {
  const [year, month] = value.split("-");
  const name = monthNames[Number(month) - 1];
  return withYear ? `${name} ${year}` : name;
}

function formatPeriod({ start, end, current }: ExperienceItem) {
  if (current) {
    return `${formatMonth(start)} — atual`;
  }
  if (!end || end === start) {
    return formatMonth(start);
  }
  const sameYear = start.slice(0, 4) === end.slice(0, 4);
  return `${formatMonth(start, !sameYear)} — ${formatMonth(end)}`;
}

export default function Experience({ id, title, items }: ExperienceProps) {
  if (items.length === 0) {
    return null;
  }

  const sortedItems = [...items].sort((a, b) => b.start.localeCompare(a.start));

  return (
    <section
      id={id}
      className="mx-auto flex max-w-page flex-wrap gap-x-16 gap-y-8 px-5 pt-32 sm:px-8 lg:px-12"
    >
      <div className="flex-[0_0_280px]">
        <SectionHeading index={sectionNumber(id)} title={title} />
      </div>
      <ol className="min-w-0 flex-[999_1_560px] border-t border-line">
        {sortedItems.map((item) => (
          <li
            key={item.role}
            className="flex flex-wrap gap-x-8 gap-y-2 border-b border-line py-7"
          >
            <p className="flex-[0_0_150px] font-mono text-[13px] leading-[1.9] text-dim">
              {formatPeriod(item)}
            </p>
            <div className="flex min-w-0 flex-[999_1_360px] flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <h3 className="font-display text-[22px] font-semibold leading-[1.25]">
                  {item.role}
                </h3>
                <span className="flex items-center gap-2 rounded-full border border-rim px-3 py-1 text-xs text-soft">
                  {item.current && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  )}
                  {item.current ? `${item.type} · Atual` : item.type}
                </span>
              </div>
              {item.organization && (
                <p className="text-[15px] font-medium text-soft">
                  {item.organization}
                </p>
              )}
              <p className="text-[15px] text-muted">{item.description}</p>
              {item.tags && (
                <ul className="flex flex-wrap gap-1.5 pt-1.5">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-rim px-2.5 py-1 text-xs text-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
