"use client";

import { useEffect, useRef, useState } from "react";
import { ComputeProjectPreview } from "./compute-visuals";
import { useTr } from "./exhibit/i18n";
import { withBase } from "./base-path";
import { INFERENCE_SAVING, TRAINING_RESULT } from "./posters/conclusion-data";
import "./project-cards.css";

/**
 * The home page's projects: one card each, one headline result, one honest label for how far the
 * work has gone, and one small live picture. The architecture, the result and every figure live on
 * the project's own page, one click away.
 */
type Evidence = "shipped" | "simulated" | "prototype";
const EVIDENCE: Record<Evidence, string> = { shipped: "Shipped", simulated: "Simulated study", prototype: "R&D prototype" };
const pct = (n: number) => Math.round((100 * n) / 96);

type Card = {
  id: string; number: string; brand: string; accent: string; title: string; evidence: Evidence;
  metric: string; caption: string; role: string; flow?: readonly string[]; preview?: "training" | "inference";
};

const CARDS: readonly Card[] = [
  {
    id: "post-training", number: "01", brand: "Advanced post-training", accent: "rose", preview: "training", evidence: "simulated",
    title: "Teaching a 4B model to reason, then to stop over-thinking",
    metric: `${pct(TRAINING_RESULT.from)}% → ${pct(TRAINING_RESULT.to)}%`,
    caption: `accuracy on maths and coding tasks after SFT, GRPO and test-time scaling; then ${TRAINING_RESULT.fewer}% fewer tokens for the same answers`,
    role: "AI / ML systems",
  },
  {
    id: "inference", number: "02", brand: "Inference optimization", accent: "amber", preview: "inference", evidence: "simulated",
    title: "Serving the same model, with the same answers, for less",
    metric: `−${INFERENCE_SAVING}%`,
    caption: "GPU time per correct answer, from continuous batching, prefix reuse and FP8, with no answers lost",
    role: "LLM inference",
  },
  {
    id: "mindscape", number: "03", brand: "MindScape · medical AI", accent: "cyan", evidence: "prototype",
    title: "A clinical assistant where every claim cites its evidence",
    metric: "Cited, checked, reviewed",
    caption: "hybrid clinical retrieval, NLI and rule gates before anything reaches the clinician, who makes the final call",
    role: "AI agent / RAG",
    flow: ["Session", "Retrieve", "Validate", "Clinician"],
  },
  {
    id: "antigravity", number: "04", brand: "Antigravity · AI interviewer", accent: "lime", evidence: "shipped",
    title: "A live voice interviewer run by four specialist agents",
    metric: "250+",
    caption: "completed live interviews, with the next question in about 900 ms through model routing",
    role: "AI agent / application",
    flow: ["Voice", "Transcribe", "Agents", "Speak"],
  },
];

function Flow({ nodes }: { nodes: readonly string[] }) {
  const tr = useTr();
  return (
    <div className="pc-flow" aria-hidden="true">
      <div className="pc-flow-track"><i /></div>
      <ol>{nodes.map((n) => <li key={n}><b />{tr(n)}</li>)}</ol>
    </div>
  );
}

export function ProjectCards() {
  const tr = useTr();
  const root = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={root} id="projects" className="pc vx-section-shell vx-page" data-vx-page>
      <header className="pc-head">
        <span>{tr("Selected work")}</span>
        <h2>{tr("So, what did I build?")}</h2>
        <p>{tr("Four systems, one headline result each. Open a project for its architecture, the result, and every figure behind it.")}</p>
      </header>
      <div className="pc-grid">
        {CARDS.map((c) => (
          <a key={c.id} href={withBase(`/${c.id}/`)} className={`pc-card vx-accent-${c.accent}`}>
            <div className="pc-meta"><span>{c.number}</span><i>{tr(c.brand)}</i></div>
            <h3>{tr(c.title)}</h3>
            <div className="pc-visual">
              <em className="pf-ev" data-kind={c.evidence}>{tr(EVIDENCE[c.evidence])}</em>
              {c.preview ? <ComputeProjectPreview domain={c.preview} enabled={near} /> : <Flow nodes={c.flow ?? []} />}
            </div>
            <div className="pc-result">
              <strong>{c.metric.length > 12 ? tr(c.metric) : c.metric}</strong>
              <p>{tr(c.caption)}</p>
            </div>
            <div className="pc-foot"><small>{tr("Fits")}: {tr(c.role)}</small><span>{tr("Open project")} <i aria-hidden="true">↗</i></span></div>
          </a>
        ))}
      </div>
      <a className="pc-more" href="#research">
        <span>05</span>
        <strong>{tr("Research and internships")}</strong>
        <small>{tr("BIRD-SQL benchmark · CUHK-Shenzhen NLP · Optek edge AI · Wondershare Filmora")}</small>
        <i aria-hidden="true">↓</i>
      </a>
    </section>
  );
}
