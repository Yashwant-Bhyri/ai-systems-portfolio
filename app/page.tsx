import QRCode from "qrcode";
import {
  CONTACT, EVIDENCE_LABEL, EXPERIENCE, FIT, HERO, NAV, PROJECTS, RESUME, SITE_URL, STACK, WORK, GITHUB, linkTo, type Project,
} from "./home/content";
import { CaseExplorer, CopyButton, EvidenceTag, FitTabs, LangToggle, PageEffects } from "./home/islands";
import { T } from "./home/t";
import { FIGURES } from "./home/visuals";
import "./home/home.css";

/**
 * The home page is read, not watched: one idea per screen, in the order a recruiter reads a résumé.
 * Depth is a click away (each case study opens in place) and the original films and laboratories
 * live on their own routes.
 */
export default async function Home() {
  const qr = await QRCode.toString(`${SITE_URL}/`, { type: "svg", margin: 0, color: { dark: "#0a0b0d", light: "#00000000" }, errorCorrectionLevel: "M" });
  return (
    <>
      <a className="skip" href="#work">Skip to work</a>
      <PageEffects />
      <header className="top">
        <a className="brand" href="#top" aria-label="Yashwant Bhyri, top of page">
          <span className="mark" aria-hidden="true">YB</span>
          <span className="who"><strong>Yashwant Bhyri</strong><small><T v={{ en: "AI Engineer", zh: "AI 工程师" }} /></small></span>
        </a>
        <nav className="nav" aria-label="Sections">
          {NAV.map((n) => <a key={n.href} href={n.href}><T v={n.label} /></a>)}
        </nav>
        <div className="top-actions">
          <LangToggle />
          <a className="btn btn-primary btn-sm" href={RESUME} target="_blank" rel="noreferrer"><T v={HERO.ctaResume} /></a>
        </div>
      </header>

      <main id="top">
        <Hero />
        <Work />
        <Experience />
        <Fit />
        <Contact qr={qr} />
      </main>

      <footer className="foot">
        <div className="wrap foot-in">
          <span>© 2026 Yashwant Bhyri</span>
          <nav aria-label="Deep dives">
            <a href={linkTo("/tour/")}><T v={{ en: "Guided tour", zh: "导览模式" }} /></a>
            <a href={linkTo("/interview-ai/")}><T v={{ en: "Interview AI", zh: "AI 面试" }} /></a>
            <a href={linkTo("/post-training/")}><T v={{ en: "Post-training lab", zh: "后训练实验室" }} /></a>
            <a href={linkTo("/inference/")}><T v={{ en: "Inference lab", zh: "推理实验室" }} /></a>
            <a href={linkTo("/medical-ai/")}><T v={{ en: "Medical AI", zh: "医疗 AI" }} /></a>
            <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="kicker"><i className="dot" aria-hidden="true" /><T v={HERO.kicker} /></p>
        <h1 id="hero-title"><T v={HERO.title} /></h1>
        <p className="lede"><T v={HERO.lede} /></p>
        <div className="cta">
          <a className="btn btn-primary" href="#work"><T v={HERO.ctaWork} /> <span aria-hidden="true">↓</span></a>
          <a className="btn" href={RESUME} target="_blank" rel="noreferrer"><T v={HERO.ctaResume} /> <span aria-hidden="true">↗</span></a>
          <a className="btn btn-ghost" href="#contact"><T v={HERO.ctaContact} /></a>
        </div>
        <dl className="facts">
          {HERO.facts.map((f, i) => (
            <div key={i}><dt><T v={f.value} /></dt><dd><T v={f.label} /></dd></div>
          ))}
        </dl>
        <p className="orgs"><span><T v={HERO.orgsLabel} /></span>{HERO.orgs.map((o) => <b key={o}>{o}</b>)}</p>
      </div>
      <figure className="stack" aria-labelledby="stack-title">
        <figcaption>
          <strong id="stack-title"><T v={STACK.title} /></strong>
          <small><T v={STACK.note} /></small>
        </figcaption>
        <ol>
          {STACK.layers.map((layer, i) => (
            <li key={layer.id} className="layer" style={{ ["--i" as string]: i }}>
              <div className="layer-name"><strong><T v={layer.label} /></strong><small><T v={layer.skills} /></small></div>
              <ul>
                {layer.items.map((item) => (
                  <li key={item.label.en}><a href={item.href} data-accent={item.accent} data-p={item.href.slice(1)}><T v={item.label} /></a></li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <i className="signal" aria-hidden="true" />
      </figure>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="eyebrow"><T v={WORK.eyebrow} /></p>
          <h2 id="work-title"><T v={WORK.title} /></h2>
          <p className="section-sub"><T v={WORK.sub} /></p>
        </header>
        <div className="cases">
          {PROJECTS.map((p) => <Case key={p.id} p={p} />)}
        </div>
        <p className="tour-note" data-reveal>
          <T v={WORK.tourNote} /> <a href={linkTo("/tour/")}><T v={WORK.tourLink} /> →</a>
        </p>
      </div>
    </section>
  );
}

function Case({ p }: { p: Project }) {
  const Figure = FIGURES[p.id];
  return (
    <article id={p.id} className="case" data-accent={p.accent} aria-labelledby={`${p.id}-name`} data-reveal>
      <div className="case-main">
        <p className="case-cat">
          <span className="num">{p.number}</span>
          <span><T v={p.category} /></span>
          <EvidenceTag kind={p.evidence} label={EVIDENCE_LABEL[p.evidence]} />
        </p>
        <h3 id={`${p.id}-name`}><T v={p.name} /></h3>
        <dl className="case-text">
          <div><dt><T v={WORK.whatLabel} /></dt><dd><T v={p.what} /></dd></div>
          <div><dt><T v={WORK.roleLabel} /></dt><dd><T v={p.role} /></dd></div>
        </dl>
        <ul className="metrics">
          {p.metrics.map((m, i) => <li key={i}><strong>{m.value}</strong><span><T v={m.label} /></span></li>)}
        </ul>
        <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
      <div className="case-visual">
        <Figure />
      </div>
      <div className="case-more">
        <CaseExplorer
          id={p.id}
          steps={p.steps}
          achieved={p.achieved}
          simulated={p.evidence === "simulated"}
          labels={{ howTab: WORK.howTab, achievedTab: WORK.achievedTab, close: WORK.close, input: WORK.input, operation: WORK.operation, output: WORK.output, prev: WORK.prev, next: WORK.next, stepOf: WORK.stepOf, simulated: EVIDENCE_LABEL.simulated }}
        />
        <a className="deep" href={linkTo(p.deep.href)}><T v={p.deep.label} /> <span aria-hidden="true">↗</span></a>
      </div>
    </article>
  );
}

function Experience() {
  const e = EXPERIENCE;
  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="eyebrow"><T v={e.eyebrow} /></p>
          <h2 id="exp-title"><T v={e.title} /></h2>
        </header>
        <div className="exp">
          <aside className="edu" data-reveal>
            <p className="edu-school"><T v={e.education.school} /></p>
            <p className="edu-degree"><T v={e.education.degree} /></p>
            <ul>{e.education.honours.map((h, i) => <li key={i}><T v={h} /></li>)}</ul>
          </aside>
          <ol className="timeline">
            {e.roles.map((r, i) => (
              <li key={i} className="job" data-reveal>
                <div className="job-when"><T v={r.when} /><small><T v={r.place} /></small></div>
                <div className="job-body">
                  <p className="job-org">{r.org} <EvidenceTag kind={r.evidence} label={EVIDENCE_LABEL[r.evidence]} /></p>
                  <h3><T v={r.role} /></h3>
                  <p className="job-line"><T v={r.line} /></p>
                  <ul className="job-metrics">{r.metrics.map((m, k) => <li key={k}><strong>{m.value}</strong> <T v={m.label} /></li>)}</ul>
                  <ul className="tags small">{r.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <h3 className="builds-title" data-reveal><T v={e.buildsLabel} /></h3>
        <ul className="builds">
          {e.builds.map((x, i) => (
            <li key={i} data-reveal>
              <p className="build-meta">{x.meta}</p>
              <h4><T v={x.title} /></h4>
              <p><T v={x.line} /></p>
              <ul className="tags small">{x.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              {x.href && <a href={x.href} target="_blank" rel="noreferrer">GitHub ↗</a>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Fit() {
  return (
    <section id="fit" className="section" aria-labelledby="fit-title">
      <div className="wrap">
        <header className="section-head" data-reveal>
          <p className="eyebrow"><T v={FIT.eyebrow} /></p>
          <h2 id="fit-title"><T v={FIT.title} /></h2>
          <p className="section-sub"><T v={FIT.sub} /></p>
        </header>
        <div data-reveal>
          <FitTabs roles={FIT.roles} labels={{ asks: FIT.asksLabel, proven: FIT.provenLabel, tools: FIT.toolsLabel }} evidence={EVIDENCE_LABEL} />
        </div>
        <p className="also" data-reveal><T v={FIT.also} /></p>
      </div>
    </section>
  );
}

function Contact({ qr }: { qr: string }) {
  const c = CONTACT;
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact-in">
        <div data-reveal>
          <p className="eyebrow"><T v={c.eyebrow} /></p>
          <h2 id="contact-title"><T v={c.title} /></h2>
          <p className="section-sub"><T v={c.sub} /></p>
          <ul className="channels">
            {c.channels.map((ch) => (
              <li key={ch.value}>
                <span className="ch-label"><T v={ch.label} /></span>
                {ch.href ? <a href={ch.href} target={ch.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{ch.value}</a> : <span className="ch-value">{ch.value}</span>}
                {ch.copy && <CopyButton value={ch.value} labels={{ copy: c.copy, copied: c.copied }} />}
              </li>
            ))}
          </ul>
          <div className="cta">
            <a className="btn btn-primary" href={`mailto:${c.channels[0].value}?subject=${encodeURIComponent("Opportunity for Yashwant Bhyri")}`}><T v={{ en: "Email me", zh: "发邮件" }} /></a>
            <a className="btn" href={RESUME} target="_blank" rel="noreferrer"><T v={HERO.ctaResume} /> <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <figure className="qr" data-reveal>
          <div className="qr-code" dangerouslySetInnerHTML={{ __html: qr }} />
          <figcaption><T v={c.qrLabel} /><small>{SITE_URL.replace(/^https?:\/\//, "")}</small></figcaption>
        </figure>
      </div>
    </section>
  );
}
