-- Rename enum
ALTER TYPE "ShopStatus" RENAME TO "LocationStatus";

-- Rename table
ALTER TABLE "Shop" RENAME TO "Location";

-- Rename columns
ALTER TABLE "Location" RENAME COLUMN "shopCode" TO "locationCode";
ALTER TABLE "Location" RENAME COLUMN "shopNumber" TO "locationNumber";

-- Rename constraints
ALTER INDEX "Shop_pkey" RENAME TO "Location_pkey";
ALTER INDEX "Shop_shopCode_key" RENAME TO "Location_locationCode_key";
ALTER TABLE "Location" RENAME CONSTRAINT "Shop_categoryId_fkey" TO "Location_categoryId_fkey";
ALTER TABLE "Location" RENAME CONSTRAINT "Shop_floorId_fkey" TO "Location_floorId_fkey";
