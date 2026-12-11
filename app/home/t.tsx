import type { Bi } from "./content";

/** Both languages are rendered; `html[lang]` shows one. Switching is instant and needs no re-render. */
export function T({ v }: { v: Bi }) {
  if (v.en === v.zh) return <>{v.en}</>;
  return (
    <>
      <span className="i-en">{v.en}</span>
      <span className="i-zh" lang="zh-CN">{v.zh}</span>
    </>
  );
}
