/**
 * Everything the home page says, in both languages, assembled on the server at build time.
 * Stage walkthroughs and results come from the same sources as the deep dives, so the home page
 * and the laboratories can never disagree. Simulated figures are marked as such wherever they appear.
 */
import { en } from "../i18n/en";
import { zh } from "../i18n/zh";
import { zhOf } from "../i18n/zh-lookup";
import { INFERENCE_STEPS, TRAINING_STEPS } from "../compute-projects";
import { INFERENCE_CONCLUSION, INFERENCE_SAVING, TRAINING_CONCLUSION, TRAINING_RESULT } from "../posters/conclusion-data";
import type { StoryStep } from "../i18n/types";

export type Bi = { en: string; zh: string };
const b = (enText: string, zhText: string): Bi => ({ en: enText, zh: zhText });
/** Chinese from the site's existing glossary, English when there is none. */
const ZH: Record<string, string> = {
  "Making it smarter": "让模型更聪明",
  "imitates verified reasoning": "模仿经过验证的推理",
  "Correctness RL (GRPO)": "正确性强化学习 (GRPO)",
  "learns from outcomes its tests check": "从测试可验证的结果中学习",
  "4× thinking budget": "4 倍思考预算",
  "same weights, more room to reason": "权重不变，给推理更多空间",
  "Making it affordable": "让成本可承受",
  "Lean RL": "精简 RL",
  "charges for every token": "每个 token 都计入成本",
  "Elastic RL on 64 GPUs": "64 卡弹性 RL",
  "RL steps in the same 14 minutes": "同样 14 分钟内完成的 RL 步数",
  "Regression audit": "回归审计",
  "tasks gained and lost, each one named": "逐题列出得到与失去的任务",
  "Training raises what the model can do, the thinking budget lets it use that ability, and lean RL makes it affordable. Accuracy and cost have to be read together, so every step reports both.":
    "训练提升模型的能力上限，思考预算让它发挥出来，精简 RL 让成本可承受。准确率与成本必须一起看，所以每一步都同时报告两者。",
  "96 synthetic tasks on a simulated model; not a measured Qwen3-4B run": "96 道合成任务，基于模拟模型；并非 Qwen3-4B 的实测结果",
  "Cheaper execution": "更低的执行成本",
  "Free-worker scheduling": "空闲 worker 调度",
  "no worker idles while a request waits": "有请求在等时，不让任何 worker 空闲",
  "Prefix reuse": "前缀复用",
  "a shared document is read once": "共享文档只读取一次",
  "FP8 weights and KV": "FP8 权重与 KV",
  "Serving under load": "高负载下的推理服务",
  "Chunked prefill": "分块预填充",
  "worst pause in a live answer": "流式回答中的最长卡顿",
  "Speculative decoding": "投机解码",
  "serial calls of the large model": "大模型串行调用次数",
  "Cache-aware routing": "缓存感知路由",
  "first token on the warm replica": "热副本上的首 token",
  "CPU/GPU overlap": "CPU/GPU 重叠",
  "four decode steps": "4 个解码步",
  "Each lever moves a different number: scheduling removes the wait, reuse removes the prompt read, and only faster decode moves the bill, because writing answers is where the GPU time goes.":
    "每个手段改变的是不同的指标：调度消除等待，复用省掉重复读取 prompt，而只有更快的解码才真正降低账单——因为 GPU 时间主要花在生成答案上。",
  "96 synthetic requests; costs from a roofline calibrated on published H100 specs": "96 个合成请求；成本来自按 H100 公开规格校准的 roofline 模型",
};
const auto = (s: string): Bi => ({ en: s, zh: ZH[s] ?? zhOf(s) ?? s.replace(/ ms per token$/, " 毫秒 / token") });
const clean = (s: string) => s.replace(/[⟪⟫*]/g, "");
const pc = (n: number) => Math.round((100 * n) / 96);

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://yashwant-bhyri.github.io/ai-systems-portfolio").replace(/\/$/, "");
export const RESUME = `${BASE}/yashwant-bhyri-resume.pdf`;
export const GITHUB = "https://github.com/Yashwant-Bhyri";
export const EMAIL = "123040005@link.cuhk.edu.cn";
export const linkTo = (path: string) => `${BASE}${path}`;

export type Evidence = "shipped" | "internship" | "research" | "simulated" | "prototype";
export const EVIDENCE_LABEL: Record<Evidence, Bi> = {
  shipped: b("Shipped", "已上线"),
  internship: b("Internship", "实习"),
  research: b("Research", "科研"),
  simulated: b("Simulated study", "模拟研究"),
  prototype: b("R&D prototype", "研发原型"),
};

// ───────────────────────────── hero ─────────────────────────────

