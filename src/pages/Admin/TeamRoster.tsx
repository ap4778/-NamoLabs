import { useState, useEffect } from 'react';
import { TEAM_HIERARCHY } from '../../data/hierarchy';
import { LocalStorageTeamRepository } from '../../infrastructure/memory/LocalStorageTeamRepository';
import type { TeamMember } from '../../domain/models/TeamMember';
import AssignMemberModal from './AssignMemberModal';

const teamRepo = new LocalStorageTeamRepository();

export default function TeamRoster() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [assigningRole, setAssigningRole] = useState<{role: string, division: string} | null>(null);

  useEffect(() => {
    loadMembers();
  }, []);

  async function loadMembers() {
    const data = await teamRepo.getAllMembers();
    setMembers(data);
  }

  const handleAssign = async (member: TeamMember) => {
    await teamRepo.assignMember(member);
    setAssigningRole(null);
    loadMembers();
  };

  const handleUnassign = async (role: string, division: string) => {
    if (confirm(`Remove the assignee from ${role}?`)) {
      await teamRepo.unassignMember(role, division);
      loadMembers();
    }
  };

  const getMemberForRole = (role: string, division: string) => {
    return members.find(m => m.role === role && m.division === division);
  };

  return (
    <div className="space-y-8 font-body">
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-heading font-extrabold text-2xl text-ink tracking-tight uppercase">
          Team Roster & Positions
        </h2>
        <div className="font-mono text-[10px] bg-ink text-canvas px-3 py-1 font-bold tracking-widest uppercase">
          {members.length} Assigned
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {TEAM_HIERARCHY.map((division) => (
          <div key={division.name} className="border-2 border-ink bg-surface-card shadow-[4px_4px_0_0_#1A1A1A]">
            <div className="bg-surface-dark text-canvas p-4 border-b-2 border-ink">
              <h3 className="font-mono text-[12px] font-bold tracking-widest uppercase">{division.name}</h3>
            </div>
            <div className="divide-y divide-ink/10">
              {division.roles.map((role) => {
                const assignee = getMemberForRole(role, division.name);
                return (
                  <div key={role} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-surface-raised transition-none">
                    <div>
                      <div className="font-bold text-ink text-[14px]">{role}</div>
                    </div>
                    
                    <div className="flex-shrink-0">
                      {assignee ? (
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="font-mono text-[11px] font-bold text-ink uppercase tracking-widest bg-lime px-2 py-0.5 border border-ink">
                              {assignee.name}
                            </div>
                            <div className="font-mono text-[9px] text-neutral-500 mt-1 uppercase">
                              Started: {assignee.startDate}
                            </div>
                          </div>
                          <button
                            onClick={() => handleUnassign(role, division.name)}
                            title="Remove Assignee"
                            className="w-8 h-8 flex items-center justify-center border-2 border-ink bg-surface-ground hover:bg-red-500 hover:text-canvas hover:border-red-500 transition-none"
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setAssigningRole({ role, division: division.name })}
                          className="font-mono text-[10px] tracking-widest font-bold uppercase border-2 border-ink px-4 py-2 hover:bg-ink hover:text-canvas transition-none shadow-[2px_2px_0_0_#1A1A1A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                        >
                          + Assign
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {assigningRole && (
        <AssignMemberModal
          role={assigningRole.role}
          division={assigningRole.division}
          onClose={() => setAssigningRole(null)}
          onAssign={handleAssign}
        />
      )}
    </div>
  );
}
