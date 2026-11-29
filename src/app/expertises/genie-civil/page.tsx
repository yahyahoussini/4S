import { ExpertiseView, expertiseMetadata } from "@/components/expertise-view";

const slug = "genie-civil";

export const metadata = expertiseMetadata(slug);

export default function Page() {
  return <ExpertiseView slug={slug} />;
}