export const HERO = {
  kicker: b("AI Engineer · open to Agent, AI Systems & LLM Inference roles", "AI 工程师 · 求职方向：Agent 开发 / AI 系统 / LLM 推理"),
  title: b("I build AI systems end to end.", "我做端到端的 AI 系统。"),
  lede: b(
    "From the agents people talk to, down to the model that reasons and the GPUs that serve it. Year 4 Computer Science at CUHK-Shenzhen, currently an AI Agent Development intern at Wondershare Filmora.",
    "从用户直接对话的智能体，到负责推理的模型，再到承载服务的 GPU。香港中文大学（深圳）计算机专业大四，现任万兴科技 Filmora AI Agent 开发实习生。",
  ),
  facts: [
    { value: b("CUHK-Shenzhen", "港中大（深圳）"), label: b("B.Eng. Computer Science · 2027 · CUHK QS #18", "计算机工学学士 · 2027 届 · CUHK QS #18") },
    { value: b("Wondershare", "万兴科技"), label: b("AI Agent Development intern, Filmora · now", "Filmora AI Agent 开发实习生 · 在职") },
    { value: b("250+", "250+"), label: b("real interviews run by an AI system I built", "场真实面试由我构建的 AI 系统完成") },
  ],
  orgsLabel: b("Worked with", "合作机构"),
  orgs: ["Wondershare Filmora", "Optek Microelectronics", "BIRD-SQL · HKU × Alibaba", "CUHK-SZ NLP Group", "Lalamove R&D"],
  ctaWork: b("See my work", "查看作品"),
  ctaResume: b("Résumé (PDF)", "简历 (PDF)"),
  ctaContact: b("Contact", "联系我"),
};

export const STACK = {
  title: b("One engineer, the whole stack", "一个人，打通整条链路"),
  note: b("Every layer links to the work that proves it.", "每一层都链接到对应的实际作品。"),
  layers: [
    {
      id: "product", label: b("Product & agents", "产品与智能体"),
      skills: b("multi-agent systems · tool use · voice · RAG", "多智能体 · 工具调用 · 语音 · RAG"),
      items: [
        { label: b("Interview AI", "AI 面试"), href: "#interview-ai", accent: "lime" },
        { label: b("Medical AI", "医疗 AI"), href: "#medical-ai", accent: "cyan" },
        { label: b("Wondershare AIGC", "万兴 AIGC"), href: "#experience", accent: "violet" },
      ],
    },
    {
      id: "eval", label: b("Evaluation & safety", "评测与安全"),
      skills: b("eval gates · benchmarks · guardrails", "评测门禁 · 基准测试 · 护栏"),
      items: [
        { label: b("Interview AI", "AI 面试"), href: "#interview-ai", accent: "lime" },
        { label: b("Medical AI", "医疗 AI"), href: "#medical-ai", accent: "cyan" },
        { label: b("BIRD-SQL benchmark", "BIRD-SQL 基准"), href: "#experience", accent: "blue" },
      ],
    },
    {
      id: "model", label: b("Model training", "模型训练"),
      skills: b("SFT · LoRA · GRPO · test-time scaling", "SFT · LoRA · GRPO · 测试时扩展"),
      items: [
        { label: b("Post-training", "后训练"), href: "#post-training", accent: "rose" },
        { label: b("Hallucination research", "幻觉检测研究"), href: "#experience", accent: "blue" },
      ],
    },
    {
      id: "serving", label: b("Serving & hardware", "推理与硬件"),
      skills: b("batching · KV cache · FP8 · edge INT8", "批处理 · KV 缓存 · FP8 · 端侧 INT8"),
      items: [
        { label: b("Inference", "推理优化"), href: "#inference", accent: "amber" },
        { label: b("Edge audio model", "端侧音频模型"), href: "#experience", accent: "blue" },
      ],
    },
  ],
};

// ───────────────────────────── work ─────────────────────────────

export type Step = { label: Bi; title: Bi; explanation: Bi; input: Bi; operation: Bi; output: Bi; tags: string[] };
export type Achieved =
  | { kind: "proof"; rows: { label: Bi; value: Bi; detail: Bi }[]; note?: Bi }
  | { kind: "table"; verdict: Bi; groups: { title: Bi; rows: { what: Bi; how: Bi; result: string }[] }[]; learned: Bi; note: Bi };
export type Metric = { value: string; label: Bi };
export type Project = {
  id: string;
  accent: "lime" | "rose" | "amber" | "cyan";
  number: string;
  category: Bi;
  name: Bi;
  evidence: Evidence;
  what: Bi;
  role: Bi;
  metrics: Metric[];
  bars?: { label: Bi; from: number; to: number; fromLabel: string; toLabel: string; caption: Bi };
  flow: Bi[];
  tags: string[];
  deep: { href: string; label: Bi };
  steps: Step[];
  achieved: Achieved;
};

const KEEP = new Set(["WebRTC", "WebSockets", "FastAPI", "OpenRouter", "PyTorch", "TensorRT", "DeBERTaV3", "BioLinkBERT", "MedCPT", "SenseVoice", "LLMGateway"]);
const humanTags = (signals: readonly string[]) =>
  signals.slice(0, 5).map((s) => (KEEP.has(s) ? s : s.replace(/([a-z])([A-Z])/g, "$1 $2")).replace(/^LLMGateway$/, "LLM gateway").replace(/^DeBERTaV3$/, "DeBERTa-v3"));

