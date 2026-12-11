import { SERVING_WATERFALL, TRAINING_CURVE, type Bi } from "./content";

/* One signature figure per case study. Each is still at rest: lines draw once when the case
   enters view, and the packets only travel while the visitor hovers or focuses the case. */

function S({ v }: { v: Bi }) {
  if (v.en === v.zh) return <>{v.en}</>;
  return (<><tspan className="i-en">{v.en}</tspan><tspan className="i-zh">{v.zh}</tspan></>);
}
const b = (en: string, zh: string): Bi => ({ en, zh });

function Frame({ title, note, children }: { title: Bi; note?: Bi; children: React.ReactNode }) {
  return (
    <div className="fig">
      <div className="fig-head">
        <span><TitleText v={title} /></span>
        {note && <small><TitleText v={note} /></small>}
      </div>
      {children}
    </div>
  );
}
function TitleText({ v }: { v: Bi }) {
  if (v.en === v.zh) return <>{v.en}</>;
  return (<><span className="i-en">{v.en}</span><span className="i-zh" lang="zh-CN">{v.zh}</span></>);
}

/** Interview AI: voice in, four agents converge on one question, voice and evidence out. */
export function InterviewFigure() {
  const agents = [
    { x: 70, y: 150, l: b("Concept", "概念") },
    { x: 150, y: 120, l: b("Weakness", "薄弱点") },
    { x: 250, y: 120, l: b("Claims", "简历核验") },
    { x: 330, y: 150, l: b("Reasoning", "推理") },
  ];
  const hub = { x: 200, y: 200 };
  const bars = [6, 14, 22, 12, 26, 18, 8, 20, 28, 16, 10, 24, 14, 6];
  return (
    <Frame title={b("One answer, four perspectives, one next question", "一个回答，四个视角，一个下一题")}>
      <svg viewBox="0 0 400 300" className="fig-svg" role="img" aria-label="Candidate voice flows to transcript, four agents and an orchestrator">
        {/* voice */}
        <g transform="translate(24 40)">
          {bars.map((h, i) => <rect key={i} className="wave" x={i * 7} y={18 - h / 2} width="3.5" height={h} rx="1.75" style={{ ["--i" as string]: i }} />)}
          <text x="0" y="-12" className="t-sm"><S v={b("Candidate speaks", "候选人作答")} /></text>
        </g>
        <path className="wire" d="M128 58 H 214" />
        {/* transcript */}
        <g transform="translate(222 34)">
          <rect className="box" width="154" height="48" rx="8" />
          <rect className="line" x="12" y="13" width="110" height="4" rx="2" />
          <rect className="line" x="12" y="23" width="84" height="4" rx="2" />
          <rect className="line dim" x="12" y="33" width="62" height="4" rx="2" />
          <text x="0" y="-6" className="t-sm"><S v={b("Live transcript", "实时转写")} /></text>
        </g>
        {/* agents → hub */}
        {agents.map((a, i) => <path key={i} id={`ag${i}`} className="wire" d={`M${a.x} ${a.y} Q ${(a.x + hub.x) / 2} ${a.y + 30} ${hub.x} ${hub.y}`} />)}
        <path className="wire" d="M299 82 C 299 100, 230 96, 205 186" />
        {agents.map((a, i) => (
          <g key={i}>
            <circle className="node" cx={a.x} cy={a.y} r="7" />
            <text x={a.x} y={a.y - 13} textAnchor="middle" className="t-sm"><S v={a.l} /></text>
            <circle className="packet" r="3" style={{ offsetPath: `path("M${a.x} ${a.y} Q ${(a.x + hub.x) / 2} ${a.y + 30} ${hub.x} ${hub.y}")`, ["--d" as string]: `${i * 0.25}s` }} />
          </g>
        ))}
        <circle className="hub" cx={hub.x} cy={hub.y} r="16" />
        <circle className="hub-core" cx={hub.x} cy={hub.y} r="5" />
        <text x={hub.x} y={hub.y + 32} textAnchor="middle" className="t-md"><S v={b("Orchestrator", "编排器")} /></text>
        {/* outputs */}
        <path className="wire" d="M184 210 C 130 230, 100 250, 86 262" />
        <path className="wire" d="M216 210 C 270 230, 300 250, 314 262" />
        <g transform="translate(6 262)">
          <rect className="box accent" width="160" height="28" rx="7" />
          <text x="80" y="18" textAnchor="middle" className="t-sm strong"><S v={b("Next question · ~900 ms", "下一题 · 约 900 ms")} /></text>
        </g>
        <g transform="translate(234 262)">
          <rect className="box" width="160" height="28" rx="7" />
          <text x="80" y="18" textAnchor="middle" className="t-sm strong"><S v={b("Evidence report", "证据报告")} /></text>
        </g>
      </svg>
    </Frame>
  );
}

