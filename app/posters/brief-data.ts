import { compareTasks, simulateLab } from "../compute/lab-simulation";
import { COST, UNDER_LOAD } from "./poster-data";

/**
 * The brief a results page opens on: what was started from, what it was measured on, which
 * techniques were used, and for each optimization target how much every step moved it.
 * Every number comes from the same model the laboratory uses.
 */
export type BriefStep = { what: string; how: string; value: string; delta?: string };
export type BriefTarget = { title: string; metric: string; unit: string; steps: readonly BriefStep[] };
export type Brief = {
  facts: readonly { label: string; value: string; note: string }[];
  techniques: readonly string[];
  targets: readonly [BriefTarget, BriefTarget];
  note: string;
};

const pc = (n: number) => Math.round((100 * n) / 96);
const num = (v: number) => Math.round(v).toLocaleString("en-US");

const T = { base: simulateLab(0, 1), sft: simulateLab(1, 1), rl: simulateLab(2, 1), rl4: simulateLab(2, 4), lean: simulateLab(3, 4) };
const perTask = (r: typeof T.base) => r.tokens / r.n;
const fewer = Math.round(100 * (1 - perTask(T.lean) / perTask(T.rl4)));
const flips = compareTasks(simulateLab(0, 2), simulateLab(2, 2));
const gain = (a: typeof T.base, b: typeof T.base) => `+${pc(b.correct) - pc(a.correct)} pts`;

export const TRAINING_BRIEF: Brief = {
  facts: [
    { label: "Base model", value: "Qwen3-4B", note: "4.0B parameters, open weights" },
    { label: "Evaluated on", value: "96 reasoning tasks", note: "32 maths (GSM8K / MATH style) · 32 multi-step logic · 32 repository tasks (SWE-bench style)" },
    { label: "Training compute", value: "64 × H100", note: "elastic RL across the cluster" },
  ],
  techniques: ["SFT", "LoRA", "GRPO", "Verifier rewards", "Thinking budget", "Lean RL", "Elastic RL"],
  targets: [
    {
      title: "Raise accuracy",
      metric: `${pc(T.base.correct)}% → ${pc(T.rl4.correct)}%`,
      unit: `tasks solved, ${T.base.correct} → ${T.rl4.correct} of 96`,
      steps: [
        { what: "Base Qwen3-4B", how: "no post-training", value: `${pc(T.base.correct)}%` },
        { what: "SFT + LoRA", how: "fine-tuned on verified reasoning traces", value: `${pc(T.sft.correct)}%`, delta: gain(T.base, T.sft) },
        { what: "GRPO", how: "RL on answers the verifier checks", value: `${pc(T.rl.correct)}%`, delta: gain(T.sft, T.rl) },
        { what: "4× thinking budget", how: "same weights, more room to reason", value: `${pc(T.rl4.correct)}%`, delta: gain(T.rl, T.rl4) },
      ],
    },
    {
      title: "Same answers, fewer tokens",
      metric: `−${fewer}%`,
      unit: `tokens per task, all ${T.lean.correct} answers kept`,
      steps: [
        { what: "After GRPO + 4× budget", how: "accurate, but long answers", value: `${num(perTask(T.rl4))} tok` },
        { what: "Lean RL", how: "the reward charges for every token", value: `${num(perTask(T.lean))} tok`, delta: `−${fewer}%` },
        { what: "Elastic RL on 64 GPUs", how: "RL steps in the same 14 minutes", value: "4 → 7", delta: "+75%" },
        { what: "Regression audit", how: "tasks gained and lost, each one named", value: `+${flips.gained.length} / −${flips.lost.length}` },
      ],
    },
  ],
  note: "Simulated study: a model calibrated on Qwen3-4B and H100 specs, not a measured training run.",
};

const share = (v: number) => Math.round((100 * v) / COST.base);
const fall = (a: number, b: number) => `−${share(a) - share(b)} pts`;

export const INFERENCE_BRIEF: Brief = {
  facts: [
    { label: "Model", value: "Qwen3-4B", note: "served in BF16, then FP8" },
    { label: "Hardware", value: "NVIDIA H100 80 GB", note: "roofline from published specs" },
    { label: "Workload", value: "96 requests", note: "requests share long documents; every answer checked" },
  ],
  techniques: ["Continuous batching", "Paged KV cache", "Prefix caching", "FP8", "Chunked prefill", "Speculative decoding", "Cache-aware routing", "CPU/GPU overlap"],
  targets: [
    {
      title: "Same answers, less GPU",
      metric: `−${100 - share(COST.kernels)}%`,
      unit: "GPU time per correct answer, same 96 answers",
      steps: [
        { what: "Baseline", how: "static batches, BF16", value: "100%" },
        { what: "Continuous batching", how: `no idle slots: the slowest 5% finish ${Math.round(100 * (1 - COST.p95Batching / COST.p95Base))}% sooner`, value: `${share(COST.batching)}%`, delta: "latency" },
        { what: "Prefix caching", how: "a shared document is read once", value: `${share(COST.reuse)}%`, delta: fall(COST.batching, COST.reuse) },
        { what: "FP8 weights and KV", how: "half the bytes per token", value: `${share(COST.kernels)}%`, delta: fall(COST.reuse, COST.kernels) },
      ],
    },
    {
      title: "Fast under load",
      metric: UNDER_LOAD[0].to,
      unit: `${UNDER_LOAD[0].unit}, plus three more latency levers`,
      steps: UNDER_LOAD.map((u) => ({ what: u.title, how: u.unit, value: u.to })),
    },
  ],
  note: "Simulated study: costs from a roofline calibrated on published H100 and Qwen3-4B specs, not a measured deployment.",
};
