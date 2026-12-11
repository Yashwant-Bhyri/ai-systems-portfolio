"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useLanguage } from "./i18n";
import { EVIDENCE_LABEL, FIT, type Bi } from "./profile/roles";
import { withBase } from "./base-path";

/** Projects live on their own pages; research stays on the home page. */
const PROJECT_PAGES = ["#post-training", "#inference", "#mindscape", "#antigravity"];
import "./live-scenes.css";
import "./profile-section.css";

/**
 * What I'm built for, read the way a recruiter reads a job description: pick a role, see each thing
 * that role asks for, and the work that answers it. The chosen role wires itself to every requirement;
 * evidence is typed (shipped, internship, research, prototype, simulated study) and links to its chapter.
 * Nothing rotates by itself: the visitor picks the role.
 */
type Wire = { d: string };

export function ProfileSection() {
  const { lang } = useLanguage();
  const tr = (v: Bi) => v[lang];
  const roles = FIT.roles;
  const sectionRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const roleRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [wires, setWires] = useState<Wire[]>([]);
  const role = roles[active];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.08 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Wires run from the chosen role to each requirement it asks for; measured, so they follow the layout.
  useLayoutEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const measure = () => {
      const box = body.getBoundingClientRect();
      const from = roleRefs.current[active]?.getBoundingClientRect();
      if (!from || window.innerWidth < 900) { setWires([]); return; }
      const x0 = from.right - box.left, y0 = from.top + from.height / 2 - box.top;
      const next: Wire[] = [];
      role.requirements.forEach((_, i) => {
        const to = rowRefs.current[i]?.getBoundingClientRect();
        if (!to) return;
        const x1 = to.left - box.left, y1 = to.top + to.height / 2 - box.top, mid = (x0 + x1) / 2;
        next.push({ d: `M${x0},${y0} C${mid},${y0} ${mid},${y1} ${x1},${y1}` });
      });
      setWires(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(body);
    return () => observer.disconnect();
  }, [active, role, lang]);

  function onRoleKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const n = event.key === "Home" ? 0 : event.key === "End" ? roles.length - 1 : event.key === "ArrowDown" ? (active + 1) % roles.length : (active - 1 + roles.length) % roles.length;
    setActive(n);
    roleRefs.current[n]?.focus();
  }

  const pulsing = visible && !reducedMotion;
  const resume = withBase("/yashwant-bhyri-resume.pdf");

  return (
    <section ref={sectionRef} id="profile" className="vx-profile pf pf-fit vx-section-shell vx-accent-lime vx-page" data-vx-page data-role={role.id}>
      <header className="pf-head">
        <div>
          <span className="vx-lens-label">{tr(FIT.eyebrow)}</span>
          <h2>{tr(FIT.title)}</h2>
        </div>
        <p className="pf-fit-hint">{tr({ en: "Choose a role →", zh: "选择一个岗位 →" })}</p>
      </header>

      <div ref={bodyRef} className="pf-body">
        <div className="pf-roles" role="tablist" aria-label="Target roles" aria-orientation="vertical" onKeyDown={onRoleKeys}>
          <span className="pf-col-label">{tr({ en: "Roles I'm applying for", zh: "求职岗位" })}</span>
          {roles.map((item, index) => {
            const on = index === active;
            return (
              <button
                key={item.id}
                ref={(node) => { roleRefs.current[index] = node; }}
                type="button"
                role="tab"
                aria-selected={on}
                tabIndex={on ? 0 : -1}
                className="pf-role"
                data-active={on || undefined}
                onClick={() => setActive(index)}
              >
                <span className="pf-role-n">{String(index + 1).padStart(2, "0")}</span>
                <strong>{tr(item.title)}</strong>
                <small>{tr(item.summary)}</small>
                {on && <span className="pf-role-more"><span className="pf-why">{tr(item.aka)}</span></span>}
              </button>
            );
          })}
          <p className="pf-also">{tr(FIT.also)}</p>
        </div>

        <svg className="pf-wires" aria-hidden="true">
          {wires.map((wire, i) => (
            <g key={`${active}-${i}`} data-weight={3}>
              <path d={wire.d} className="pf-wire" />
              {pulsing && <circle r={3.5} className="pf-pulse"><animateMotion dur="2.6s" repeatCount="indefinite" path={wire.d} begin={`${i * 0.35}s`} /></circle>}
            </g>
          ))}
        </svg>

        <div className="pf-stack" role="tabpanel" key={role.id}>
          <div className="pf-fit-cols" aria-hidden="true"><span>{tr(FIT.asksLabel)}</span><span>{tr(FIT.provenLabel)}</span></div>
          {role.requirements.map((req, i) => (
            <div key={i} ref={(node) => { rowRefs.current[i] = node; }} className="pf-layer pf-req" data-weight={3} style={{ animationDelay: `${i * 60}ms` }}>
              <strong className="pf-req-ask">{tr(req.asks)}</strong>
              <ul className="pf-req-proofs">
                {req.proofs.map((p, j) => (
                  <li key={j}>
                    <a href={p.href === "resume" ? resume : PROJECT_PAGES.includes(p.href) ? withBase(`/${p.href.slice(1)}/`) : p.href} target={p.href === "resume" ? "_blank" : undefined} rel="noreferrer">
                      <span className="pf-ev" data-kind={p.evidence}>{tr(EVIDENCE_LABEL[p.evidence])}</span>
                      <span className="pf-req-text">{tr(p.text)}</span>
                      <i aria-hidden="true">↗</i>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="pf-tools"><small>{tr(FIT.toolsLabel)}</small>{role.tools.map((t) => <span key={t}>{t}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