/** Post-training: accuracy rises stage by stage; lean RL keeps it with fewer tokens. */
export function TrainingFigure() {
  const pts = TRAINING_CURVE;
  const X = (i: number) => 46 + i * 78;
  const Y = (acc: number) => 200 - (acc / 100) * 170;
  const line = pts.map((p, i) => `${i ? "L" : "M"}${X(i)} ${Y(p.acc)}`).join(" ");
  const maxTok = Math.max(...pts.map((p) => p.tokens));
  const [rl4, lean] = [pts[3], pts[4]];
  const saving = Math.round(100 * (1 - lean.tokens / rl4.tokens));
  return (
    <Frame title={b("Tasks solved at each training stage", "各训练阶段的任务解决率")} note={b("simulated 96-task study", "96 题模拟研究")}>
      <svg viewBox="0 0 400 300" className="fig-svg" role="img" aria-label={`Accuracy rises from ${pts[0].acc}% to ${pts[4].acc}%`}>
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line className="grid" x1="36" x2="380" y1={Y(g)} y2={Y(g)} />
            <text x="30" y={Y(g) + 3} textAnchor="end" className="t-xs">{g}%</text>
          </g>
        ))}
        <path className="area" d={`${line} L ${X(pts.length - 1)} 200 L ${X(0)} 200 Z`} />
        <path className="curve" d={line} pathLength={1} />
        {pts.map((p, i) => (
          <g key={i} className="pt" style={{ ["--i" as string]: i }}>
            <circle cx={X(i)} cy={Y(p.acc)} r="4.5" />
            <text x={X(i)} y={Y(p.acc) - 11} textAnchor="middle" className="t-sm strong">{p.acc}%</text>
            <text x={X(i)} y="216" textAnchor="middle" className="t-xs"><S v={p.stage} /></text>
            <rect className={`tok ${i >= 3 ? "on" : ""}`} x={X(i) - 14} y={276 - (p.tokens / maxTok) * 40} width="28" height={(p.tokens / maxTok) * 40} rx="3" />
          </g>
        ))}
        <text x="36" y="236" className="t-xs"><S v={b("tokens / task", "每题 token")} /></text>
        <text x={X(4) + 18} y={276 - (lean.tokens / maxTok) * 40 - 6} textAnchor="end" className="t-sm strong accent">−{saving}%</text>
      </svg>
    </Frame>
  );
}

/** Inference: GPU time per correct answer, one lever at a time. */
export function ServingFigure() {
  const rows = SERVING_WATERFALL;
  const max = rows[0].cost;
  const W = (c: number) => (c / max) * 220;
  const saving = Math.round(100 * (1 - rows[rows.length - 1].cost / max));
  return (
    <Frame title={b("GPU time per correct answer, lever by lever", "每个正确答案的 GPU 时间，逐项拆解")} note={b("simulated 96-request cohort", "96 请求模拟实验")}>
      <svg viewBox="0 0 400 300" className="fig-svg" role="img" aria-label={`GPU time per correct answer falls ${saving}%`}>
        {rows.map((r, i) => {
          const y = 22 + i * 56;
          const prev = i ? rows[i - 1].cost : r.cost;
          return (
            <g key={i} className="wf" style={{ ["--i" as string]: i }}>
              <text x="0" y={y + 5} className="t-sm strong"><S v={r.stage} /></text>
              <rect className="track" x="110" y={y - 8} width="220" height="18" rx="4" />
              {i > 0 && <rect className="saved" x={110 + W(r.cost)} y={y - 8} width={Math.max(0, W(prev) - W(r.cost))} height="18" rx="4" />}
              <rect className={`fill ${i === rows.length - 1 ? "final" : ""}`} x="110" y={y - 8} width={W(r.cost)} height="18" rx="4" />
              <text x="338" y={y + 5} className="t-sm strong">{r.cost.toFixed(2)}</text>
              <text x="110" y={y + 25} className="t-xs"><S v={r.moves} />{i > 0 && prev - r.cost > 0.005 ? <tspan className="accent">{`  −${Math.max(1, Math.round(100 * (1 - r.cost / prev)))}%`}</tspan> : null}</text>
            </g>
          );
        })}
        <line className="grid" x1="0" x2="400" y1="246" y2="246" />
        <text x="0" y="272" className="t-xs"><S v={b("GPU-seconds per correct answer", "每个正确答案的 GPU 秒")} /></text>
        <text x="400" y="274" textAnchor="end" className="t-lg accent">−{saving}%</text>
      </svg>
    </Frame>
  );
}

