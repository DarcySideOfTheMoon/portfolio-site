import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { ProjectGrid } from "@/components/ProjectGrid";

export const metadata: Metadata = pageMetadata(
  "Selected Work",
  "Systems-focused product design work spanning onboarding, dashboards, and governance.",
  "/work",
);

export default function WorkIndexPage() {
  return (
    <div className="page-wrap work-index">
      <p className="eyebrow">Work</p>
      <ProjectGrid
        heading="Selected Work"
        headingLevel={1}
        eagerImages
        intro={
          <p>
            A selection of systems-focused product design work spanning
            onboarding, dashboards, and governance, plus PolicyGap, an
            independent AI practice project.
          </p>
        }
      />
    </div>
  );
}
