import { ArrowRightIcon } from "./Icons";

export default function Hero() {
  return (
    <section className="mx-auto max-w-page px-5 pb-[72px] pt-6 sm:px-8 md:pt-10 lg:px-12 lg:pt-12">
      <div className="flex flex-col gap-7">
        <p className="flex w-fit items-center gap-2.5 rounded-full border border-rim px-3.5 py-1.5 text-sm text-soft">
          <span className="h-2 w-2 rounded-full bg-accent" />
          Full Stack Developer na Frejen Wise Solutions
        </p>
        <h1 className="font-display text-[clamp(40px,5vw,64px)] font-semibold leading-[1.02] tracking-[-0.035em]">
          Olá, sou o Afonso.
          <br />
          <span className="text-dim">Gosto de construir para a web.</span>
        </h1>
        <p className="max-w-[560px] text-lg text-muted">
          Licenciado em Engenharia Informática pela Universidade do Minho. 
          Interesso-me sobretudo por front-end, mas também por back-end, 
          redes e cibersegurança.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="#projetos"
            className="flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-[22px] py-3 font-semibold text-ink transition-opacity hover:opacity-90"
          >
            Ver projetos
            <ArrowRightIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href="#contacto"
            className="flex min-h-12 items-center rounded-full border border-edge px-[22px] py-3 font-medium transition-colors hover:border-faint hover:bg-surface"
          >
            Falar comigo
          </a>
        </div>
      </div>
    </section>
  );
}
