import { ServiceDetail } from "@/components/sections/ServiceDetail";
import { servicePage } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

const page = servicePage("/services/enterprise-solutions");

export const metadata = pageMetadata({ ...page.meta, path: page.path });

export default function EnterpriseSolutionsPage() {
  return <ServiceDetail page={page} />;
}
