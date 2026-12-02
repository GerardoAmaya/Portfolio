import * as React from "react";
import { ArrowRight, Download } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { resumeUrl } from "@/lib/site";
import { TerminalStat } from "@/components/terminal-stat";

export function Hero() {
  const t = useTranslations("Home");
  const locale = useLocale();
  const lead = t("titleLead").split(" ").length;

  return (
    <section className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_75%)]" />
      <div
        className="absolute top-0 left-1/2 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, oklch(0.706 0.213 293.756 / 0.35), transparent)",
        }}
        aria-hidden
      />

      <div className="container-app relative pt-20 pb-20 sm:pt-28 md:pt-36 md:pb-28">
        <div className="animate-enter mx-auto flex max-w-5xl flex-col items-center text-center">
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl">
            <Words text={t("titleLead")} start={0} />{" "}
            <span className="word-in" style={{ "--i": lead } as React.CSSProperties}>
              <span className="gradient-text gradient-flow">{t("titleHighlight")}</span>
            </span>{" "}
            <Words text={t("titleTail")} start={lead + 1} caret />
          </h1>

          <p className="text-muted-foreground mt-6 max-w-2xl text-base text-pretty sm:text-lg">
            {t("subtitle")}
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="shine">
              <Link href="/projects">
                {t("ctaProjects")} <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={resumeUrl(locale)} target="_blank" rel="noreferrer">
                <Download /> {t("ctaResume")}
              </a>
            </Button>
          </div>
        </div>

        <div
          className="animate-enter mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4"
          style={{ "--enter-delay": "0.15s" } as React.CSSProperties}
        >
          <TerminalStat
            command="echo $YEARS_CODING"
            label={t("stats.yearsLabel")}
            value={t("stats.yearsValue")}
          />
          <TerminalStat
            command="ls projects | wc -l"
            label={t("stats.projectsLabel")}
            value={t("stats.projectsValue")}
            delay={250}
          />
          <TerminalStat
            command="cat stack.txt"
            label={t("stats.stackLabel")}
            value={t("stats.stackValue")}
            small
            delay={500}
            className="col-span-2 sm:col-span-1"
          />
        </div>
      </div>
    </section>
  );
}

/** Cada palabra entra por separado, escalonada por --i (ver .word-in). */
function Words({ text, start, caret }: { text: string; start: number; caret?: boolean }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <React.Fragment key={i}>
      <span className="word-in" style={{ "--i": start + i } as React.CSSProperties}>
        {word}
        {/* Cursor de terminal pegado a la última palabra, para que no baje solo a otra línea */}
        {caret && i === words.length - 1 ? <span aria-hidden className="hero-caret" /> : null}
      </span>
      {i < words.length - 1 ? " " : null}
    </React.Fragment>
  ));
}
