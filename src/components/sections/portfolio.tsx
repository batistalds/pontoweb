"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type PortfolioItem = {
  id: string;
  title: string;
  category: string;
  description: string;
  url: string;
  demo?: boolean;
};

const gradients = [
  "from-navy via-navy-light to-cta/40",
  "from-cta/70 via-navy-light to-navy",
  "from-navy-dark via-navy to-cta/30",
  "from-navy-light via-navy to-navy-dark",
  "from-cta/50 via-navy to-navy-dark",
  "from-navy via-navy-dark to-cta/20",
];

function hostOf(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}

export function Portfolio() {
  const t = useTranslations("portfolio");
  const items = t.raw("items") as PortfolioItem[];

  return (
    <section id="portfolio" className="bg-secondary/40 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 0.08}>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("viewProject")}: ${item.title}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-shadow hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
              >
                <div
                  className={cn(
                    "relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br p-6",
                    gradients[i % gradients.length],
                  )}
                >
                  <div className="w-full max-w-[90%] overflow-hidden rounded-lg bg-white shadow-xl transition-transform duration-300 group-hover:-translate-y-1">
                    <div className="flex items-center gap-1 border-b border-border/60 px-2.5 py-1.5">
                      <span className="size-1.5 rounded-full bg-destructive/40" />
                      <span className="size-1.5 rounded-full bg-amber-400/50" />
                      <span className="size-1.5 rounded-full bg-emerald-400/50" />
                      <span className="ml-2 truncate text-[10px] text-muted-foreground">
                        {hostOf(item.url)}
                      </span>
                    </div>
                    <Image
                      src={`/portfolio/${item.id}.webp`}
                      alt={item.title}
                      width={960}
                      height={600}
                      sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw"
                      className="block h-auto w-full"
                    />
                  </div>
                  {item.demo && (
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-navy shadow-sm">
                      {t("demoBadge")}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 items-start justify-between gap-3 p-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-cta-hover">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-heading font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-muted-foreground transition-colors group-hover:bg-cta group-hover:text-cta-foreground">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
