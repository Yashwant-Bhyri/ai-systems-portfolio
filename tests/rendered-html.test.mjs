import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

function sourceSlice(source, start, end) {
  const startIndex = source.indexOf(start);
  const endIndex = source.indexOf(end, startIndex + start.length);
  assert.notEqual(startIndex, -1, `Missing source marker: ${start}`);
  assert.notEqual(endIndex, -1, `Missing source marker: ${end}`);
  return source.slice(startIndex, endIndex);
}

function countObjectIds(source) {
  return (source.match(/^\s{4}id:/gm) ?? []).length;
}

function countStoryLabels(source) {
  return (source.match(/^\s{4}label:/gm) ?? []).length;
}

function countStorySignals(source) {
  return (source.match(/^\s{4}signals:/gm) ?? []).length;
}

function countStoryHighlights(source) {
  return (source.match(/^\s{4}annotationHighlights:/gm) ?? []).length;
}

function storySignalCounts(source) {
  return [...source.matchAll(/^\s{4}signals: \[([^\]]+)\]/gm)].map(
    (match) => (match[1].match(/"[^"]+"/g) ?? []).length,
  );
}

function storyAnnotations(source) {
  return [...source.matchAll(/^\s{4}annotation: "([^"]+)"/gm)].map((match) => match[1]);
}