function stepsFromDictionaries(enSteps: readonly StoryStep[], zhSteps: readonly StoryStep[]): Step[] {
  return enSteps.map((s, i) => {
    const z = zhSteps[i] ?? s;
    return {
      label: b(s.label, z.label), title: b(clean(s.title), clean(z.title)), explanation: b(s.explanation, z.explanation),
      input: b(s.input, z.input), operation: b(s.operation, z.operation), output: b(s.output, z.output), tags: humanTags(s.signals),
    };
  });
}
function stepsFromLookup(steps: readonly StoryStep[]): Step[] {
  return steps.map((s) => ({
    label: auto(s.label), title: auto(s.title), explanation: auto(s.explanation),
    input: auto(s.input), operation: auto(s.operation), output: auto(s.output), tags: s.signals.slice(0, 5),
  }));
}
const proofRows = (enRows: readonly { label: string; value: string; detail: string }[], zhRows: readonly { label: string; value: string; detail: string }[]) =>
  enRows.map((r, i) => ({ label: b(r.label, zhRows[i]?.label ?? r.label), value: b(r.value, zhRows[i]?.value ?? r.value), detail: b(r.detail, zhRows[i]?.detail ?? r.detail) }));
const tableFrom = (c: typeof TRAINING_CONCLUSION, verdictZh: string): Achieved => ({
  kind: "table",
  verdict: b(clean(c.verdict), verdictZh),
  groups: c.groups.map((g) => ({ title: auto(g.title), rows: g.rows.map((r) => ({ what: auto(r.what), how: auto(r.how), result: r.result })) })),
  learned: auto(c.learned ?? ""),
  note: auto(c.note ?? ""),
});

const enP = en.projects as unknown as Record<string, { steps: StoryStep[]; proof: { label: string; value: string; detail: string }[] }>;
const zhP = zh.projects as unknown as typeof enP;

const accFrom = pc(TRAINING_RESULT.from), accTo = pc(TRAINING_RESULT.to);
const p95 = INFERENCE_CONCLUSION.measures![1];
const flips = TRAINING_CONCLUSION.groups[1].rows[2].result;

