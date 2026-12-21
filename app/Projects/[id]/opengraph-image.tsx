import { ImageResponse } from "next/og";
import getProjectWithId from "@/actions/getProjectWithId";
import { OG_SIZE, OgCard } from "@/lib/og";
import { workTypeLabel } from "@/lib/projects";

export const alt = "Open project on Cre8Team";
export const size = OG_SIZE;
export const contentType = "image/png";
export const revalidate = 300;

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const project = await getProjectWithId((await params).id).catch(() => null);
  if (!project) {
    return new ImageResponse(<OgCard eyebrow="Cre8Team" title="Find people to build with." />, size);
  }
  const chips = [workTypeLabel(project.work_type), ...project.skills].filter((c): c is string => !!c);
  return new ImageResponse(
    <OgCard
      eyebrow={project.role ? `Looking for: ${project.role}` : "Open project"}
      title={project.title}
      chips={chips}
      footer={`${project.applicants.length} applied so far · cre8-iota.vercel.app`}
    />,
    size
  );
}
