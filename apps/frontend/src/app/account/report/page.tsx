import type { Metadata } from "next";
import { PageHero } from "@/components/Common";
import { JobReportView } from "@/components/JobReportView";
import { Section } from "@/components/ui";

export const metadata: Metadata = { title: "Service report", robots: { index: false }, alternates: { canonical: "/account/report" } };

export default function Page() {
  return (
    <>
      <PageHero title="Service report" trail={[{ name: "My account", href: "/account" }, { name: "Report" }]} />
      <Section>
        <JobReportView />
      </Section>
    </>
  );
}