test("server-renders the recruiter-first portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Yashwant Bhyri — AI Engineer/);
  assert.match(html, /name="theme-color" content="#07080a"/);
  assert.match(html, /Skip to portfolio content/);
  assert.match(html, /Hi, welcome to my portfolio/);
  assert.match(html, /vx-hero-highlight/);
  assert.match(html, /CUHK-Shenzhen/);
  assert.match(html, /CUHK · QS World #18/);
  assert.match(html, /src="\/brands\/cuhk\.png"/);
  assert.match(html, /href="#projects">Projects/);
  assert.match(html, /Real-time AI-Native Interviewing Platform/);
  // Filmora is set aside (round 6); each compute project shows its architecture and a poster here.
  assert.doesNotMatch(html, /href="#filmora"/);
  // The home page keeps each project's architecture; its results page, microscope and laboratory branch off.
  // Research projects keep their result page on the home page: the brief, then one panel at a time.
  assert.match(html, /id="inference-second"/);
  assert.match(html, /id="post-training-second"/);
  assert.match(html, /96 reasoning tasks/);
  assert.match(html, /GSM8K \/ MATH style/);
  assert.match(html, /NVIDIA RTX A6000 48 GB/);
  assert.doesNotMatch(html, /H100/);
  assert.match(html, /Inference optimization is/);
  assert.match(html, />Research projects</);
  assert.match(html, />Personal projects</);
  // Personal projects keep their component microscope attached on the home page.
  assert.match(html, /id="mindscape-microscope"/);
  assert.match(html, /id="antigravity-microscope"/);
  assert.match(html, /href="\/inference[?#]/);
  assert.doesNotMatch(html, /TEST-TIME SCALING · 2026/);
  // Roles are read as job descriptions: requirement on one side, typed evidence on the other.
  assert.match(html, /What each role asks for, and where I&#x27;ve already done it\./);
  assert.match(html, /class="pf-ev" data-kind="shipped"/);
  assert.match(html, /Wondershare Filmora/);
  assert.match(html, /Medical AI Clinician-Support Product/);
  assert.match(html, /Internships, Research &amp; Open-Source Work/);
  assert.match(html, /PRODUCTION-GRADE SOFTWARE PRODUCT/);
  assert.match(html, /MEDICAL AI R&amp;D PROJECT/);
  assert.match(html, /250\+ completed interviews/);
  assert.match(html, /href="\/yashwant-bhyri-resume\.pdf"/);
});

test("removes the rejected imitation Antigravity walkthrough route", async () => {
  // trailingSlash (GitHub Pages static export) 308-redirects the bare path,
  // so probe the canonical trailing-slash URL.
  const response = await render("/antigravity-experience/");
  assert.equal(response.status, 404);
});

test("renders both compute projects as complete, navigable flagship chapters", async () => {
  // Two levels: the main page holds each project's architecture; its own route holds
  // architecture → component microscope → results laboratory.
  const main = await (await render()).text();
  const deep = await Promise.all(["/inference/", "/post-training/"].map(async (path) => {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    return response.text();
  }));
  const html = deep.join("\n");
  for (const path of ["/antigravity/", "/mindscape/"]) {
    const page = await (await render(path)).text();
    assert.match(page, new RegExp(`id="${path.slice(1, -1)}-microscope"`), path);
    // The microscope's implementation-signal console lives on the project's own page.
    assert.match(page, /IMPLEMENTATION SIGNAL/);
    assert.match(page, /vx-stage-signal-console/);
    assert.match(page, /vx-signal-ticker-track-base/);
  }
  for (const [i, id] of ["inference", "post-training"].entries()) {
    assert.match(main, new RegExp(`href="#${id}"`));
    assert.match(main, new RegExp(`id="${id}"`));
    assert.doesNotMatch(main, new RegExp(`id="${id}-microscope"`));
    assert.match(deep[i], new RegExp(`id="${id}-microscope"`));
    assert.match(deep[i], new RegExp(`id="${id}-study"`));
    assert.match(deep[i], new RegExp(`id="${id}-second"`));
  }
  assert.match(html, /Paged KV cache/);
  assert.match(html, /Speculative decode/);
  assert.match(html, /SFT \+ LoRA/);
  assert.match(html, /GRPO update/);
  assert.match(html, /Preference alignment/);
  assert.match(html, /Verifier search/);
  assert.match(html, /Inspect replay position/);
  assert.match(html, /Expand operation/);
  assert.match(html, /Operation story beats/);
  assert.match(html, /Pause architecture animation/);
  assert.match(html, /Three requests share one GPU batch; each keeps its own KV pages\./);
  assert.match(html, /First change the policy\. Then give it more room to think\./);
  assert.match(main, /cx-project-preview/);
  assert.match(html, /Illustrative replay/);
  // The laboratory loads with its project page (round 20): the server keeps its place, the client fills it.
  assert.match(html, /id="inference-study"/);
  assert.doesNotMatch(html, /Published reference · Xiaomi/);
});

test("keeps assets, autoplay mechanics, operational graphics, and claim boundaries in source", async () => {
  const [portfolio, profile, visuals, liveVisuals, antigravity, filmora, mindscape, css] = await Promise.all([
    readFile(new URL("../app/portfolio-v2.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/profile-section.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/portfolio-visuals.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/live-visuals.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/fable/antigravity.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/fable/filmora.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/fable/mindscape.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/portfolio-v2.css", import.meta.url), "utf8"),
  ]);

  const roleSource = sourceSlice(profile, "const ROLES", "type Capability");
  const skillSource = sourceSlice(profile, "const AREAS", "const ALL_SKILLS");
  const antigravitySource = sourceSlice(portfolio, "const ANTIGRAVITY_STEPS", "const FILMORA_STEPS");
  const filmoraSource = sourceSlice(portfolio, "const FILMORA_STEPS", "const MINDSCAPE_STEPS");
  const mindscapeSource = sourceSlice(portfolio, "const MINDSCAPE_STEPS", "const RESEARCH");
  const researchSource = sourceSlice(portfolio, "const RESEARCH", "function useReducedMotion");
  const annotations = [antigravitySource, filmoraSource, mindscapeSource].flatMap(storyAnnotations);

  assert.match(portfolio, /IntersectionObserver/);
  assert.match(portfolio, /className="vx-hero-highlight"/);
  assert.match(portfolio, /assetPath\("\/brands\/cuhk\.png"\)/);
  assert.match(portfolio, /CUHK · QS World #18/);
  assert.equal(countObjectIds(roleSource), 3);
  // The section's claim: twenty capabilities across five areas, with the three
  // target roles as a lens over them and project names as quiet attribution.
  assert.equal((skillSource.match(/^\s{6}\{ id: "/gm) ?? []).length, 20);
  assert.equal((skillSource.match(/^\s{4}label: "/gm) ?? []).length, 5);
  assert.equal((skillSource.match(/^\s{4}learnedIn: "/gm) ?? []).length, 5);
  assert.match(profile, /vx-capability-surface/);
  assert.match(profile, /Twenty capabilities across five areas/);
  assert.match(profile, /The role asks for/);
  assert.match(profile, /How I hold it/);
  assert.match(profile, /capabilities this role calls on/);
  assert.doesNotMatch(profile, /vx-role-to-skill-links/);
  assert.doesNotMatch(profile, /vx-skill-to-experience-links/);
  assert.match(portfolio, /useChapterHandoff/);
  assert.match(portfolio, /vx-case-overview-page/);
  assert.match(portfolio, /vx-case-microscope-page/);
  assert.match(portfolio, /scrollIntoView\(\{ behavior: "smooth", block: "start" \}\)/);
  assert.match(portfolio, /vx-conclusion-focus/);
  assert.match(portfolio, /vx-contribution-tile/);
  assert.match(portfolio, /vx-stage-annotation/);
  assert.match(portfolio, /function StageSignalConsole/);
  assert.match(portfolio, /vx-stage-signal-micro-row/);
  assert.match(portfolio, /vx-stage-annotation-emphasis/);
  assert.match(portfolio, /vx-stage-signal-diagonal-sweep/);
  assert.match(portfolio, /function SignalTicker/);
  assert.match(portfolio, /vx-signal-ticker-track-base/);
  assert.match(portfolio, /vx-signal-ticker-track-mask/);
  assert.match(portfolio, /aria-hidden="true" role="presentation"/);
  assert.match(portfolio, /vx-signal-ticker-star[^>]*aria-hidden="true">✦/);
  assert.match(portfolio, /data-reduced-motion=\{reducedMotion\}/);
  assert.match(portfolio, /data-running=\{active && !reducedMotion\}/);
  assert.match(portfolio, /vx-research-grid/);
  assert.equal(countStoryLabels(antigravitySource), 9);
  assert.equal(countStoryLabels(filmoraSource), 8);
  assert.equal(countStoryLabels(mindscapeSource), 8);
  assert.equal(countStorySignals(antigravitySource), 9);
  assert.equal(countStorySignals(filmoraSource), 8);
  assert.equal(countStorySignals(mindscapeSource), 8);
  assert.equal(countStoryHighlights(antigravitySource), 9);
  assert.equal(countStoryHighlights(filmoraSource), 8);
  assert.equal(countStoryHighlights(mindscapeSource), 8);
  [antigravitySource, filmoraSource, mindscapeSource].flatMap(storySignalCounts).forEach((count) => {
    assert.ok(count >= 3, `Every microscope step needs at least three implementation signals; received ${count}`);
  });
  assert.equal(annotations.length, 25);
  annotations.forEach((annotation) => {
    assert.ok(annotation.length <= 175, `Microscope annotation is too long (${annotation.length} chars): ${annotation}`);
    assert.doesNotMatch(annotation, /—|→/, `Microscope annotation should be a concise explanatory sentence: ${annotation}`);
  });
  assert.match(antigravitySource, /fast path selects the current question from the live interview graph/);
  assert.match(filmoraSource, /LLM gateway routes six specialist agents/);
  assert.match(mindscapeSource, /DeBERTa-v3 NLI tests every claim against its citations/);
  assert.match(antigravitySource, /label: "Evaluation loop"/);
  assert.match(mindscapeSource, /label: "Governed RL refinement"/);
  assert.match(liveVisuals, /EvaluationLoopGraphic/);
  assert.match(liveVisuals, /ClinicalRefinementGraphic/);
  assert.match(portfolio, /id="research-cont"/);
  assert.match(portfolio, /cards\(0, 3\)/);
  assert.match(portfolio, /cards\(3, 6\)/);
  assert.match(portfolio, /next === 3/);
  assert.match(portfolio, /document\.querySelector<HTMLElement>\("#contact"\)/);
  assert.match(portfolio, /LiveResearchMini index=\{item\.visual\} active=\{active\}/);
  assert.equal((researchSource.match(/^\s{4}signals:/gm) ?? []).length, 6);
  assert.doesNotMatch(researchSource, /^\s{4}proof:/gm);
  assert.doesNotMatch(portfolio, /item\.stack\.slice/);
  assert.match(portfolio, /items=\{item\.stack\.map\(\(technology\) => \(\{ label: technology \}\)\)\}/);
  assert.match(portfolio, /items=\{item\.signals\}/);
  assert.match(portfolio, /variant="metrics"/);
  // The signal rail is a continuous seamless marquee: the track animates one
  // full lap via CSS while the center highlight is measured from real geometry.
  assert.match(portfolio, /data-signal-index/);
  assert.match(css, /@keyframes vxSignalLap/);
  assert.match(css, /--vx-signal-lap-width/);
  assert.match(portfolio, /Real-time AI-Native Interviewing Platform/);
  assert.match(portfolio, /End-to-End Multimodal AI Production System/);
  assert.match(portfolio, /Medical AI Clinician-Support Product/);
  assert.match(portfolio, /Open-Source, Research & R&D Experience/);
  assert.match(portfolio, /Pre-generated \/ cached response audio/);
  assert.match(portfolio, /Decision support—not autonomous diagnosis/);
  assert.doesNotMatch(portfolio, /Start the real interview/);
  assert.match(portfolio, /250\+ completed interviews/);
  assert.match(portfolio, /built with a multi-agent orchestration and decision engine/);
  assert.match(portfolio, /integrated into Filmora Enterprise/);
  assert.match(portfolio, /agent reinforcement-learning observability and refinement/);
  assert.match(portfolio, /Yashwant_Bhyri/);
  assert.match(portfolio, /\+86 159 1412 2353/);
  assert.match(portfolio, /inPrimary && ti === cycle % cluster\.terms\.length/);
  assert.match(portfolio, /index === cycle % GALAXY_ANCHORS\.length/);
  assert.doesNotMatch(portfolio, /28% API-cost reduction|about 2% of end-to-end generation latency/);
  assert.match(portfolio, /INPUT/);
  assert.match(portfolio, /OPERATION/);
  assert.match(portfolio, /OUTPUT/);
  assert.match(portfolio, /Flask/);
  assert.match(portfolio, /SAM segmentation/);
  assert.match(portfolio, /INT8-quantized Depth Anything V2/);
  assert.match(portfolio, /five GPU texture controls/);
  assert.match(portfolio, /MEDICAL AI R&D PROJECT · CLINICIAN-SUPPORT PRODUCT/);
  assert.match(portfolio, /overviewComplete:.*overviewController\.complete/);
  assert.doesNotMatch(portfolio, /98 ms|98% STT|92% weakness/);
  assert.match(visuals, /FICTIONAL REPLAY/);
  assert.match(visuals, /trend-media\.svg/);
  assert.match(visuals, /trend-skill\.md/);
  assert.match(visuals, /12,751\+ pairs/);
  assert.match(antigravity, /validated question packet/);
  assert.match(antigravity, /fallback recovered the turn/);
  assert.match(antigravity, /OFFLINE RL OBSERVABILITY \+ REFINEMENT/);
  assert.match(filmora, /700\+ creative signals/);
  assert.match(filmora, /typed function and tool calls/);
  assert.match(filmora, /OBSERVABILITY \+ GOVERNED RL REFINEMENT/);
  assert.match(filmora, /role="button"/);
  assert.match(filmora, /onKeyDown=\{\(event\) =>/);
  assert.match(mindscape, /mood trend/);
  assert.match(mindscape, /GOVERNED RL REFINEMENT · OFFLINE ONLY/);
  assert.match(mindscape, /OFFLINE RL \+ EVAL/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /overscroll-behavior: contain/);
  assert.match(css, /touch-action: manipulation/);
  assert.match(css, /grid-template-columns: repeat\(2, minmax\(0, 1fr\)\);/);
  assert.match(css, /vxTrendSourceBlur/);
  assert.match(css, /vxTrendPlatformCycle/);
  await access(new URL("../public/yashwant-bhyri-resume.pdf", import.meta.url));
  await access(new URL("../public/trend-media.svg", import.meta.url));
});
