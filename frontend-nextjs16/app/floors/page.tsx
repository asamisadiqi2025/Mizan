import PageHeader from "@/components/page-header";
import OpenFloorDialog from "@/components/shared/forms/open-floor-dialog";
import ExportCsvButton from "@/components/export-csv-button";
import { DataTable } from "@/components/shared/app-data-table";

import { columns } from "./columns";

interface FloorPageProps {
  searchParams: Promise<{ [key: string]: string }>;
}

export default async function Floors({ searchParams }: FloorPageProps) {
  const params = await searchParams;

  const query = new URLSearchParams({
    skip: params.skip ?? "0",
    limit: params.limit ?? "10",
    search: params.search ?? "",
  });

  const response = await fetch(
    `http://localhost:3000/api/floors?${query.toString()}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch floors");
  }

  const result = await response.json();

  return (
    <div className="max-w-8xl mx-auto py-10">
      <PageHeader
        title="طبقات"
        description="مدیریت طبقات مارکت گالریا"
        actions={
          <>
            <ExportCsvButton
              filename="floors.csv"
              fetchUrl="http://localhost:3000/api/floors/export"
              columns={[
                { header: "نام طبقه", accessorKey: "name" },
                { header: "موقعیت", accessorKey: "floorPosition" },
                { header: "ترتیب نمایش", accessorKey: "displayOrder" },
                { header: "توضیحات", accessorKey: "description" },
              ]}
            />

            <OpenFloorDialog />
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
