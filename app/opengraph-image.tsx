import { ImageResponse } from "next/og";
import { OG_SIZE, OgCard } from "@/lib/og";

export const alt = "Cre8Team — post a project and find the people to build it with";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <OgCard
      eyebrow="Find people to build with"
      title="Post a project. Find the people to build it with."
      highlight="people"
      chips={["Remote", "Hybrid", "On-site", "Any skill"]}
    />,
    size
  );
}
