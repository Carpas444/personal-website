"use client";

import { MailIcon } from "./Icons";

const mailbox = "afonsocarpinteiro";
const domain = "gmail.com";

export default function EmailButton() {
  return (
    <button
      type="button"
      onClick={() => {
        window.location.href = `mailto:${mailbox}@${domain}`;
      }}
      className="flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full bg-accent px-[22px] py-3 font-semibold text-ink transition-opacity hover:opacity-90"
    >
      <MailIcon className="h-[18px] w-[18px]" />
      Enviar email
    </button>
  );
}
