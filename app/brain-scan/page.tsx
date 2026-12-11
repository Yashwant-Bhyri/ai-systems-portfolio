import { LegacyShell } from "../legacy-shell";
import { BrainScan } from "./brain-scan";

export const metadata = { title: "Quantization scan — the answer, and the layers under it" };

export default function Page() {
  return <LegacyShell><BrainScan /></LegacyShell>;
}
