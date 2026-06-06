export interface TeamMember {
  id: string; // Unique ID (could be application ID or custom UUID)
  role: string;
  division: string;
  name: string;
  email: string;
  startDate: string; // YYYY-MM-DD
  source: 'application' | 'custom';
}
