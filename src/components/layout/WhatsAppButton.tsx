import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/config/site";

export function WhatsAppButton({ label }: { label: string }) {
  return (
    <a
      href={`https://wa.me/${site.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed end-5 bottom-[65px] z-50 flex items-center gap-3 sm:end-11"
      aria-label={label}
    >
      <span className="hidden rounded-lg bg-white px-3.5 py-1 font-sans text-[16px] text-neutral-900 shadow-[0_2px_8px_rgba(0,0,0,0.2)] sm:block">
        {label}
      </span>
      <span className="flex size-[54px] items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition-transform group-hover:scale-110">
        <FaWhatsapp className="size-[34px]" />
      </span>
    </a>
  );
}
