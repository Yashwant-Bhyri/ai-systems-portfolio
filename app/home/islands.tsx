"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { Achieved, Bi, Evidence, Role, Step } from "./content";
import { T } from "./t";

/* Small client islands. Nothing here starts a timer or an animation by itself: every change of
   state comes from the visitor. */

export function LangToggle() {
  // Which option is lit is pure CSS on html[lang]; the boot script already set it before paint.
  return (
    <button
      type="button"
      className="lang"
      aria-label="Switch language / 切换语言"
      onClick={() => {
        const next = document.documentElement.lang === "zh" ? "en" : "zh";
        document.documentElement.lang = next;
        try { localStorage.setItem("portfolio-lang", next); } catch { /* private mode */ }
      }}
    >
      <span className="opt-en">EN</span>
      <span className="opt-zh">中文</span>
    </button>
  );
}

/** Fades sections in once, highlights the nav item for the section in view. No motion when reduced. */
export function PageEffects() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");
    const reveal = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

    const links = new Map<string, HTMLElement>();
    document.querySelectorAll<HTMLAnchorElement>(".nav a[href^='#']").forEach((a) => links.set(a.hash.slice(1), a));
    const spy = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) => a.removeAttribute("aria-current"));
        links.get(e.target.id)?.setAttribute("aria-current", "true");
      }
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
    return () => { reveal.disconnect(); spy.disconnect(); };
  }, []);
  return null;
}

export function EvidenceTag({ kind, label }: { kind: Evidence; label: Bi }) {
  return <span className="ev" data-kind={kind}><T v={label} /></span>;
}

type ExplorerLabels = { howTab: Bi; achievedTab: Bi; close: Bi; input: Bi; operation: Bi; output: Bi; prev: Bi; next: Bi; stepOf: Bi; simulated: Bi };

/**
 * A case study's second layer: "How it works" walks the stages one at a time, "What it achieved"
 * holds the outcome. Closed until the visitor opens it.
 */
