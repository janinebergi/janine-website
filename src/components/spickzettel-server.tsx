import type { ReactNode } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { DownloadLink } from "@/components/download-link";
import { fileSize } from "@/components/guide-download";
import { SpickzettelTabs } from "@/components/spickzettel";
import { getGuide } from "@/lib/guides";
import type { Lang } from "@/lib/i18n-constants";

// <Spickzettel> im MDX: die Tipps nach Themen plus eine Zeile zum passenden
// Reiseführer. Die Zeile braucht Dateizugriff (Größe des PDFs) und läuft
// deshalb hier auf dem Server; der klickbare Teil steckt in spickzettel.tsx.
// Gibt es den Reiseführer (noch) nicht, fehlt einfach die Zeile.

const TEXT = {
  de: "Alle Restaurants, Bars und Adressen mit Namen stehen kompakt in meinem Reiseführer.",
  en: "All restaurants, bars and addresses by name are in my compact travel guide.",
};

export function Spickzettel({
  lang = "de",
  reisefuehrer,
  children,
}: {
  lang?: Lang;
  reisefuehrer?: string;
  children: ReactNode;
}) {
  const guide = reisefuehrer ? getGuide(lang, reisefuehrer) : null;
  const external = guide ? /^https?:\/\//.test(guide.file) : false;
  const size = guide && !external ? fileSize(guide.file, lang) : null;
  const footer =
    guide && (external || size) ? (
      <p className="text-sm leading-relaxed text-muted">
        {TEXT[lang]}{" "}
        <DownloadLink
          href={guide.file}
          ort="tipps"
          className="inline-flex items-center gap-1 font-medium text-accent-hover hover:underline"
        >
          {external ? guide.ctaExternal : guide.cta}
          {external ? <ArrowUpRight size={14} aria-hidden /> : <ArrowDown size={14} aria-hidden />}
        </DownloadLink>
        {size && <span className="whitespace-nowrap text-xs"> ({size})</span>}
      </p>
    ) : null;

  return (
    <SpickzettelTabs lang={lang} footer={footer}>
      {children}
    </SpickzettelTabs>
  );
}