export const PROJECTS: Project[] = [
  {
    id: "interview-ai", accent: "lime", number: "01",
    category: b("Real-time AI interviewing platform", "实时 AI 面试平台"),
    name: b("Antigravity", "Antigravity"),
    evidence: "shipped",
    what: b(
      "Software that runs a live technical interview by voice. It listens, asks the next question, adapts to each answer, and hands the recruiter a report where every judgement points back to what the candidate said.",
      "通过语音进行实时技术面试的软件：倾听候选人、提出下一题、根据每个回答动态调整，最后交给招聘方一份报告，其中每个结论都能追溯到候选人的原话。",
    ),
    role: b(
      "I built the multi-agent orchestration and decision engine: the part that decides what to ask next, and why.",
      "我构建了多智能体编排与决策引擎——决定下一题问什么、以及为什么这样问的核心部分。",
    ),
    metrics: [
      { value: "250+", label: b("completed interviews", "场已完成的面试") },
      { value: "~900 ms", label: b("to choose and ask the next question", "选出并提出下一题") },
      { value: "4", label: b("specialist agents review every answer", "个专家智能体并行分析每个回答") },
    ],
    flow: [b("Candidate speaks", "候选人作答"), b("Live transcript", "实时转写"), b("Agents decide", "智能体决策"), b("Voice reply + report", "语音回应 + 报告")],
    tags: ["WebRTC", "Deepgram STT", "LLM routing", "Multi-agent", "Redis", "FastAPI", "React"],
    deep: { href: "/interview-ai/", label: b("Interactive deep dive", "交互式深度讲解") },
    steps: stepsFromDictionaries(enP.antigravity.steps, zhP.antigravity.steps),
    achieved: { kind: "proof", rows: proofRows(enP.antigravity.proof, zhP.antigravity.proof) },
  },
  {
    id: "post-training", accent: "rose", number: "02",
    category: b("Reasoning model post-training", "大模型后训练与推理能力"),
    name: b("Advanced post-training", "推理模型后训练"),
    evidence: "simulated",
    what: b(
      "Teaching a small open model, Qwen3-4B, to reason better on maths and code, then getting the same answers out of it with fewer tokens.",
      "让小型开源模型 Qwen3-4B 在数学与代码推理上更强，再让它用更少的 token 给出同样的答案。",
    ),
    role: b(
      "I designed the training path (SFT + LoRA → GRPO → test-time scaling → lean RL) and an evaluation that always reports accuracy and compute together.",
      "我设计了训练路径（SFT + LoRA → GRPO → 测试时扩展 → Lean RL），以及始终同时报告准确率与算力成本的评测方法。",
    ),
    metrics: [
      { value: `${accFrom}% → ${accTo}%`, label: b("of tasks solved", "任务解决率") },
      { value: `−${TRAINING_RESULT.fewer}%`, label: b("tokens for the same answers", "同样答案所需 token") },
      { value: flips, label: b("tasks gained / lost, each one named", "任务得 / 失，逐题列出") },
    ],
    bars: { label: b("Tasks solved", "任务解决率"), from: accFrom, to: accTo, fromLabel: "Base", toLabel: "After RL", caption: b("96-task simulated study of Qwen3-4B", "Qwen3-4B 的 96 题模拟研究") },
    flow: [b("Curate reasoning data", "整理推理数据"), b("SFT + LoRA", "SFT + LoRA"), b("GRPO policy update", "GRPO 策略更新"), b("Verify + evaluate", "验证与评测")],
    tags: ["Qwen3-4B", "SFT", "LoRA", "GRPO", "DPO", "Test-time scaling", "PyTorch"],
    deep: { href: "/post-training/", label: b("Open the results laboratory", "进入结果实验室") },
    steps: stepsFromLookup(TRAINING_STEPS),
    achieved: tableFrom(TRAINING_CONCLUSION, `同一个 4B 基座模型，解决的任务从 ${TRAINING_CONCLUSION.measures![0].from} 道提升到 ${TRAINING_CONCLUSION.measures![0].to} 道（共 96 道），之后又用少 ${TRAINING_RESULT.fewer}% 的 token 保住了这些答案`),
  },
  {
    id: "inference", accent: "amber", number: "03",
    category: b("LLM serving & GPU efficiency", "LLM 推理服务与 GPU 效率"),
    name: b("Inference optimization", "推理优化"),
    evidence: "simulated",
    what: b(
      "Making the same model answer the same questions with less GPU time, and keeping answers streaming smoothly when traffic spikes.",
      "让同一个模型用更少的 GPU 时间回答同样的问题，并在流量高峰时依然保持流畅的流式输出。",
    ),
    role: b(
      "I modelled a serving pipeline end to end and measured each optimisation on its own: scheduling, prefix caching, FP8, chunked prefill, speculative decoding and cache-aware routing.",
      "我端到端建模了一条推理服务链路，并逐项度量每个优化：调度、前缀缓存、FP8、分块预填充、投机解码与缓存感知路由。",
    ),
    metrics: [
      { value: `−${INFERENCE_SAVING}%`, label: b("GPU time per correct answer", "每个正确答案的 GPU 时间") },
      { value: `${p95.from} → ${p95.to} s`, label: b("slowest 5% of requests (p95)", "最慢 5% 请求 (P95)") },
      { value: "0", label: b("correct answers lost", "正确答案损失") },
    ],
    bars: { label: b("GPU time per correct answer", "每个正确答案的 GPU 时间"), from: 100, to: 100 - INFERENCE_SAVING, fromLabel: "Baseline", toLabel: "Optimised", caption: b("96-request simulated cohort, H100-calibrated cost model", "96 个请求的模拟实验，成本模型按 H100 校准") },
    flow: [b("Schedule requests", "请求调度"), b("Reuse KV cache", "复用 KV 缓存"), b("Execute on GPU", "GPU 执行"), b("Stream tokens", "流式输出")],
    tags: ["vLLM", "PagedAttention", "FP8", "Speculative decoding", "CUDA", "TensorRT"],
    deep: { href: "/inference/", label: b("Open the results laboratory", "进入结果实验室") },
    steps: stepsFromLookup(INFERENCE_STEPS),
    achieved: tableFrom(INFERENCE_CONCLUSION as typeof TRAINING_CONCLUSION, `同一个模型给出同样的 ${INFERENCE_CONCLUSION.measures![2].to} 个正确答案，每个答案的 GPU 时间减少 ${INFERENCE_SAVING}%，最慢的请求也提前完成`),
  },
  {
    id: "medical-ai", accent: "cyan", number: "04",
    category: b("Clinician-support medical AI", "医疗 AI 临床辅助"),
    name: b("MindScape", "MindScape"),
    evidence: "prototype",
    what: b(
      "An assistant that helps clinicians review mental-health screening sessions. It finds the relevant clinical evidence, drafts a cited hypothesis and flags its own uncertainty. The clinician always decides.",
      "帮助临床医生复核心理健康筛查会谈的 AI 助手：检索相关临床证据、生成带引用的假设并标注自身的不确定性。最终判断始终由医生做出。",
    ),
    role: b(
      "I built the session-to-review pipeline: speech and affect perception, hybrid clinical retrieval, grounded reasoning and two independent safety gates.",
      "我构建了从会谈到复核的完整链路：语音与情绪感知、混合临床检索、有据推理，以及两道独立的安全校验。",
    ),
    metrics: [
      { value: "3", label: b("retrieval signals fused: dense, keyword, rerank", "种检索信号融合：稠密、关键词、重排") },
      { value: "2", label: b("independent safety gates: NLI model + DSM rules", "道独立安全校验：NLI 模型 + DSM 规则") },
      { value: "0", label: b("autonomous diagnoses; the clinician decides", "次自主诊断，由医生决定") },
    ],
    flow: [b("Session audio", "会谈音频"), b("Perception + memory", "感知与记忆"), b("Clinical retrieval", "临床检索"), b("Clinician review", "医生复核")],
    tags: ["SenseVoice", "Emotion2Vec+", "MedCPT", "FAISS · HNSW", "BM25", "DeBERTa-v3 NLI"],
    deep: { href: "/medical-ai/", label: b("Interactive deep dive", "交互式深度讲解") },
    steps: stepsFromDictionaries(enP.mindscape.steps, zhP.mindscape.steps),
    achieved: {
      kind: "proof",
      rows: proofRows(enP.mindscape.proof, zhP.mindscape.proof),
      note: b("Synthetic clinical workflow for research and decision support only, not autonomous diagnosis or production clinical software.", "合成临床工作流，仅用于研究与决策支持；不是自主诊断，也不是生产级临床软件。"),
    },
  },
];

