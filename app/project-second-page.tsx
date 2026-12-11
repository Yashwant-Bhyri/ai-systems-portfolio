"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import "./project-second-page.css";
import { useTr } from "./exhibit/i18n";
import type { Brief } from "./posters/brief-data";
import { highlight } from "./compute/stagecraft/stage-meter";
import { usePageHandoff } from "./page-handoff";

/**
 * A project's results page. It opens on the brief: the model, what it was measured on, the techniques,
 * and for each of the two optimization targets how much every step moved it. Then the brief steps to
 * the side and the centre shows one thing at a time: how each step works, what each step gave, and the
 * results laboratory.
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


function BriefView({ brief, compact }: { brief: Brief; compact: boolean }) {
  const tr = useTr();
  return (
    <div className="sb" data-compact={compact || undefined}>
      <p className="sb-lead">{highlight(tr(brief.lead))}</p>
      <dl className="sb-facts">
        {brief.facts.map((f) => (
          <div key={f.label}><dt>{tr(f.label)}</dt><dd><strong>{tr(f.value)}</strong><small>{tr(f.note)}</small></dd></div>
        ))}
      </dl>
      <div className="sb-targets">
        {brief.targets.map((t, i) => (
          <section key={t.title} className="sb-target">
            <header>
              <span className="sb-art" aria-hidden="true"><t.Glyph /></span>
              <h3><i className="sb-n">{i + 1}</i><span>{tr(t.title)}{t.note ? <small>{tr(t.note)}</small> : null}</span></h3>
              <strong>{t.metric}</strong>
              <p>{tr(t.explain)}</p>
              <em>{tr(t.unit)}</em>
            </header>
            <ol>
              {t.steps.map((s) => (
                <li key={s.what}>
                  <b>{tr(s.what)}</b>
                  <em>{tr(s.how)}</em>
                  <i>{s.value}</i>
                  <u>{s.delta ? tr(s.delta) : ""}</u>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
      <p className="sb-note"><span className="pf-ev" data-kind="simulated">{tr("Simulated study")}</span> {tr(brief.note)}</p>
    </div>
  );
}

const STAGE_MS = [15000, 17000, 15000];

export function ProjectSecondPage({ id, accent, name, title, brief, doors, lab, enter, stages, next }: {
  id: string; accent: string; name: string; title: string; brief: Brief; doors: readonly Door[]; lab: ReactNode; enter: string;
  /** Names of the three panels after the brief. */
  stages: readonly [string, string, string];
  /** Where the page hands the visitor on once the walk has reached the laboratory. */
  next?: string;
}) {
  const tr = useTr();
  const root = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [stage, setStage] = useState(0);
  const [held, setHeld] = useState(false);
  const [walked, setWalked] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    // The live panels exist only while the page is near the screen: far away, they cost nothing.
    const a = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "60% 0px" });
    const b = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.55 });
    a.observe(el); b.observe(el);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);
  // One walk: brief → how each step works → what each step gave → laboratory. A click takes over.
  const auto = inView && !held && stage < 3 && !matchMediaReduced();
  useEffect(() => {
    if (!auto) return;
    const t = window.setTimeout(() => setStage((s) => s + 1), STAGE_MS[stage]);
    return () => window.clearTimeout(t);
  }, [auto, stage]);
  useEffect(() => {
    if (stage !== 3 || held || !inView) return;
    const t = window.setTimeout(() => setWalked(true), 9000);
    return () => window.clearTimeout(t);
  }, [stage, held, inView]);
  usePageHandoff(root, !!next && walked, next ?? "", 400);
  const pick = (n: number) => { setHeld(true); setStage(n); };
  const microscope = doors.find((d) => d.key === "microscope") ?? doors[0];
  const poster = doors.find((d) => d.key === "poster") ?? doors[1];
  const labels = [tr("The brief"), ...stages.map(tr)];
  return (
    <section ref={root} id={`${id}-second`} className={`sp2 vx-page vx-accent-${accent}`} data-vx-page data-stage={stage}>
      <header className="sp2-head">
        <div>
          <span className="sp-name">{tr(name)}</span>
          <h2>{tr(title)}</h2>
        </div>
        <nav className="sp2-tabs" role="tablist" aria-label={tr("Results")}>
          {labels.map((l, i) => (
            <button key={l} type="button" role="tab" aria-selected={stage === i} data-done={i < stage || undefined} onClick={() => pick(i)}>
              <i>{i + 1}</i>{l}
              {stage === i && auto ? <b style={{ animationDuration: `${STAGE_MS[i]}ms` }} /> : null}
            </button>
          ))}
        </nav>
      </header>
      <div className="sp2-body">
        <aside className="sp2-brief" onClick={stage ? () => pick(0) : undefined}>
          <BriefView brief={brief} compact={stage > 0} />
        </aside>
        <div className="sp2-stage" role="tabpanel" aria-label={labels[stage]}>
          {stage === 1 && <DoorView key="m" door={{ ...microscope, question: tr(microscope.question), name: tr(microscope.name) }} seen={near} />}
          {stage === 2 && <DoorView key="p" door={{ ...poster, question: tr(poster.question), name: tr(poster.name) }} seen={near} />}
          {stage === 3 && (
            <div className="sp2-lab">
              <div className="sp2-lab-head">
                <div><strong>{tr("Results laboratory")}</strong><small>{tr("Every figure behind the result: open any one, or walk through them all.")}</small></div>
                <a className="sp-cta" href={enter}>{tr("Enter the results laboratory")} <i aria-hidden="true">↗</i></a>
              </div>
              <div className="sp-band">{lab}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function matchMediaReduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
