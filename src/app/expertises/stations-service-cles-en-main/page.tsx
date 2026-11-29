import { ExpertiseView, expertiseMetadata } from "@/components/expertise-view";

const slug = "stations-service-cles-en-main";

export const metadata = expertiseMetadata(slug);

export default function Page() {
  return <ExpertiseView slug={slug} />;
}
