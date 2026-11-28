export type ClaimStatus = 'Pending' | 'Approved' | 'Rejected';

export interface Claim {
  claimId: number;
  itemId: number;
  itemTitle?: string;
  userId: number;
  userName?: string;
  message: string;
  claimStatus: ClaimStatus;
  claimDate?: string;
}

/** Matches the backend ClaimRequest DTO: itemId + message */
export interface CreateClaimRequest {
  itemId: number;
  message: string;    // backend field name: message
}