/** Medical AI: three retrieval signals fuse into a cited claim, two gates check it, a clinician decides. */
export function MedicalFigure() {
  const lanes = [
    { y: 40, l: b("Dense · MedCPT", "稠密 · MedCPT") },
    { y: 84, l: b("Keyword · BM25", "关键词 · BM25") },
    { y: 128, l: b("Rerank · BioLinkBERT", "重排 · BioLinkBERT") },
  ];
  const merge = { x: 214, y: 84 };
  return (
    <Frame title={b("Evidence first, two checks, then a human", "先找证据，两道校验，再交给医生")}>
      <svg viewBox="0 0 400 300" className="fig-svg" role="img" aria-label="Three retrieval signals merge into a cited claim, checked by two gates, reviewed by a clinician">
        {lanes.map((ln, i) => {
          const d = `M150 ${ln.y} C 185 ${ln.y}, 190 ${merge.y}, ${merge.x} ${merge.y}`;
          return (
            <g key={i}>
              <rect className="box" x="0" y={ln.y - 14} width="146" height="28" rx="7" />
              <text x="12" y={ln.y + 4} className="t-sm"><S v={ln.l} /></text>
              <path className="wire" d={d} />
              <circle className="packet" r="3" style={{ offsetPath: `path("${d}")`, ["--d" as string]: `${i * 0.3}s` }} />
            </g>
          );
        })}
        <g transform={`translate(${merge.x} ${merge.y - 26})`}>
          <rect className="box accent" width="170" height="52" rx="9" />
          <text x="14" y="22" className="t-sm strong"><S v={b("Cited hypothesis", "带引用的假设")} /></text>
          <text x="14" y="39" className="t-xs"><S v={b("claim · source · uncertainty", "结论 · 来源 · 不确定性")} /></text>
        </g>
        <path className="wire" d="M299 110 V 150" />
        <g transform="translate(150 150)">
          <rect className="box gate" width="110" height="34" rx="8" />
          <text x="55" y="21" textAnchor="middle" className="t-sm"><S v={b("NLI check", "NLI 校验")} /></text>
        </g>
        <g transform="translate(270 150)">
          <rect className="box gate" width="110" height="34" rx="8" />
          <text x="55" y="21" textAnchor="middle" className="t-sm"><S v={b("DSM rules", "DSM 规则")} /></text>
        </g>
        <path className="wire" d="M205 184 C 205 210, 250 210, 265 226" />
        <path className="wire" d="M325 184 C 325 210, 290 210, 275 226" />
        <g transform="translate(160 226)">
          <rect className="box human" width="220" height="44" rx="10" />
          <circle cx="24" cy="22" r="7" className="human-dot" />
          <text x="40" y="20" className="t-sm strong"><S v={b("Clinician decides", "医生做出判断")} /></text>
          <text x="40" y="35" className="t-xs"><S v={b("edits, accepts or rejects", "可编辑、采纳或驳回")} /></text>
        </g>
        <text x="0" y="12" className="t-xs"><S v={b("From the session: speech, affect and memory", "来自会谈：语音、情绪与记忆")} /></text>
      </svg>
    </Frame>
  );
}

export const FIGURES: Record<string, () => React.ReactNode> = {
  "interview-ai": InterviewFigure,
  "post-training": TrainingFigure,
  inference: ServingFigure,
  "medical-ai": MedicalFigure,
};
