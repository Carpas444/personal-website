import { ArrowUpIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 px-5 pb-14 pt-14 text-sm text-dim sm:px-8 lg:px-12">
      <span>© {new Date().getFullYear()} Afonso Carpinteiro</span>
      <a
        href="#topo"
        className="flex min-h-11 items-center gap-1.5 text-muted transition-colors hover:text-paper"
      >
        Voltar ao topo
        <ArrowUpIcon className="h-4 w-4" />
      </a>
    </footer>
  );
}
