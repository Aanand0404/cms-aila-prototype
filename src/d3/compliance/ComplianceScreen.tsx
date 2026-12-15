"use client";
import { Upload } from "lucide-react";
import { complianceDocs, ukDate } from "@/kit/data/sample";
import { ButtonLink } from "@/kit/ui/Button";
import { ListRow, RowList } from "@/kit/ui/ListRow";
import { ErrorState, EmptyState, SkeletonTable } from "@/kit/ui/States";
import { useMockLoad } from "@/kit/useMockLoad";
import type { ComplianceDoc } from "@/kit/data/types";
import { d3Href } from "../links";
import { PageHead } from "../shell/PageHead";

const GROUPS: { id: string; title: string; test: (d: ComplianceDoc) => boolean }[] = [
  { id: "action", title: "Needs action", test: (d) => d.status === "Missing" || d.status === "Expired" },
  { id: "soon", title: "Expiring soon", test: (d) => d.status === "Expiring" },
  { id: "ok", title: "In date", test: (d) => d.status === "Valid" },
];

/** Compliance documents grouped by what the user has to do, worst first. Rows open the owner's record. */
export function ComplianceScreen() {
  const { state, retry } = useMockLoad(500);
  const docs = state === "empty" ? [] : complianceDocs;
  const gaps = docs.filter((d) => d.status !== "Valid").length;

  return (
    <div className="mx-auto max-w-[880px]">
      <PageHead
        title="Compliance"
        sub={`${gaps} of ${complianceDocs.length} documents need attention`}
        action={<ButtonLink href={`${d3Href("upload")}?kind=compliance`} icon={Upload}>Upload a document</ButtonLink>}
      />
      {state === "loading" && <SkeletonTable rows={5} cols={3} />}
      {state === "error" && <ErrorState onRetry={retry} />}
      {state === "empty" && <EmptyState message="No compliance documents yet. Upload the first one." />}
      {state === "ready" && (
        <div className="space-y-10">
          {GROUPS.map((g) => {
            const rows = docs.filter(g.test);
            if (!rows.length) return null;
            return (
              <section key={g.id} aria-labelledby={`d3-cmp-${g.id}`}>
                <h2 id={`d3-cmp-${g.id}`} className="mb-3 text-h3 text-heading">{g.title}</h2>
                <RowList label={g.title}>
                  {rows.map((d) => (
                    <ListRow
                      key={d.id}
                      href={d3Href(d.subjectType === "Student" ? "students" : "companies", d.subjectId)}
                      title={d.title}
                      meta={d.subjectType}
                      status={d.status}
                      aside={d.expires ? `${d.status === "Expired" ? "Expired" : "Expires"} ${ukDate(d.expires)}` : "Not on file"}
                    />
                  ))}
                </RowList>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