export const WORK = {
  eyebrow: b("Selected work", "精选作品"),
  title: b("Four systems, each explained in one breath.", "四个系统，每个都能一句话讲清。"),
  sub: b(
    "Read the summary, or open any of them to see how it works, step by step, and what it achieved.",
    "先读概要；想深入时，展开任意一个，逐步查看它如何运作、取得了什么结果。",
  ),
  whatLabel: b("What it is", "这是什么"),
  roleLabel: b("What I did", "我做了什么"),
  howTab: b("How it works", "如何运作"),
  achievedTab: b("What it achieved", "取得的结果"),
  open: b("Open", "展开"),
  close: b("Close", "收起"),
  stepOf: b("Step", "步骤"),
  input: b("In", "输入"),
  operation: b("Does", "处理"),
  output: b("Out", "输出"),
  prev: b("Previous step", "上一步"),
  next: b("Next step", "下一步"),
  tourNote: b("Prefer to sit back? The original cinematic tour is still here.", "想放松观看？原版的电影式导览仍然保留。"),
  tourLink: b("Watch the guided tour", "观看导览"),
};

// ───────────────────────────── experience ─────────────────────────────

export const EXPERIENCE = {
  eyebrow: b("Experience", "经历"),
  title: b("Where I've done this for real.", "在真实环境中做过的事。"),
  education: {
    school: b("The Chinese University of Hong Kong, Shenzhen", "香港中文大学（深圳）"),
    degree: b("B.Eng. Computer Science & Engineering · 2023 – 2027", "计算机科学与工程 工学学士 · 2023 – 2027"),
    honours: [
      b("Full Admission Excellence Scholarship, School of Data Science", "数据科学学院全额录取优秀奖学金"),
      b("2024 Guangdong Government Outstanding International Student Scholarship", "2024 广东省政府优秀来华留学生奖学金"),
      b("2025 Leading Academic Peer Advisor, School of Data Science", "2025 数据科学学院首席学业朋辈导师"),
    ],
  },
  roles: [
    {
      org: "Wondershare Filmora", place: b("Shenzhen", "深圳"), when: b("Jan 2026 – now", "2026.01 – 至今"),
      role: b("AI Agent Development Engineer (Intern) · AIGC Algorithms", "AI Agent 开发工程师（实习）· AIGC 算法"),
      evidence: "internship" as Evidence,
      line: b(
        "Built an agent-based AI video generation and editing pipeline on Google ADK. Seed-based regeneration with latent-space steering keeps characters, scenes and story consistent across edits, and plain sliders and palettes map to generation controls so non-technical editors can use it.",
        "基于 Google ADK 构建了基于智能体的 AI 视频生成与编辑流水线。通过基于种子的重生成与潜空间引导，在多次编辑中保持人物、场景与叙事一致；并把滑块、调色板等直观控件映射为生成控制，让非技术用户也能上手。",
      ),
      metrics: [{ value: "~40%", label: b("fewer API tokens", "API token 减少") }, { value: "~35%", label: b("lower cost per generation", "单次生成成本降低") }],
      tags: ["Google ADK", "Veo 3", "Diffusion", "Agents"],
    },
    {
      org: "Optek Microelectronics", place: b("Shenzhen", "深圳"), when: b("Jul – Sep 2025", "2025.07 – 2025.09"),
      role: b("AI Engineer Intern · AI Model Developer", "AI 工程师实习生 · AI 模型开发"),
      evidence: "internship" as Evidence,
      line: b(
        "Built and shipped a TinyML audio classifier for a 700 MHz DSP with a 16 MB NPU: MediaPipe Audio features, TensorFlow Lite Micro INT8 inference, pruning and an Edge Impulse SDK deployment.",
        "为 700 MHz DSP + 16 MB NPU 构建并交付 TinyML 音频分类器：MediaPipe Audio 特征提取、TensorFlow Lite Micro INT8 推理、剪枝，以及 Edge Impulse SDK 部署。",
      ),
      metrics: [{ value: "95%+", label: b("accuracy", "准确率") }, { value: "<10 ms", label: b("latency", "延迟") }, { value: "200 KB", label: b("runtime", "运行时") }, { value: "4×", label: b("compression", "压缩") }],
      tags: ["TFLite Micro", "INT8", "Pruning", "Edge AI"],
    },
    {
      org: "BIRD · HKU × Columbia × Alibaba × CUHK-SZ", place: b("Research collaboration", "科研合作"), when: b("Jun – Sep 2025", "2025.06 – 2025.09"),
      role: b("Research Assistant", "研究助理"),
      evidence: "research" as Evidence,
      line: b(
        "Helped build a multimodal benchmark on top of BIRD-SQL: relational schemas, hybrid SQL queries and vision + language annotation designed to expose where models fail.",
        "参与在 BIRD-SQL 基础上构建多模态基准：设计关系型数据库结构、复杂混合 SQL 查询，以及视觉 + 语言标注，用于定位模型的失败点。",
      ),
      metrics: [{ value: "12,751", label: b("question–SQL pairs", "问题–SQL 对") }, { value: "95", label: b("databases", "个数据库") }],
      tags: ["Text-to-SQL", "Benchmarks", "Vision-language", "Evaluation"],
    },
    {
      org: "CUHK-Shenzhen NLP Group", place: b("Shenzhen", "深圳"), when: b("2024", "2024"),
      role: b("Research Assistant · LLM benchmark optimisation", "研究助理 · LLM 基准优化"),
      evidence: "research" as Evidence,
      line: b(
        "Automated Python pipelines for hallucination detection and data grounding, and ran systematic benchmarking across LLM response pairs.",
        "构建自动化 Python 流水线用于幻觉检测与数据溯源，并对 LLM 回答对进行系统化基准测试。",
      ),
      metrics: [{ value: "31%", label: b("less factual deviation", "事实偏差降低") }, { value: "200+", label: b("response pairs benchmarked", "组回答对评测") }],
      tags: ["Hallucination", "LLM-as-judge", "Pandas", "Evaluation"],
    },
    {
      org: b("Research project · RAG for vision-language models", "科研项目 · 视觉语言模型 RAG").en, place: b("CUHK-Shenzhen", "港中大（深圳）"), when: b("2024", "2024"),
      role: b("Research Assistant · Algorithmic performance optimisation", "研究助理 · 算法性能优化"),
      evidence: "research" as Evidence,
      line: b(
        "Built a script framework to measure and optimise retrieval-augmented generation for the ALLaVA vision-language model over a 1.3M-sample labelled evaluation set.",
        "构建脚本框架，在 130 万样本的标注评测集上度量并优化 ALLaVA 视觉语言模型的检索增强生成 (RAG)。",
      ),
      metrics: [{ value: "+46%", label: b("retrieval performance", "检索性能提升") }, { value: "1.3M", label: b("labelled samples", "标注样本") }],
      tags: ["RAG", "ALLaVA", "Retrieval", "Python"],
    },
  ],
  buildsLabel: b("Other builds", "其他作品"),
  builds: [
    {
      title: b("Logistics AI operations platform", "物流 AI 运营平台"), meta: "Lalamove R&D collaboration",
      line: b("Customer, driver and admin workflows with weather and route-risk scoring, plus an AI ops copilot limited to approved intents and human-owned actions.", "面向客户、司机与管理员的工作流，集成天气与路线风险评分；AI 运营副驾驶仅允许已审批意图，关键操作由人执行。"),
      tags: ["Flask", "MySQL", "JWT", "Bounded AI copilot"],
      href: "https://github.com/Yashwant-Bhyri/logistics-company",
    },
    {
      title: b("webGLR browser perception engine", "webGLR 浏览器感知引擎"), meta: "SAM · Depth Anything V2 · WebGL",
      line: b("Segmentation and INT8 depth maps fused into GPU textures in the browser, with a low-latency live lane and a high-quality lane.", "在浏览器中把分割掩码与 INT8 深度图融合为 GPU 纹理，分为低延迟实时通道与高质量通道。"),
      tags: ["SAM", "INT8", "WebGL"],
    },
    {
      title: b("COL-VEO controlled video generation", "COL-VEO 受控视频生成"), meta: "FastAPI · Veo · seed control",
      line: b("A 15-control style surface compiled into per-shot Veo prompts; same-seed edits keep the style, new seeds change the structure.", "将 15 维风格控制编译为逐镜头 Veo 提示；同种子编辑保持风格，换种子改变结构。"),
      tags: ["FastAPI", "Prompt compiler", "Veo"],
    },
  ],
};

