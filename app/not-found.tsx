import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ArrowRightIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="mx-auto flex max-w-page flex-col items-start gap-7 px-5 pb-24 pt-12 sm:px-8 md:pt-20 lg:px-12">
        <p className="font-mono text-[13px] text-accent">Erro 404</p>
        <h1 className="font-display text-[clamp(40px,5vw,64px)] font-semibold leading-[1.02] tracking-[-0.035em]">
          Esta página não existe.
          <br />
          <span className="text-dim">Talvez tenha mudado de sítio.</span>
        </h1>
        <p className="max-w-[520px] text-lg text-muted">
          O endereço pode estar errado, ou a página pode já não existir. Podes
          voltar ao início ou ver os meus projetos.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Link
            href="/"
            className="flex min-h-12 items-center gap-2.5 rounded-full bg-accent px-[22px] py-3 font-semibold text-ink transition-opacity hover:opacity-90"
          >
            Voltar ao início
            <ArrowRightIcon className="h-[18px] w-[18px]" />
          </Link>
          <Link
            href="/#projetos"
            className="flex min-h-12 items-center rounded-full border border-edge px-[22px] py-3 font-medium transition-colors hover:border-faint hover:bg-surface"
          >
            Ver projetos
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
