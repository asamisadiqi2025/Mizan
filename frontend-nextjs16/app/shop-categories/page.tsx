import PageHeader from "@/components/page-header";
import ExportCsvButton from "@/components/export-csv-button";
import { DataTable } from "@/components/shared/app-data-table";

import { columns } from "./columns";
import OpenShopCategoryDialog from "@/components/shared/forms/open-category-dialog";

interface ShopCategoryPageProps {
  searchParams: Promise<{ [key: string]: string }>;
}

export default async function ShopCategory({
  searchParams,
}: ShopCategoryPageProps) {
  const params = await searchParams;

  const query = new URLSearchParams({
    skip: params.skip ?? "0",
    limit: params.limit ?? "10",
    search: params.search ?? "",
  });

  const response = await fetch(
    `http://localhost:3000/api/shop-categories?${query.toString()}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch shop categories");
  }

  const result = await response.json();

  return (
    <div className="max-w-8xl mx-auto py-10">
      <PageHeader
        title="کتگوری دکان‌ها"
        description="مدیریت کتگوری دکان‌ها مارکت گالریا"
        actions={
          <>
            <ExportCsvButton
              filename="shop-categories.csv"
              fetchUrl="http://localhost:3000/api/shop-categories/export"
              columns={[
                {
                  header: "نام کتگوری",
                  accessorKey: "name",
                },
                {
                  header: "توضیحات",
                  accessorKey: "description",
                },
              ]}
            />

            <OpenShopCategoryDialog />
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