/**
 * "What I'm built for": three roles, each read as a job description would ask, with the work that
 * answers every line. Evidence is typed so a reader can tell shipped work from a simulated study.
 */
import { INFERENCE_SAVING, TRAINING_RESULT } from "../posters/conclusion-data";

export type Bi = { en: string; zh: string };
const b = (enText: string, zhText: string): Bi => ({ en: enText, zh: zhText });
const pc = (n: number) => Math.round((100 * n) / 96);
const accFrom = pc(TRAINING_RESULT.from), accTo = pc(TRAINING_RESULT.to);

export type Evidence = "shipped" | "internship" | "research" | "simulated" | "prototype";
export const EVIDENCE_LABEL: Record<Evidence, Bi> = {
  shipped: b("Shipped", "已上线"),
  internship: b("Internship", "实习"),
  research: b("Research", "科研"),
  simulated: b("Simulated study", "模拟研究"),
  prototype: b("R&D prototype", "研发原型"),
};

// ───────────────────────────── where I fit ─────────────────────────────

type Proof = { text: Bi; evidence: Evidence; href: string };
type Requirement = { asks: Bi; proofs: Proof[] };
export type Role = { id: string; title: Bi; aka: Bi; summary: Bi; requirements: Requirement[]; tools: string[] };

export const FIT = {
  eyebrow: b("What I'm built for", "我适合的岗位"),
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
          { text: b("Interview AI: 250+ completed live voice interviews", "AI 面试：已完成 250+ 场实时语音面试"), evidence: "shipped", href: "#antigravity" },
          { text: b("Wondershare: agent-based AI video editing in Filmora", "万兴科技：Filmora 中基于智能体的 AI 视频编辑"), evidence: "internship", href: "resume" },
        ] },
        { asks: b("Multi-agent orchestration and tool calling", "多智能体编排与工具调用"), proofs: [
          { text: b("4 specialist agents + an orchestrator choosing one next question", "4 个专家智能体 + 编排器选出唯一的下一题"), evidence: "shipped", href: "#antigravity" },
          { text: b("Agent pipeline on Google ADK", "基于 Google ADK 的智能体流水线"), evidence: "internship", href: "resume" },
        ] },
        { asks: b("RAG, memory and grounded answers", "RAG、记忆与有据回答"), proofs: [
          { text: b("Hybrid clinical retrieval with citations on every claim", "混合临床检索，每个结论都附引用"), evidence: "prototype", href: "#mindscape" },
          { text: b("+46% retrieval for a vision-language model", "视觉语言模型检索性能 +46%"), evidence: "research", href: "#research" },
        ] },
        { asks: b("Evals, guardrails and safe releases", "评测、护栏与安全发布"), proofs: [
          { text: b("Regression replay gates every prompt and route change", "每次 prompt 与路由改动都要过回归回放"), evidence: "shipped", href: "#antigravity" },
          { text: b("NLI model + rule gates before anything reaches a clinician", "NLI 模型 + 规则校验，结果才会到达医生"), evidence: "prototype", href: "#mindscape" },
        ] },
        { asks: b("Latency and cost control", "延迟与成本控制"), proofs: [
          { text: b("~900 ms next question through model routing", "通过模型路由约 900 ms 给出下一题"), evidence: "shipped", href: "#antigravity" },
          { text: b("~40% fewer API tokens, ~35% lower cost per generation", "API token 减少约 40%，单次生成成本降低约 35%"), evidence: "internship", href: "resume" },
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
          { text: b("Multimodal benchmark on BIRD-SQL: 12,751 pairs, 95 databases", "基于 BIRD-SQL 的多模态基准：12,751 对、95 个数据库"), evidence: "research", href: "#research" },
          { text: b("Regression audit naming every task gained and lost", "回归审计：逐题列出得失"), evidence: "simulated", href: "#post-training" },
        ] },
        { asks: b("Hallucination and factuality", "幻觉与事实性"), proofs: [
          { text: b("31% less factual deviation across 200+ response pairs", "在 200+ 组回答对上事实偏差降低 31%"), evidence: "research", href: "#research" },
        ] },
        { asks: b("Cost-aware model improvement", "兼顾成本的模型优化"), proofs: [
          { text: b(`Same answers with ${TRAINING_RESULT.fewer}% fewer tokens after lean RL`, `Lean RL 之后，同样答案少用 ${TRAINING_RESULT.fewer}% token`), evidence: "simulated", href: "#post-training" },
        ] },
        { asks: b("Data pipelines at scale", "规模化数据流水线"), proofs: [
          { text: b("1.3M-sample labelled evaluation set for RAG optimisation", "130 万样本的 RAG 评测数据集"), evidence: "research", href: "#research" },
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
          { text: b("INT8 classifier on a 700 MHz DSP: <10 ms, 200 KB, 4× compression", "700 MHz DSP 上的 INT8 分类器：<10 ms、200 KB、4 倍压缩"), evidence: "internship", href: "#research" },
        ] },
        { asks: b("Production latency budgets", "生产环境延迟预算"), proofs: [
          { text: b("Voice interview loop with a ~900 ms question budget and provider failover", "语音面试闭环：约 900 ms 的出题预算，并支持服务商故障切换"), evidence: "shipped", href: "#antigravity" },
        ] },
      ],
      tools: ["vLLM", "SGLang", "TensorRT-LLM", "CUDA", "FP8 / INT8", "TFLite Micro", "Docker", "GCP / AWS"],
    },
  ] as Role[],
};

