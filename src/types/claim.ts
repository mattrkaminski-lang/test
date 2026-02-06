export type ClaimStatus = "open" | "in_review" | "approved" | "denied" | "closed";

export interface Claim {
  id: string;
  claimNumber: string;
  claimant: string;
  subject: string;
  status: ClaimStatus;
  amount: number;
  dateSubmitted: string;
  dateUpdated: string;
}
