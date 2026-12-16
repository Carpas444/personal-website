import Link from "next/link";
import { CvFile, NavLinks } from "@/constants";
import { DownloadIcon } from "./Icons";

export default function Header() {
  return (
    <header
      id="topo"
      className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8 lg:px-12"
    >
      <Link href="/" className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-rim font-mono text-[13px] font-medium text-accent">
          AC
        </span>
        <span className="font-display text-[17px] font-semibold">
          Afonso Carpinteiro
        </span>
      </Link>
      <nav aria-label="Principal" className="flex flex-wrap items-center gap-1">
        {NavLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-full px-3 py-2.5 text-[15px] text-muted transition-colors hover:text-paper"
          >
            {link.label}
          </Link>
        ))}
        <a
          href={CvFile.href}
          download={CvFile.downloadName}
          className="ml-2 flex min-h-11 items-center gap-2 rounded-full border border-edge px-4 py-2.5 text-[15px] font-medium transition-colors hover:border-faint hover:bg-surface"
        >
          <DownloadIcon className="h-4 w-4" />
          Descarregar CV
        </a>
      </nav>
    </header>
  );
}