export function CaseExplorer({ id, steps, achieved, labels, simulated }: { id: string; steps: Step[]; achieved: Achieved; labels: ExplorerLabels; simulated: boolean }) {
  const [tab, setTab] = useState<"how" | "achieved" | null>(null);
  const [index, setIndex] = useState(0);
  const panelId = useId();
  const listRef = useRef<HTMLDivElement>(null);
  const step = steps[index];

  const go = (i: number) => {
    const n = (i + steps.length) % steps.length;
    setIndex(n);
    listRef.current?.querySelectorAll<HTMLButtonElement>("button")[n]?.focus({ preventScroll: true });
  };
  const onListKey = (e: KeyboardEvent) => {
    if (["ArrowDown", "ArrowRight"].includes(e.key)) { e.preventDefault(); go(index + 1); }
    if (["ArrowUp", "ArrowLeft"].includes(e.key)) { e.preventDefault(); go(index - 1); }
  };

  return (
    <div className="explorer" data-open={tab !== null || undefined}>
      <div className="explorer-tabs" role="tablist" aria-label="Case study detail">
        {(["how", "achieved"] as const).map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={tab === t}
            aria-controls={panelId}
            className="tab"
            onClick={() => setTab(tab === t ? null : t)}
          >
            <T v={t === "how" ? labels.howTab : labels.achievedTab} />
            {t === "how" && <small>{steps.length}</small>}
            <i aria-hidden="true" className="chev" />
          </button>
        ))}
      </div>

      {tab && (
        <div id={panelId} role="tabpanel" className="explorer-panel" data-tab={tab}>
          {tab === "how" ? (
            <div className="how">
              <div className="how-list" ref={listRef} role="listbox" aria-label="Stages" onKeyDown={onListKey}>
                {steps.map((s, i) => (
                  <button key={i} type="button" role="option" aria-selected={i === index} tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)}>
                    <span className="n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="l"><T v={s.label} /></span>
                  </button>
                ))}
              </div>
              <div className="how-detail" key={`${id}-${index}`} aria-live="polite">
                <p className="how-count"><T v={labels.stepOf} /> {index + 1} / {steps.length}</p>
                <h4><T v={step.title} /></h4>
                <p className="how-expl"><T v={step.explanation} /></p>
                <dl className="io">
                  <div><dt><T v={labels.input} /></dt><dd><T v={step.input} /></dd></div>
                  <div><dt><T v={labels.operation} /></dt><dd><T v={step.operation} /></dd></div>
                  <div><dt><T v={labels.output} /></dt><dd><T v={step.output} /></dd></div>
                </dl>
                <div className="how-foot">
                  <ul className="tags small">{step.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="how-nav">
                    <button type="button" onClick={() => go(index - 1)} aria-label={labels.prev.en}>←</button>
                    <button type="button" onClick={() => go(index + 1)} aria-label={labels.next.en}>→</button>
                  </div>
                </div>
              </div>
            </div>
          ) : achieved.kind === "proof" ? (
            <div className="achieved">
              <div className="proof-grid">
                {achieved.rows.map((r, i) => (
                  <div key={i} className="proof">
                    <small><T v={r.label} /></small>
                    <strong><T v={r.value} /></strong>
                    <p><T v={r.detail} /></p>
                  </div>
                ))}
              </div>
              {achieved.note && <p className="note"><T v={achieved.note} /></p>}
            </div>
          ) : (
            <div className="achieved">
              <p className="verdict"><T v={achieved.verdict} /></p>
              <div className="ledger">
                {achieved.groups.map((g, gi) => (
                  <table key={gi}>
                    <caption><T v={g.title} /></caption>
                    <tbody>
                      {g.rows.map((r, ri) => (
                        <tr key={ri}>
                          <th scope="row"><T v={r.what} /></th>
                          <td><T v={r.how} /></td>
                          <td className="res">{r.result}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ))}
              </div>
              <p className="learned"><T v={achieved.learned} /></p>
              <p className="note">{simulated && <><EvidenceTag kind="simulated" label={labels.simulated} />{" "}</>}<T v={achieved.note} /></p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

type FitLabels = { asks: Bi; proven: Bi; tools: Bi };

/** Roles as a lens over the same evidence: requirement on the left, proof on the right. */
export function FitTabs({ roles, labels, evidence }: { roles: Role[]; labels: FitLabels; evidence: Record<Evidence, Bi> }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const role = roles[active];
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (active + d + roles.length) % roles.length;
    setActive(n);
    refs.current[n]?.focus();
  };
  return (
    <div className="fit">
      <div className="fit-tabs" role="tablist" aria-label="Target roles" onKeyDown={onKey}>
        {roles.map((r, i) => (
          <button
            key={r.id}
            ref={(n) => { refs.current[i] = n; }}
            type="button"
            role="tab"
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
          >
            <span className="n">{String(i + 1).padStart(2, "0")}</span>
            <strong><T v={r.title} /></strong>
            <small><T v={r.summary} /></small>
          </button>
        ))}
      </div>
      <div className="fit-panel" role="tabpanel" key={role.id}>
        <p className="aka"><T v={role.aka} /></p>
        <div className="fit-head" aria-hidden="true"><span><T v={labels.asks} /></span><span><T v={labels.proven} /></span></div>
        <ol className="fit-rows">
          {role.requirements.map((req, i) => (
            <li key={i}>
              <p className="asks"><T v={req.asks} /></p>
              <ul className="proofs">
                {req.proofs.map((p, j) => (
                  <li key={j}>
                    <a href={p.href}>
                      <EvidenceTag kind={p.evidence} label={evidence[p.evidence]} />
                      <span><T v={p.text} /></span>
                      <i aria-hidden="true">→</i>
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="fit-tools"><span><T v={labels.tools} /></span><ul className="tags">{role.tools.map((t) => <li key={t}>{t}</li>)}</ul></div>
      </div>
    </div>
  );
}

export function CopyButton({ value, labels }: { value: string; labels: { copy: Bi; copied: Bi } }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="copy"
      onClick={async () => {
        try { await navigator.clipboard.writeText(value); } catch { return; }
        setDone(true);
        window.setTimeout(() => setDone(false), 1600);
      }}
      aria-label={`Copy ${value}`}
    >
      <T v={done ? labels.copied : labels.copy} />
    </button>
  );
}
