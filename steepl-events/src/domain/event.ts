export interface EventLocation {
  name: string;
  address: string;
  lat?: number;
  lng?: number;
}

export interface Event {
  id: string;
  slug: string;
  title: string;
  start: string; // ISO
  end: string; // ISO
  location: EventLocation;
  ministryId?: string;
  hostMinisterId?: string;
  description: string;
  externalSignupUrl?: string;
  capacity?: number;
  visibility: 'public'|'members'|'private';
  signups: string[]; // member ids
  createdAt: string;
  updatedAt: string;
}