// ───────────────────────────── where I fit ─────────────────────────────

type Proof = { text: Bi; evidence: Evidence; href: string };
type Requirement = { asks: Bi; proofs: Proof[] };
export type Role = { id: string; title: Bi; aka: Bi; summary: Bi; requirements: Requirement[]; tools: string[] };

export const FIT = {
  eyebrow: b("Where I fit", "适合的岗位"),
  title: b("What each role asks for, and where I've already done it.", "每个岗位要求什么，我在哪里已经做到。"),
  sub: b(
    "Pick a role. Each line on the left is something job descriptions for it ask for; on the right is the work that shows it, labelled by what kind of evidence it is.",
    "选择一个岗位。左侧是该岗位 JD 常见的要求，右侧是对应的实际作品，并标注证据类型。",
  ),
  asksLabel: b("The role asks for", "岗位要求"),
  provenLabel: b("Where I've done it", "我的实践"),
  toolsLabel: b("Tools I'd use on day one", "上手即用的工具"),
  also: b("Also a fit for: ML Engineer · Full-stack AI Engineer · AI research engineering internships.", "同样适合：机器学习工程师 · 全栈 AI 工程师 · AI 研究工程实习。"),
  roles: [
    {
      id: "agent",
      title: b("AI Agent / LLM Application Engineer", "AI Agent / 大模型应用工程师"),
      aka: b("also listed as: AI Application Engineer, Agent Developer", "也称：AI 应用工程师、Agent 开发工程师"),
      summary: b("Ship LLM products that plan, call tools, remember and recover, and prove they work.", "交付能规划、调用工具、记忆与自我恢复的大模型产品，并证明它们真的可靠。"),
      requirements: [
        { asks: b("Ship LLM features to real users", "把大模型功能交付给真实用户"), proofs: [
          { text: b("Interview AI: 250+ completed live voice interviews", "AI 面试：已完成 250+ 场实时语音面试"), evidence: "shipped", href: "#interview-ai" },
          { text: b("Wondershare: agent-based AI video editing in Filmora", "万兴科技：Filmora 中基于智能体的 AI 视频编辑"), evidence: "internship", href: "#experience" },
        ] },
        { asks: b("Multi-agent orchestration and tool calling", "多智能体编排与工具调用"), proofs: [
          { text: b("4 specialist agents + an orchestrator choosing one next question", "4 个专家智能体 + 编排器选出唯一的下一题"), evidence: "shipped", href: "#interview-ai" },
          { text: b("Agent pipeline on Google ADK", "基于 Google ADK 的智能体流水线"), evidence: "internship", href: "#experience" },
        ] },
        { asks: b("RAG, memory and grounded answers", "RAG、记忆与有据回答"), proofs: [
          { text: b("Hybrid clinical retrieval with citations on every claim", "混合临床检索，每个结论都附引用"), evidence: "prototype", href: "#medical-ai" },
          { text: b("+46% retrieval for a vision-language model", "视觉语言模型检索性能 +46%"), evidence: "research", href: "#experience" },
        ] },
        { asks: b("Evals, guardrails and safe releases", "评测、护栏与安全发布"), proofs: [
          { text: b("Regression replay gates every prompt and route change", "每次 prompt 与路由改动都要过回归回放"), evidence: "shipped", href: "#interview-ai" },
          { text: b("NLI model + rule gates before anything reaches a clinician", "NLI 模型 + 规则校验，结果才会到达医生"), evidence: "prototype", href: "#medical-ai" },
        ] },
        { asks: b("Latency and cost control", "延迟与成本控制"), proofs: [
          { text: b("~900 ms next question through model routing", "通过模型路由约 900 ms 给出下一题"), evidence: "shipped", href: "#interview-ai" },
          { text: b("~40% fewer API tokens, ~35% lower cost per generation", "API token 减少约 40%，单次生成成本降低约 35%"), evidence: "internship", href: "#experience" },
        ] },
      ],
      tools: ["Python", "FastAPI", "React / Next.js", "WebRTC", "Google ADK", "OpenRouter", "Deepgram", "Redis", "FAISS"],
    },
    {
      id: "systems",
      title: b("AI / ML Systems Engineer: training & evaluation", "AI / 机器学习系统工程师：训练与评测"),
      aka: b("also listed as: ML Engineer, Post-training Engineer, LLM Evaluation", "也称：机器学习工程师、后训练工程师、大模型评测"),
      summary: b("Improve models and prove the improvement: fine-tuning, RL, benchmarks and honest evaluation.", "提升模型并证明提升是真实的：微调、强化学习、基准测试与严谨评测。"),
      requirements: [
        { asks: b("Fine-tuning and RL (SFT, LoRA, GRPO)", "微调与强化学习（SFT、LoRA、GRPO）"), proofs: [
          { text: b(`Qwen3-4B post-training path: ${accFrom}% → ${accTo}% tasks solved`, `Qwen3-4B 后训练路径：任务解决率 ${accFrom}% → ${accTo}%`), evidence: "simulated", href: "#post-training" },
        ] },
        { asks: b("Benchmark and evaluation design", "基准与评测设计"), proofs: [
          { text: b("Multimodal benchmark on BIRD-SQL: 12,751 pairs, 95 databases", "基于 BIRD-SQL 的多模态基准：12,751 对、95 个数据库"), evidence: "research", href: "#experience" },
          { text: b("Regression audit naming every task gained and lost", "回归审计：逐题列出得失"), evidence: "simulated", href: "#post-training" },
        ] },
        { asks: b("Hallucination and factuality", "幻觉与事实性"), proofs: [
          { text: b("31% less factual deviation across 200+ response pairs", "在 200+ 组回答对上事实偏差降低 31%"), evidence: "research", href: "#experience" },
        ] },
        { asks: b("Cost-aware model improvement", "兼顾成本的模型优化"), proofs: [
          { text: b(`Same answers with ${TRAINING_RESULT.fewer}% fewer tokens after lean RL`, `Lean RL 之后，同样答案少用 ${TRAINING_RESULT.fewer}% token`), evidence: "simulated", href: "#post-training" },
        ] },
        { asks: b("Data pipelines at scale", "规模化数据流水线"), proofs: [
          { text: b("1.3M-sample labelled evaluation set for RAG optimisation", "130 万样本的 RAG 评测数据集"), evidence: "research", href: "#experience" },
        ] },
      ],
      tools: ["PyTorch", "Transformers", "TRL", "PEFT / LoRA", "Pandas", "NumPy", "scikit-learn", "SQL"],
    },
    {
      id: "inference",
      title: b("LLM Inference / ML Infrastructure Engineer", "LLM 推理 / 机器学习基础设施工程师"),
      aka: b("also listed as: Inference Optimisation, AI Infra, Edge AI Engineer", "也称：推理优化工程师、AI Infra、端侧 AI 工程师"),
      summary: b("Make models fast and cheap to run, from data-centre GPUs down to a 200 KB edge chip.", "让模型跑得快、跑得省：从数据中心 GPU 到 200 KB 的端侧芯片。"),
      requirements: [
        { asks: b("Serving optimisation: batching, KV cache, quantisation", "推理优化：批处理、KV 缓存、量化"), proofs: [
          { text: b(`−${INFERENCE_SAVING}% GPU time per correct answer with batching, prefix caching and FP8`, `通过批处理、前缀缓存与 FP8，每个正确答案的 GPU 时间降低 ${INFERENCE_SAVING}%`), evidence: "simulated", href: "#inference" },
        ] },
        { asks: b("Latency targets under load (TTFT, p95)", "高负载下的延迟目标（TTFT、P95）"), proofs: [
          { text: b("Chunked prefill, speculative decoding and cache-aware routing, each measured on its own", "分块预填充、投机解码与缓存感知路由，逐项单独度量"), evidence: "simulated", href: "#inference" },
        ] },
        { asks: b("Quantisation on real constrained hardware", "真实受限硬件上的量化"), proofs: [
          { text: b("INT8 classifier on a 700 MHz DSP: <10 ms, 200 KB, 4× compression", "700 MHz DSP 上的 INT8 分类器：<10 ms、200 KB、4 倍压缩"), evidence: "internship", href: "#experience" },
        ] },
        { asks: b("Production latency budgets", "生产环境延迟预算"), proofs: [
          { text: b("Voice interview loop with a ~900 ms question budget and provider failover", "语音面试闭环：约 900 ms 的出题预算，并支持服务商故障切换"), evidence: "shipped", href: "#interview-ai" },
        ] },
      ],
      tools: ["vLLM", "SGLang", "TensorRT-LLM", "CUDA", "FP8 / INT8", "TFLite Micro", "Docker", "GCP / AWS"],
    },
  ] as Role[],
};

