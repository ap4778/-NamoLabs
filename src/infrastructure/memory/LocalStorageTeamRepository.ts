import type { TeamMember } from '../../domain/models/TeamMember';
import type { TeamRepository } from '../../domain/repositories/TeamRepository';

const STORAGE_KEY = 'namolabs_team_roster';

export class LocalStorageTeamRepository implements TeamRepository {
  async getAllMembers(): Promise<TeamMember[]> {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    try {
      return JSON.parse(data) as TeamMember[];
    } catch {
      return [];
    }
  }

  async assignMember(member: TeamMember): Promise<void> {
    const members = await this.getAllMembers();
    // Remove any existing member for this role and division
    const filtered = members.filter(m => !(m.role === member.role && m.division === member.division));
    filtered.push(member);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  }

  async unassignMember(role: string, division: string): Promise<void> {
    const members = await this.getAllMembers();
    const filtered = members.filter(m => !(m.role === role && m.division === division));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  }
}
