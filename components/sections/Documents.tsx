"use client";

import { Cloud as CloudIcon, ExternalLink, FileText, FolderOpen, HardDrive, Link as LinkIcon } from "lucide-react";
import { DOCUMENTS, DOCUMENTS_CLOUD_URL, type DocItem, type DocType } from "@/lib/content";
import { asset } from "@/lib/path";
import { useLang } from "../LanguageProvider";
import { Heading } from "../ui/Heading";
import { Cloud, Dots, Heart, Scallop, Sparkle, Squiggle, Star } from "../ui/Decor";
import { Responsive } from "../ui/Responsive";

const TYPE_ICON: Record<DocType, typeof FileText> = { pdf: FileText, drive: HardDrive, link: LinkIcon };
const CARD_TONES = ["bg-white", "bg-sun", "bg-white", "bg-peach", "bg-rose"];
const ICON_TONES = ["bg-mint", "bg-white", "bg-sun", "bg-white", "bg-white"];
const ICON_SHAPES = ["blob-a", "blob-b", "blob-c", "blob-d", "rounded-[1rem_1rem_1rem_0.4rem]"];
const TILTS = ["-rotate-[0.6deg]", "rotate-[0.5deg]", "rotate-0", "-rotate-[0.4deg]", "rotate-[0.6deg]"];

/** Стопка листочков со звёздочкой — иллюстрация к разделу. */
function PaperStack({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden  viewBox="0 0 220 170" width="48" height="37" className={`pointer-events-none ${className}`}>
      <rect x="40" y="26" width="120" height="132" rx="16" fill="#D9C8FA" transform="rotate(-10 100 92)" />
      <rect x="52" y="18" width="120" height="132" rx="16" fill="#FFE47A" transform="rotate(5 112 84)" />
      <rect x="46" y="20" width="120" height="132" rx="16" fill="#fff" stroke="#EDE4FF" strokeWidth="3" />
      {[50, 70, 90, 110].map((y, i) => (
        <rect key={y} x="64" y={y} width={i === 3 ? 50 : 84} height="7" rx="3.5" fill={i ? "#EDE4FF" : "#B49AF0"} />
      ))}
      <circle cx="146" cy="132" r="18" fill="#7545CB" />
      <path d="M137 132l6 6 12-13" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M182 30l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#FFD84D" />
    </svg>
  );
}

/** Документы из конфигурации + PDF-файлы, найденные в public/documents при сборке. */
function useDocs(pdfs: string[]): DocItem[] {
  const fromFiles: DocItem[] = pdfs
    .filter((p) => !DOCUMENTS.some((d) => d.href === p))
    .map((p) => {
      const name = decodeURIComponent(p.split("/").pop() || "").replace(/\.pdf$/i, "").replace(/[_-]+/g, " ");
      return { title: { kk: name, ru: name }, href: p, type: "pdf" };
    });
  return [...DOCUMENTS, ...fromFiles];
}