// ───────────────────────────── contact ─────────────────────────────

export const CONTACT = {
  eyebrow: b("Contact", "联系方式"),
  title: b("Let's talk about the role.", "聊聊这个岗位吧。"),
  sub: b(
    "Open to AI Agent, AI Systems and LLM Inference roles: internships and full-time from 2027. The fastest reply is by email or WeChat.",
    "求职方向：AI Agent、AI 系统与 LLM 推理相关岗位，实习及 2027 届全职均可。邮件或微信回复最快。",
  ),
  channels: [
    { label: b("Email", "邮箱"), value: EMAIL, href: `mailto:${EMAIL}`, copy: true },
    { label: b("WeChat", "微信"), value: "Yashwant_Bhyri", href: "", copy: true },
    { label: b("Phone", "电话"), value: "+86 159 1412 2353", href: "tel:+8615914122353", copy: true },
    { label: b("Personal email", "个人邮箱"), value: "bvyashwantkumar900@gmail.com", href: "mailto:bvyashwantkumar900@gmail.com", copy: true },
    { label: b("LinkedIn", "领英"), value: "Venkata Yashwant Kumar Bhyri", href: "https://hk.linkedin.com/in/venkata-yashwant-kumar-bhyri-31a50636a", copy: false },
    { label: b("GitHub", "GitHub"), value: "Yashwant-Bhyri", href: GITHUB, copy: false },
  ],
  qrLabel: b("Scan to open this portfolio on your phone", "扫码在手机上打开作品集"),
  copied: b("Copied", "已复制"),
  copy: b("Copy", "复制"),
};

