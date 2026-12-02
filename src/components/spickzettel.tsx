"use client";

import { Children, isValidElement, useState, type ReactElement, type ReactNode } from "react";
import {
  BedDouble,
  Compass,
  Gem,
  Info,
  Landmark,
  Lightbulb,
  TreePalm,
  UtensilsCrossed,
  WandSparkles,
  Waves,
  Wine,
  type LucideIcon,
} from "lucide-react";
import { slugify } from "@/lib/slugify";

// Spickzettel („Tipps nach Themen“) für Reiseberichte: dieselben Inhalte wie
// im Text, aber nach Themen sortiert. Sichtbar ist nur eine Reihe Icons; ein
// Klick zeigt die Einträge des Themas, jeder springt an den Abschnitt, in dem
// er erzählt wird.
// Die Geschichte bleibt also die Hauptsache, der Spickzettel ist nur ein
// zweiter Weg hinein.
//
// Das hier ist nur der klickbare Teil; im MDX steht <Spickzettel> aus
// spickzettel-server.tsx, der den Reiseführer-Hinweis dazulegt. Die
// Beitragsseite zieht den Block aus dem Text und zeigt ihn unter dem Inhalt.
//
// Im MDX:
//   <Spickzettel reisefuehrer="mauritius">
//     <Thema titel="Unterkünfte" icon="unterkunft">
//       <Eintrag abschnitt="Ankunft und erster Tag">Airbnb in Le Morne</Eintrag>
//     </Thema>
//   </Spickzettel>
//
// `abschnitt` ist der Wortlaut der H2-Überschrift; der Anker entsteht über
// dieselbe Slug-Logik wie im Inhaltsverzeichnis.

const ICONS: Record<string, LucideIcon> = {
  unterkunft: BedDouble,
  essen: UtensilsCrossed,
  ausflug: Compass,
  tauchen: Waves,
  praktisch: Info,
  stadt: Landmark,
  drehort: WandSparkles,
  geheimtipp: Gem,
  bar: Wine,
  strand: TreePalm,
  surfen: Waves,
};

const LABELS = {
  de: "Tipps nach Themen",
  en: "Tips by topic",
};

// `kurz` steht unter dem Icon (muss aufs Handy passen), `titel` über der Liste.
type ThemaProps = { titel: string; kurz?: string; icon?: string; children: ReactNode };

export function SpickzettelTabs({
  lang = "de",
  footer,
  children,
}: {
  lang?: "de" | "en";
  footer?: ReactNode;
  children: ReactNode;
}) {
  const [active, setActive] = useState<number | null>(null);
  const themen = Children.toArray(children).filter(
    (child): child is ReactElement<ThemaProps> => isValidElement(child),
  );
  const current = active === null ? null : themen[active];

  return (
    <div className="not-prose my-10 rounded-2xl border border-border bg-surface/60 px-6 py-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
          <Lightbulb size={14} className="text-accent-hover" />
          {LABELS[lang]}
        </span>
        <div role="tablist" className="grid grid-cols-5 gap-1 sm:flex sm:gap-3">
          {themen.map((thema, i) => {
            const Icon = (thema.props.icon && ICONS[thema.props.icon]) || Info;
            const selected = active === i;
            return (
              <button
                key={thema.props.titel}
                type="button"
                role="tab"
                aria-selected={selected}
                title={thema.props.titel}
                onClick={() => setActive(selected ? null : i)}
                className={`group flex flex-col items-center gap-1.5 transition-colors sm:min-w-16 ${
                  selected ? "text-accent-hover" : "text-muted hover:text-accent-hover"
                }`}
              >
                <span
                  className={`flex size-10 items-center justify-center rounded-full border transition-colors ${
                    selected
                      ? "border-accent-hover bg-accent-hover/15"
                      : "border-border group-hover:border-accent-hover"
                  }`}
                >
                  <Icon size={18} />
                </span>
                <span className="text-[11px] leading-none">
                  {thema.props.kurz ?? thema.props.titel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {current && (
        <div role="tabpanel" className="mt-4 border-t border-border pt-4">
          <p className="text-sm font-semibold text-foreground">{current.props.titel}</p>
          <ul className="mt-2 sm:columns-2 sm:[column-gap:1.5rem]">{current.props.children}</ul>
        </div>
      )}

      {footer && <div className="mt-4 border-t border-border pt-3">{footer}</div>}
    </div>
  );
}

// Thema rendert nichts selbst; Spickzettel liest Titel, Icon und Einträge aus.
export function Thema(_props: ThemaProps) {
  return null;
}

export function Eintrag({
  abschnitt,
  children,
}: {
  abschnitt: string;
  children: ReactNode;
}) {
  return (
    <li className="mb-2 break-inside-avoid text-sm last:mb-0">
      <a
        href={`#${slugify(abschnitt)}`}
        className="text-muted transition-colors hover:text-accent-hover"
      >
        {children}
      </a>
    </li>
  );
}
