"use client";

import * as React from "react";
import { CountUp } from "@/components/count-up";

const TYPE_MS = 45;

/**
 * Una estadística con forma de terminal: al entrar en pantalla se escribe el
 * comando letra por letra y después aparece el resultado (el número cuenta).
 * Con movimiento reducido, o sin JavaScript, se ve todo de una vez.
 */
export function TerminalStat({
  command,
  label,
  value,
  small,
  delay = 0,
  className = "",
}: {
  command: string;
  label: string;
  value: string;
  small?: boolean;
  /** Espera antes de empezar a escribir, para escalonar las tarjetas (ms) */
  delay?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  // Arranca completo: es lo que pinta el servidor y lo que queda sin animación.
  const [typed, setTyped] = React.useState(command.length);
  const done = typed >= command.length;

  React.useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setTyped(0);
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        let i = 0;
        const step = () => {
          i += 1;
          setTyped(i);
          if (i < command.length) timer = window.setTimeout(step, TYPE_MS);
        };
        timer = window.setTimeout(step, delay);
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      setTyped(command.length);
    };
  }, [command, delay]);

  return (
    <div
      ref={ref}
      className={`border-border/60 bg-card/40 flex flex-col overflow-hidden rounded-xl border text-left backdrop-blur ${className}`}
    >
      <div className="border-border/60 flex items-center gap-1.5 border-b px-3 py-2" aria-hidden>
        <span className="bg-muted-foreground/25 size-1.5 rounded-full" />
        <span className="bg-muted-foreground/25 size-1.5 rounded-full" />
        <span className="bg-muted-foreground/25 size-1.5 rounded-full" />
      </div>
      <div className="flex flex-1 flex-col p-3">
        <p className="text-muted-foreground truncate font-mono text-[11px]" aria-hidden>
          <span className="text-primary">$</span> {command.slice(0, typed)}
          {!done ? <span className="terminal-caret" /> : null}
        </p>
        <p
          className={[
            "mt-2 transition-opacity duration-300",
            done ? "opacity-100" : "opacity-0",
            small
              ? "text-foreground text-sm leading-snug font-medium"
              : "text-foreground font-mono text-2xl font-semibold",
          ].join(" ")}
        >
          <CountUp value={value} paused={!done} />
        </p>
        <p className="text-muted-foreground mt-auto pt-2 text-xs tracking-wide uppercase">
          {label}
        </p>
      </div>
    </div>
  );
}
