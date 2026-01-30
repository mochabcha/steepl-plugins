export type Role = 'member'|'minister'|'team'|'admin';

export interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  avatarUrl?: string;
  titles: string[];
  roles: Role[];
  ministriesJoined: string[]; // ministry ids
  passwordHash?: string; // demo only for credentials
  createdAt: string;
  updatedAt: string;
}

