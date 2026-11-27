import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Claim, CreateClaimRequest } from '../models/claim.model';

@Injectable({
  providedIn: 'root'
})
export class ClaimService {
  constructor(private api: ApiService) {}

  /** Submit a claim for a Found item: POST /api/claims */
  submitClaim(payload: CreateClaimRequest): Observable<Claim> {
    return this.api.post<Claim>('/claims', payload);
  }

  /** Get claims submitted by the logged-in student: GET /api/claims/my */
  getMyClaims(): Observable<Claim[]> {
    return this.api.get<Claim[]>('/claims/my');
  }

  /** Admin: Get all submitted claims: GET /api/admin/claims */
  getAllClaimsForAdmin(): Observable<Claim[]> {
    return this.api.get<Claim[]>('/admin/claims');
  }

  /** Admin: Approve a claim: PATCH /api/admin/claims/:id/approve */
  approveClaim(claimId: number): Observable<Claim> {
    return this.api.patch<Claim>(`/admin/claims/${claimId}/approve`);
  }

  /** Admin: Reject a claim: PATCH /api/admin/claims/:id/reject */
  rejectClaim(claimId: number): Observable<Claim> {
    return this.api.patch<Claim>(`/admin/claims/${claimId}/reject`);
  }
}
