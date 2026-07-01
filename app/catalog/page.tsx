import { CatalogView } from "@/components/catalog/CatalogView";

interface CatalogPageProps {
  searchParams: Promise<{
    location?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  }>;
}

const CatalogPage = async ({ searchParams }: CatalogPageProps) => {
  const params = await searchParams;
  const location = params.location?.trim() ?? "";
  const checkIn = params.checkIn ?? "";
  const checkOut = params.checkOut ?? "";
  const guestsParsed = Number(params.guests ?? "0");
  const guests = Number.isNaN(guestsParsed) || guestsParsed < 0 ? 0 : guestsParsed;

  return (
    <CatalogView
      location={location}
      checkIn={checkIn}
      checkOut={checkOut}
      guests={guests}
    />
  );
};

export default CatalogPage;