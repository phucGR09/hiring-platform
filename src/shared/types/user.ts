export type Role = 'recruiter' | 'hiring_manager';

export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  role: Role;
  created_at: string;
  updated_at: string;
  permissions: string[];
}