export const NAV = [
  { href: "#work", label: b("Work", "作品") },
  { href: "#experience", label: b("Experience", "经历") },
  { href: "#fit", label: b("Roles", "岗位") },
  { href: "#contact", label: b("Contact", "联系") },
];

// ───────────────────────────── chart data (same model as the laboratories) ─────────────────────────────
import { simulateLab } from "../compute/lab-simulation";
import { inferenceStoryRuns } from "../compute/lab-story-data";

const trainingRuns = [simulateLab(0, 1), simulateLab(1, 1), simulateLab(2, 1), simulateLab(2, 4), simulateLab(3, 4)];
export const TRAINING_CURVE = trainingRuns.map((r, i) => ({
  stage: [b("Base", "基座"), b("SFT", "SFT"), b("GRPO", "GRPO"), b("4× think", "4× 思考"), b("Lean RL", "Lean RL")][i],
  acc: pc(r.correct),
  tokens: Math.round(r.tokens / r.n),
}));
const servingRuns = inferenceStoryRuns("shared-prefix").slice(0, 4);
export const SERVING_WATERFALL = servingRuns.map((r, i) => ({
  stage: [b("Baseline", "基线"), b("+ Scheduling", "+ 调度"), b("+ Prefix reuse", "+ 前缀复用"), b("+ FP8", "+ FP8")][i],
  moves: [
    b("fixed pairs of requests, workers wait", "固定成对批处理，worker 空等"),
    b(`moves the wait, not the GPU work: p95 ${Math.round(servingRuns[0].p95).toLocaleString("en-US")} → ${Math.round(servingRuns[1].p95).toLocaleString("en-US")} s`, `减少的是等待而非 GPU 工作：P95 ${Math.round(servingRuns[0].p95).toLocaleString("en-US")} → ${Math.round(servingRuns[1].p95).toLocaleString("en-US")} 秒`),
    b("a shared document is read once", "共享文档只读取一次"),
    b("half the bytes per decode step", "每个解码步搬运的字节减半"),
  ][i],
  cost: r.correctCost ?? 0,
  p95: r.p95,
}));
