type SectionHeadingProps = {
  index: string;
  title: string;
};

export default function SectionHeading({ index, title }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-[13px] text-accent">{index}</span>
      <h2 className="font-display text-[40px] font-semibold leading-[1.1] tracking-[-0.025em]">
        {title}
      </h2>
    </div>
  );
}
