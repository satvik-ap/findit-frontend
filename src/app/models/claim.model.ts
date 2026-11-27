export type ClaimStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface Claim {
  id: number;
  itemId: number;
  itemTitle: string;
  claimantId: number;
  claimantName: string;
  claimantEmail?: string;
  description: string;
  proofDetails?: string;
  status: ClaimStatus;
  createdAt: string;
}

export interface CreateClaimRequest {
  itemId: number;
  description: string;
  proofDetails?: string;
}
