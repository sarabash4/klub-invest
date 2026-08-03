import { ApartmentDetailContainer } from "@/features/apartments/components/apartment-detail-container";

type ApartmentDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ApartmentDetailPage({ params }: ApartmentDetailPageProps) {
  const { id } = await params;
  return <ApartmentDetailContainer apartmentId={id} />;
}
