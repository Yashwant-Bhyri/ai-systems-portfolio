"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { highlight } from "./compute/stagecraft/stage-meter";
import "./project-second-page.css";
import { useTr } from "./exhibit/i18n";
import { IntroLabels, type IntroLabel, type IntroLine } from "./compute/stagecraft/intro-labels";

/**
 * A project's second page takes people into its depth: the two questions people come with, each
 * answered live at a size that can be read, then every laboratory title one click from opening.
 */
export type Door = { key: string; question: string; name: string; href: string; node: ReactNode };
const DESIGN_W = 1512, DESIGN_H = 860;

function DoorView({ door, seen }: { door: Door; seen: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0.3);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    // The whole page always shows, centred in its window, never cropped.
    const ro = new ResizeObserver(([e]) => { const { width, height } = e.contentRect; setK(height ? Math.min(width / DESIGN_W, height / DESIGN_H) : width / DESIGN_W); setW(width); });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="sp-door" data-door={door.key}>
      <div ref={box} className="sp-window">
        {/* The link sits beside the live page, not around it: a scripted click inside must never navigate. */}
        <div className="sp-live" style={{ transform: `translateX(${Math.max(0, (w - DESIGN_W * k) / 2)}px) scale(${k})` }}><div className="sp-frame" inert>{seen ? door.node : null}</div></div>
      </div>
      <a className="sp-window-link" href={door.href} aria-label={door.question} />
      <a className="sp-door-text" href={door.href}><strong>{door.question}</strong><small>{door.name} <i aria-hidden="true">↗</i></small></a>
    </div>
  );
}

/**
 * The guide's opening line and its numbered aims frame the result; its steps are kept for the data shape.
 */
export type GuideStep = { text: string; target: "microscope" | "poster" | "lab" };
/** An intro line is a sentence, or a row of numbered aims, each with its picture. */
export type { IntroLabel, IntroLine } from "./compute/stagecraft/intro-labels";
export type Guide = { intro: readonly IntroLine[]; steps: readonly GuideStep[]; cta: string };
/**
 * The results page says one thing: what the project achieved. The aims sit quietly at the left; the
 * result poster takes the stage. How each step works and every figure are the next two sections of
 * the page, one link each, never shown at the same time as the answer.
 */
export function ProjectSecondPage({ id, accent, name, title, doors, guide }: { id: string; accent: string; name: string; title: string; enter?: string; lab?: ReactNode; doors: readonly Door[]; guide: Guide; next?: string }) {
  const root = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // The live poster exists only while the page is near the screen: far away, it costs nothing.
    const near = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0, rootMargin: "60% 0px" });
    near.observe(el);
    return () => near.disconnect();
  }, []);
  const tr = useTr();
  const poster = doors.find((d) => d.key === "poster") ?? doors[0];
  const lead = guide.intro.find((l): l is string => typeof l === "string");
  const aims = guide.intro.find((l) => typeof l !== "string") as { labels: readonly IntroLabel[] } | undefined;
  return (
    <section ref={root} id={`${id}-second`} className={`sp-page sp-focus vx-page vx-accent-${accent}`} data-vx-page>
      <header className="sp-head">
        <div>
          <span className="sp-name">{tr("The result")} · {tr(name)}</span>
          <h2>{tr(title)}</h2>
        </div>
      </header>
      <div className="sp-focus-body">
        <aside className="sp-aims">
          {lead && <p>{highlight(tr(lead))}</p>}
          {aims && <IntroLabels labels={aims.labels} tr={tr} />}
        </aside>
        <div className="sp-focus-poster">
          <DoorView door={{ ...poster, question: tr(poster.question), name: tr(poster.name) }} seen={seen} />
        </div>
      </div>
      <nav className="sp-deeper" aria-label="Go deeper">
        <span>{tr("Go deeper")}</span>
        <a href={`#${id}-microscope`}><strong>{tr("How each step works")}</strong><small>{tr("Component microscope")}</small><i aria-hidden="true">↓</i></a>
        <a href={`#${id}-study`}><strong>{tr("Every figure behind the result")}</strong><small>{tr("Results laboratory")}</small><i aria-hidden="true">↓</i></a>
      </nav>
    </section>
  );
}
