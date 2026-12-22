"use client";

import type { FormEvent } from "react";
import { FaPhoneVolume, FaRegEnvelopeOpen, FaLocationDot } from "react-icons/fa6";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

const field =
  "mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-4 py-2 text-[14px] text-neutral-900 placeholder:text-neutral-400 focus:border-brand focus:outline-none";

type Props = {
  t: Dictionary["contactSection"];
  /** Short version used on the Services page: no heading or intro lines. */
  compact?: boolean;
  /** Contact page: the title is the page heading and the map sits under the details. */
  page?: boolean;
};

export function ContactSection({ t, compact = false, page = false }: Props) {
  const Title = page ? "h1" : "h2";
  /** No mail server yet: opens the visitor's email app with the message filled in. */
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const subject = `${t.mailSubject} ${get("firstName")} ${get("lastName")}`;
    const body = `${get("message")}\n\n${t.form.email}: ${get("email")}\n${t.form.phone}: ${get("phone")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const input = (name: "firstName" | "lastName" | "email" | "phone", type: string) => (
    <label className="block">
      {t.form[name]}
      <input name={name} type={type} placeholder={t.form[name]} required className={field} />
    </label>
  );

  const map = (
    <iframe
      src={`${site.officeMapEmbedUrl}&hl=${t.mapLanguage}`}
      title={t.address}
      className={`w-full border-0 ${page ? "h-[300px] rounded-lg" : "mt-8 h-[240px]"}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );

  return (
    <section className="pt-10 font-sans text-neutral-600">
      {!compact && (
        <>
          <Title className={`${page ? "enter " : ""}text-center text-[30px] font-bold text-neutral-900`}>{t.title}</Title>
          <Reveal as="p" delay={0.1} className="mx-auto mt-3 max-w-[660px] text-center text-[16px] leading-relaxed text-neutral-800">{t.subtitle}</Reveal>
        </>
      )}

      <div className={`mt-10 grid gap-8 md:grid-cols-2 ${page ? "items-start" : ""}`}>
        <Reveal from="start" className="space-y-6 px-2 text-[14px] leading-relaxed md:pt-4">
          <div>
            <h3 className="flex items-center gap-2 text-[18px] font-bold">
              <FaPhoneVolume aria-hidden /> {t.callTitle}
            </h3>
            {!compact && <p className="mt-2">{t.callText}</p>}
            <p className={compact ? "mt-2" : ""}>
              {!compact && `${t.callNow} `}
              <a href={compact ? site.phoneHref : `tel:${site.contactPhone}`} dir="ltr" className="hover:text-brand">
                {compact ? site.phoneDisplay : site.contactPhone}
              </a>
            </p>
          </div>
          <div>
            <h3 className="flex items-center gap-2 text-[18px] font-bold">
              <FaRegEnvelopeOpen aria-hidden /> {t.mailTitle}
            </h3>
            {!compact && <p className="mt-2">{t.mailText}</p>}
            <a href={`mailto:${site.email}`} className={`hover:text-brand ${compact ? "mt-2 inline-block" : ""}`}>
              {site.email}
            </a>
          </div>
          <div>
            <h3 className="flex items-center gap-2 text-[18px] font-bold">
              <FaLocationDot aria-hidden /> {t.visitTitle}
            </h3>
            {!compact && <p className="mt-2">{t.visitText}</p>}
            <p className={compact ? "mt-2" : ""}>{t.address}</p>
          </div>
          {page && map}
        </Reveal>

        <Reveal as="form" from="end" delay={0.1} onSubmit={onSubmit} className="space-y-3 rounded-xl border border-neutral-200 p-5 text-[14px] shadow-[0_0_20px_rgba(0,0,0,0.07)]">
          <div className="grid gap-3 sm:grid-cols-2">
            {input("firstName", "text")}
            {input("lastName", "text")}
          </div>
          {input("email", "email")}
          {input("phone", "tel")}
          <label className="block">
            {t.form.message}
            <textarea name="message" rows={3} placeholder={t.form.message} required className={field} />
          </label>
          <button type="submit" className="rounded-lg bg-neutral-900 px-6 py-2.5 text-white transition-[color,background-color,translate] duration-300 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 hover:bg-brand hover:text-black">
            {t.form.submit}
          </button>
        </Reveal>
      </div>

      {!page && map}
    </section>
  );
}
