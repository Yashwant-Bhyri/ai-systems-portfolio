import { LegacyShell } from "../legacy-shell";
import { PosterReview } from "./posters";

export const metadata = { title: "Project poster — three directions" };

export default function Page() {
  return <LegacyShell><PosterReview /></LegacyShell>;
}
