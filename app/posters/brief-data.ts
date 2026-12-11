import { compareTasks, simulateLab } from "../compute/lab-simulation";
import type { ComponentType } from "react";
import { COST, UNDER_LOAD } from "./poster-data";
import { GlyphBigPicture, GlyphCurves, GlyphLean, GlyphServingMap } from "../compute/stagecraft/glyphs";

/**
 * The brief a results page opens on: what was started from, what it was measured on, which
 * techniques were used, and for each optimization target how much every step moved it.
 * Every number comes from the same model the laboratory uses.
 */
export type BriefStep = { what: string; how: string; value: string; delta?: string };
/** One of the two problems the project solves: what it is, why it matters, and what each step did. */
export type BriefTarget = { title: string; note?: string; explain: string; Glyph: ComponentType; metric: string; unit: string; steps: readonly BriefStep[] };
export type Brief = {
  /** The opening line; *stars* mark the highlighted words. */
  lead: string;
  facts: readonly { label: string; value: string; note: string }[];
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
  lead: "Advanced post-training of Qwen3-4B is *two problems*",
  facts: [
    { label: "Base model", value: "Qwen3-4B", note: "4.0B parameters, open weights" },
    { label: "Evaluated on", value: "96 reasoning tasks", note: "32 maths (GSM8K / MATH style) · 32 multi-step logic · 32 repository tasks (SWE-bench style)" },
    { label: "Hardware", value: "NVIDIA RTX A6000 48 GB", note: "elastic RL simulated across 64 GPUs" },
  ],
  targets: [
    {
      title: "More intelligence", note: "higher accuracy", Glyph: GlyphCurves,
      explain: "Teach a small base model to solve more of the 96 tasks: imitate verified reasoning, learn from the answers a verifier checks, then give it more room to think.",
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
      title: "Less computation", note: "fewer tokens, fewer GPU-seconds", Glyph: GlyphLean,
      explain: "Keep every answer it learned, but make it cheaper: reward short correct answers, and train across many GPUs without leaving any idle.",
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
  note: "Simulated study: a model calibrated on Qwen3-4B and RTX A6000 specs, not a measured training run.",
};

const share = (v: number) => Math.round((100 * v) / COST.base);
const fall = (a: number, b: number) => `−${share(a) - share(b)} pts`;

export const INFERENCE_BRIEF: Brief = {
  lead: "Inference optimization is *two problems*",
  facts: [
    { label: "Model", value: "Qwen3-4B", note: "served in BF16, then FP8" },
    { label: "Hardware", value: "NVIDIA RTX A6000 48 GB", note: "Ampere, 768 GB/s; roofline from published specs" },
    { label: "Workload", value: "96 requests", note: "requests share long documents; every answer checked" },
  ],
  targets: [
    {
      title: "The same intelligence at cheaper cost", Glyph: GlyphBigPicture,
      explain: "Same model, same 96 answers; the goal is less GPU time per correct answer. Keep every slot busy, compute a shared document once, and halve the bytes each decode step reads.",
      metric: `−${100 - share(COST.kernels)}%`,
      unit: "GPU time per correct answer, same 96 answers",
      steps: [
        { what: "Baseline", how: "static batches, BF16", value: "100%" },
        { what: "Continuous batching", how: `no idle slots: the slowest 5% finish ${Math.round(100 * (1 - COST.p95Batching / COST.p95Base))}% sooner`, value: `${share(COST.batching)}%`, delta: "latency" },
        { what: "Prefix caching", how: "a shared document is read once", value: `${share(COST.reuse)}%`, delta: fall(COST.batching, COST.reuse) },
        { what: "FP8 weights and KV", how: "half the bytes each decode step reads", value: `${share(COST.kernels)}%`, delta: fall(COST.reuse, COST.kernels) },
      ],
    },
    {
      title: "Serving under load", Glyph: GlyphServingMap,
      explain: "When many users arrive at once, one long prompt or slow model call stalls everyone. These levers keep live answers streaming and the first token fast.",
      metric: UNDER_LOAD[0].to,
      unit: `${UNDER_LOAD[0].unit}, plus three more latency levers`,
      steps: UNDER_LOAD.map((u) => ({ what: u.title, how: u.unit, value: u.to })),
    },
  ],
  note: "Simulated study: costs from a roofline calibrated on published RTX A6000 and Qwen3-4B specs, not a measured deployment.",
};
