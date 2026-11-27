import HomePageContent from "./HomePageContent";
import { loadPublicCloudRows } from "@/lib/cloud/boot";
import { publishedPropertiesFromPublicRows } from "@/lib/property-requests-server";

export default async function HomePage() {
  const rows = await loadPublicCloudRows().catch(() => null);
  // الصفحة الرئيسية تعرض صورة الغلاف فقط؛ الألبوم يُقرأ في صفحة التفاصيل.
  const publishedProperties = rows
    ? publishedPropertiesFromPublicRows(rows).map((property) => ({ ...property, images: [] }))
    : null;

  return <HomePageContent publishedProperties={publishedProperties} />;
}
