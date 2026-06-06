import type { TeamMember } from '../models/TeamMember';

export interface TeamRepository {
  getAllMembers(): Promise<TeamMember[]>;
  assignMember(member: TeamMember): Promise<void>;
  unassignMember(role: string, division: string): Promise<void>;
}
