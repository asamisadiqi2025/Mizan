import PageHeader from "@/components/page-header";
import ExportCsvButton from "@/components/export-csv-button";
import { DataTable } from "@/components/shared/app-data-table";

import { columns } from "./columns";
import OpenLocationDialog from "@/components/shared/forms/open-location-dialog";

interface LocationsPageProps {
  searchParams: Promise<{ [key: string]: string }>;
}

export default async function Locations({ searchParams }: LocationsPageProps) {
  const params = await searchParams;

  const query = new URLSearchParams({
    skip: params.skip ?? "0",
    limit: params.limit ?? "10",
    search: params.search ?? "",
  });

  const response = await fetch(
    `http://localhost:3000/api/locations?${query.toString()}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch locations");
  }

  const result = await response.json();

  return (
    <div className="max-w-8xl mx-auto py-10">
      <PageHeader
        title="دکان‌ها"
        description="مدیریت دکان‌ها و واحدهای کرایوی مارکت گالریا"
        actions={
          <>
            <ExportCsvButton
              filename="locations.csv"
              fetchUrl="http://localhost:3000/api/locations/export"
              columns={[
                { header: "کد دکان", accessorKey: "locationCode" },
                { header: "شماره دکان", accessorKey: "locationNumber" },
                { header: "طبقه", accessorKey: "floor.name" },
                { header: "کتگوری", accessorKey: "category.name" },
                { header: "کرایه", accessorKey: "rentAmount" },
                { header: "مساحت", accessorKey: "areaInSquareMeters" },
                { header: "وضعیت", accessorKey: "status" },
                { header: "توضیحات", accessorKey: "description" },
              ]}
            />

            <OpenLocationDialog />
          </>
        }
      />

      <div className="py-10">
        <DataTable
          columns={columns}
          data={result.data}
          total={result.total}
        />
      </div>
    </div>
  );
}
