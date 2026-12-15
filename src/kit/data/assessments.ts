/**
 * AILA pre-assessments for each approval in the sample data (fictional). Shown in Direction 2 next
 * to the redline, and available to Directions 1 and 3. The user always confirms or overrides.
 */
export type Assessment = {
  recommendation: "Approve" | "Return";
  /** The approved-deviation rule AILA compared against, or why none applies. */
  rule: string;
  /** One or two plain sentences. */
  why: string;
};

export const assessments: Record<string, Assessment> = {
  a1: {
    recommendation: "Return",
    rule: "IP: licence up to 5 years (v9 26/02/2025)",
    why: "Outright ownership goes beyond the approved rule, which allows a licence only. Brightwater accepted a 3-year licence on a previous project.",
  },
  a2: {
    recommendation: "Approve",
    rule: "Field variation: end date up to 12 weeks",
    why: "An 8-week extension is within the limit and the company has budget. The student's visa runs past the new end date.",
  },
  a3: {
    recommendation: "Return",
    rule: "Insurance: public liability of at least £5m (no approved deviation)",
    why: "£2m is below the minimum and there is no rule that allows a lower cover. Ask Brightwater for a £5m certificate.",
  },
  a4: {
    recommendation: "Return",
    rule: "Liability: cap up to £250k (v9 26/02/2025)",
    why: "Uncapped liability for data breaches is outside every approved rule and needs a higher tier.",
  },
  a5: {
    recommendation: "Approve",
    rule: "Field variation: start date change before the project starts",
    why: "The project has not started and both parties agreed the new date in writing on 01/12/2026.",
  },
};
