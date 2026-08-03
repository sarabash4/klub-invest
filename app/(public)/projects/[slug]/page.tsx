import { ProjectDetailContainer } from "@/features/projects/components/project-detail-container";

type ProjectDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  return <ProjectDetailContainer slug={slug} />;
}
