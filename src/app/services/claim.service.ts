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

  /** Admin: Approve a claim: PUT /api/admin/claims/:id  body: {status:"Approved"} */
  approveClaim(claimId: number): Observable<Claim> {
    return this.api.put<Claim>(`/admin/claims/${claimId}`, { status: 'Approved' });
  }

  /** Admin: Reject a claim: PUT /api/admin/claims/:id  body: {status:"Rejected"} */
  rejectClaim(claimId: number): Observable<Claim> {
    return this.api.put<Claim>(`/admin/claims/${claimId}`, { status: 'Rejected' });
  }
}
