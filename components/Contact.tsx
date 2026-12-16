import { CvFile, sectionNumber, Socials } from "@/constants";
import EmailButton from "./EmailButton";
import { ArrowUpRightIcon, DownloadIcon } from "./Icons";

export default function Contact() {
  return (
    <section
      id="contacto"
      className="mx-auto max-w-page px-5 pt-32 sm:px-8 lg:px-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-12 rounded-[28px] border border-line bg-surface p-[clamp(32px,6vw,72px)]">
        <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-5">
          <span className="font-mono text-[13px] text-accent">
            {sectionNumber("contacto")} — Contacto
          </span>
          <h2 className="font-display text-[clamp(40px,5vw,64px)] font-semibold leading-[1.05] tracking-[-0.03em]">
            Vamos falar?
          </h2>
          <p className="max-w-[460px] text-lg text-muted">
            Tens um projeto, uma ideia ou só queres dizer olá? Envia-me um email
            ou encontra-me nas redes.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <EmailButton />
            <a
              href={CvFile.href}
              download={CvFile.downloadName}
              className="flex min-h-12 items-center gap-2.5 rounded-full border border-edge px-[22px] py-3 font-medium transition-colors hover:border-faint hover:bg-ink"
            >
              <DownloadIcon className="h-[18px] w-[18px]" />
              Descarregar CV
            </a>
          </div>
        </div>
        <ul className="flex flex-[1_1_260px] flex-col border-t border-line">
          {Socials.map((social) => (
            <li key={social.name}>
              <a
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-14 items-center justify-between border-b border-line text-[17px] font-medium"
              >
                {social.name}
                <ArrowUpRightIcon className="h-[18px] w-[18px] text-dim transition-colors group-hover:text-accent" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
