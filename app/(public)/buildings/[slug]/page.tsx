import { PublicBuildingDetailContainer } from "@/features/buildings/components/public-building-detail-container";

type BuildingDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function BuildingDetailPage({ params }: BuildingDetailPageProps) {
  const { slug } = await params;
  return <PublicBuildingDetailContainer slug={slug} />;
}
