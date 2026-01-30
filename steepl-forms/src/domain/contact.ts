export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface JoinRequest {
  id: string;
  memberId: string;
  ministryId: string;
  note?: string;
  status: 'pending'|'approved'|'denied';
  createdAt: string;
  decidedAt?: string;
}