function DocCard({ doc, i, compact }: { doc: DocItem; i: number; compact?: boolean }) {
  const { t, lang } = useLang();
  const Icon = TYPE_ICON[doc.type];
  const external = /^https?:/.test(doc.href);
  return (
    <li data-reveal style={{ "--d": `${(i % 6) * 70}ms` } as React.CSSProperties} className={`drop-shadow-[0_8px_12px_rgba(48,35,71,.12)] ${TILTS[i % TILTS.length]}`}>
      {/* «билет» с полукруглыми вырезами по бокам */}
      <div className={`ticket relative flex items-center gap-4 ${CARD_TONES[i % CARD_TONES.length]} ${compact ? "rounded-[1.4rem] py-3.5 pl-5 pr-4" : "rounded-[1.75rem] py-4 pl-6 pr-5"}`}>
        <span className={`relative grid size-12 shrink-0 place-items-center ${ICON_SHAPES[i % ICON_SHAPES.length]} ${ICON_TONES[i % ICON_TONES.length]} shadow-sm ring-2 ring-white`}>
          <Icon className="size-6 text-[#5E34AE]" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block break-words font-black leading-tight">{doc.title[lang]}</span>
          <span className="mt-0.5 block text-[13px] font-bold text-ink-soft">{t.documents.types[doc.type]}</span>
        </span>
        {/* перфорация */}
        <span aria-hidden className={`self-stretch border-l-2 border-dashed border-ink/15 ${compact ? "hidden min-[400px]:block" : ""}`} />
        <a
          href={external ? doc.href : asset(doc.href)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full bg-[#7545CB] px-4 text-sm font-extrabold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#5E34AE]"
        >
          {t.documents.view}
          <ExternalLink className="size-3.5" aria-hidden />
          <span className="sr-only">
            {doc.title[lang]} {t.newTab}
          </span>
        </a>
      </div>
    </li>
  );
}

/** Папка с листочками и облачком — иллюстрация к облачному хранилищу. */
function CloudFolder({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden  viewBox="0 0 200 170" width="48" height="41" className={`pointer-events-none select-none ${className}`}>
      {/* облачко */}
      <path d="M118 52h52a17 17 0 0 0 2-34 23 23 0 0 0-43-2 15 15 0 0 0-11 36Z" fill="#fff" />
      <path d="M120 52h50a17 17 0 0 0 15-10c-5 4-11 6-17 6h-44c-6 0-11-2-14-6a15 15 0 0 0 10 10Z" fill="#ECE3FF" />
      <path d="M145 26v16m-6-6 6 6 6-6" fill="none" stroke="#8B63D9" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* задняя стенка папки */}
      <path d="M22 62a10 10 0 0 1 10-10h34l12 12h80a10 10 0 0 1 10 10v74a10 10 0 0 1-10 10H32a10 10 0 0 1-10-10Z" fill="#E8A317" />
      {/* листочки */}
      <rect x="44" y="50" width="88" height="70" rx="8" fill="#fff" transform="rotate(-7 88 85)" />
      <rect x="58" y="56" width="88" height="70" rx="8" fill="#EDE4FF" transform="rotate(5 102 91)" />
      <rect x="62" y="70" width="44" height="6" rx="3" fill="#B49AF0" transform="rotate(5 102 91)" />
      <rect x="62" y="82" width="64" height="6" rx="3" fill="#D9C8FA" transform="rotate(5 102 91)" />
      {/* передняя стенка */}
      <path d="M18 86a10 10 0 0 1 10-10h144a10 10 0 0 1 10 11l-6 61a10 10 0 0 1-10 9H34a10 10 0 0 1-10-9Z" fill="#FFD84D" />
      <path d="M40 140q12-8 24 0t24 0 24 0 24 0" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity=".8" />
      <circle cx="100" cy="112" r="11" fill="#7545CB" />
      <path d="M100 105l2 4.4 4.8.6-3.5 3.3.9 4.7-4.2-2.3-4.2 2.3.9-4.7-3.5-3.3 4.8-.6Z" fill="#FFD84D" />
      {/* звёздочки */}
      <path d="M22 22l2.5 6 6 .8-4.5 4.2 1.2 6-5.2-3-5.2 3 1.2-6-4.5-4.2 6-.8Z" fill="#FFD84D" />
      <path d="M190 92l1.6 3.6 3.9.5-2.9 2.7.8 3.9-3.4-1.9-3.4 1.9.8-3.9-2.9-2.7 3.9-.5Z" fill="#B49AF0" />
    </svg>
  );
}

/** Блок доступа к облачной папке с документами. */
function CloudAccess({ compact }: { compact?: boolean }) {
  const { t } = useLang();
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-ink/5 ${
        compact ? "px-5 pb-6 pt-5 text-center" : "grid grid-cols-[auto_1fr] items-center gap-6 px-7 py-8 xl:gap-8 xl:px-9"
      }`}
    >
      {/* волнистая подложка */}
      <svg aria-hidden  viewBox="0 0 400 60" width="48" height="7" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full">
        <path d="M0 30c50-24 100-24 150 0s100 24 150 0 75-18 100-6v36H0Z" fill="#FFF7DA" />
      </svg>
      <Sparkle className={`absolute ${compact ? "left-4 top-4 size-4" : "left-6 top-6 size-5"} animate-twinkle`} color="#B49AF0" />

      <div className={`relative ${compact ? "mx-auto w-36" : "w-36 xl:w-44"}`}>
        <CloudFolder className="w-full" />
      </div>

      <div className={`relative min-w-0 ${compact ? "mt-3" : ""}`}>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#5E34AE]">
          <CloudIcon className="size-3.5" aria-hidden />
          Cloud Mail.ru
        </span>
        <p className={`mt-3 font-black leading-tight ${compact ? "text-xl" : "text-2xl"}`}>{t.documents.cloudTitle}</p>
        <Squiggle className={`mt-2 h-3 w-20 ${compact ? "mx-auto" : ""}`} color="#FFD84D" />
        <p className={`mt-2 text-[15px] text-ink-soft ${compact ? "mx-auto max-w-sm" : "max-w-md"}`}>{t.documents.cloudText}</p>
        <a
          href={DOCUMENTS_CLOUD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`group mt-5 inline-flex min-h-13 max-w-full items-center justify-center gap-3 rounded-full bg-[#7545CB] py-2 pl-2 pr-6 text-left font-black text-white shadow-[0_5px_0_#5E34AE] transition hover:-translate-y-0.5 hover:bg-[#6A3CC0] hover:shadow-[0_7px_0_#5E34AE] active:translate-y-1 active:shadow-[0_1px_0_#5E34AE] ${
            compact ? "w-full text-base" : "text-lg"
          }`}
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sun-deep text-[#5E34AE] transition group-hover:rotate-[-8deg]">
            <FolderOpen className="size-5" aria-hidden />
          </span>
          <span className={`min-w-0 break-words ${compact ? "" : "xl:whitespace-nowrap"}`}>{t.documents.cloudCta}</span>
          <ExternalLink className="size-4 shrink-0 opacity-80" aria-hidden />
          <span className="sr-only">{t.newTab}</span>
        </a>
        <p className="mt-3 text-[13px] font-bold text-ink-soft/80">{t.documents.cloudHint}</p>
      </div>
    </div>
  );
}

/* ================================ DESKTOP ================================ */

function DesktopDocuments({ pdfs }: { pdfs: string[] }) {
  const { t } = useLang();
  const docs = useDocs(pdfs);
  return (
    <div className="relative flex min-h-[70svh] flex-col justify-center bg-[radial-gradient(ellipse_at_20%_60%,#FFF1A8_0%,transparent_40%),linear-gradient(180deg,#F5F0FF_0%,#FFFDF7_100%)]">
      <div aria-hidden className="pattern-dots pointer-events-none absolute inset-0 opacity-40" />
      <Dots className="absolute right-10 top-12 size-16" />
      <Cloud className="absolute bottom-16 left-[4%] w-24 animate-drift" />
      <Heart className="absolute right-[6%] bottom-20 size-6 animate-bob" color="#FFC94D" />
      <div className="relative mx-auto my-auto grid w-full max-w-[1240px] grid-cols-[0.85fr_1.15fr] items-center gap-14 px-8 py-14 short:py-10">
        <div>
          <Heading eyebrow={t.documents.eyebrow} title={t.documents.title} text={t.documents.text} accent="#8B63D9" />
          <div data-reveal className="relative mt-6 w-fit">
            <PaperStack className="w-48 short:w-36" />
            <Sparkle className="absolute -left-4 top-2 size-5 animate-twinkle" color="#B49AF0" />
          </div>
        </div>
        {/* «папка» с язычком */}
        <div data-reveal className="relative mt-8">
          <span aria-hidden className="absolute -top-7 left-8 h-10 w-44 rounded-t-[1.4rem] bg-[#DCCDFA]" />
          <span aria-hidden className="absolute -top-4 left-14 z-10 grid size-8 place-items-center rounded-full bg-white text-[#5E34AE] shadow-sm">
            <FolderOpen className="size-4" />
          </span>
          <div className="relative rounded-[0.8rem_2.8rem_2.8rem_2.8rem] bg-[#DCCDFA] p-5 shadow-[0_24px_50px_-30px_rgba(48,35,71,.55)]">
            <div aria-hidden className="pattern-dots pointer-events-none absolute inset-0 rounded-[inherit] opacity-60" />
            <Star className="absolute -right-3 -top-3 size-9 animate-twinkle" color="#FFD84D" />
            <CloudAccess />
            {docs.length > 0 && (
              <ul className="relative mt-4 grid max-h-[40svh] gap-3.5 overflow-y-auto p-2">
                {docs.map((d, i) => (
                  <DocCard key={d.href} doc={d} i={i} />
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      <Scallop fill="#FFF7DA" className="relative -mb-px h-10" />
    </div>
  );
}

/* ================================ MOBILE ================================= */

function MobileDocuments({ pdfs }: { pdfs: string[] }) {
  const { t } = useLang();
  const docs = useDocs(pdfs);
  return (
    <div className="relative overflow-hidden bg-[linear-gradient(180deg,#F5F0FF_0%,#FFFDF7_100%)]">
      <div aria-hidden className="pattern-dots pointer-events-none absolute inset-0 opacity-40" />
      <PaperStack className="absolute -right-6 top-6 w-28 rotate-6 opacity-90" />
      <div className="relative mx-auto max-w-xl px-4 pb-8 pt-10 md:max-w-3xl md:px-8">
        <Heading size="mobile" eyebrow={t.documents.eyebrow} title={t.documents.title} text={t.documents.text} accent="#8B63D9" className="pr-20" />
        <div className="relative mt-6 rounded-[0.8rem_2.2rem_2.2rem_2.2rem] bg-[#E4D6FF] p-3 md:p-4">
          <span aria-hidden className="absolute -top-5 left-5 h-8 w-28 rounded-t-[1.1rem] bg-[#E4D6FF]" />
          <CloudAccess compact />
          {docs.length > 0 && (
            <ul className="relative mt-3 grid gap-3">
              {docs.map((d, i) => (
                <DocCard key={d.href} doc={d} i={i} compact />
              ))}
            </ul>
          )}
        </div>
      </div>
      <Scallop fill="#FFF7DA" className="relative h-6" />
    </div>
  );
}

export function Documents({ pdfs }: { pdfs: string[] }) {
  const { t } = useLang();
  return (
    <section id="documents" aria-label={t.documents.eyebrow} className="relative overflow-x-clip">
      <Responsive desktop={<DesktopDocuments pdfs={pdfs} />} mobile={<MobileDocuments pdfs={pdfs} />} />
    </section>
  );
}
