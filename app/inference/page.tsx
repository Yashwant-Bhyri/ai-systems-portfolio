import { LegacyShell } from "../legacy-shell";
import { ProjectDepthPage } from "../portfolio-v2";

export const metadata = { title: "Inference optimization engine — in depth · Yashwant Bhyri" };

export default function Page() {
  return <LegacyShell><ProjectDepthPage domain="inference" /></LegacyShell>;
}
