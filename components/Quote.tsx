export default function Quote() {
  return (
    <div className="border-y border-[#1E2129]">
      <blockquote className="mx-auto flex max-w-page flex-wrap items-baseline justify-between gap-x-8 gap-y-3 px-5 py-10 sm:px-8 lg:px-12">
        <p className="font-display text-[clamp(22px,2.6vw,32px)] font-medium leading-[1.25] tracking-[-0.015em]">
          «Não tenhamos pressa,{" "}
          <span className="text-accent">mas não percamos tempo.</span>»
        </p>
        <cite className="font-mono text-[13px] not-italic text-dim">
          — José Saramago
        </cite>
      </blockquote>
    </div>
  );
}
