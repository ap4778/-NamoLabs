import { useState, useEffect } from 'react';
import { applicationRepository } from '../../infrastructure/container';
import type { TeamMember } from '../../domain/models/TeamMember';

interface ApplicationRow {
  id: string;
  job_id: string;
  full_name: string;
  email: string;
  status: string;
}

interface AssignMemberModalProps {
  role: string;
  division: string;
  onClose: () => void;
  onAssign: (member: TeamMember) => void;
}

export default function AssignMemberModal({ role, division, onClose, onAssign }: AssignMemberModalProps) {
  const [activeTab, setActiveTab] = useState<'applications' | 'custom'>('applications');
  const [applications, setApplications] = useState<ApplicationRow[]>([]);
  const [loading, setLoading] = useState(true);

  // Custom form state
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');
  const [customStartDate, setCustomStartDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    async function fetchApps() {
      try {
        const apps = await applicationRepository.getApplications();
        if (apps) {
          // Filter to only show people who applied for this role, or just show everyone.
          // Let's show everyone but sort the ones matching the role first.
          const sorted = apps.sort((a, b) => {
             const aMatch = a.job_id === role ? -1 : 1;
             const bMatch = b.job_id === role ? -1 : 1;
             return aMatch - bMatch;
          });
          setApplications(sorted as ApplicationRow[]);
        }
      } catch (err) {
        console.error('Failed to load apps for assignment', err);
      } finally {
        setLoading(false);
      }
    }
    fetchApps();
  }, [role]);

  const handleAssignFromApp = (app: ApplicationRow) => {
    onAssign({
      id: app.id,
      role,
      division,
      name: app.full_name,
      email: app.email,
      startDate: new Date().toISOString().split('T')[0],
      source: 'application'
    });
  };

  const handleAssignCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    onAssign({
      id: crypto.randomUUID(),
      role,
      division,
      name: customName,
      email: customEmail,
      startDate: customStartDate,
      source: 'custom'
    });
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 font-body" onClick={onClose}>
      <div 
        className="bg-surface-card border-4 border-ink shadow-[8px_8px_0_0_#1A1A1A] w-full max-w-2xl max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center border-2 border-ink bg-surface-ground hover:bg-ink hover:text-canvas font-mono font-bold text-[14px] transition-none z-10"
        >
          ✕
        </button>

        <div className="p-8">
          <h2 className="font-heading font-extrabold text-2xl uppercase tracking-tight mb-2 text-ink">
            Assign Position
          </h2>
          <p className="font-mono text-[11px] tracking-widest text-neutral-500 uppercase mb-8">
            Division: {division} | Role: <span className="font-bold text-ink">{role}</span>
          </p>

          <div className="flex flex-wrap gap-4 mb-6">
            <button
              onClick={() => setActiveTab('applications')}
              className={`font-mono text-[11px] font-bold tracking-widest uppercase border-2 border-ink px-4 py-2 transition-none ${activeTab === 'applications' ? 'bg-ink text-canvas shadow-[4px_4px_0_0_#1A1A1A]' : 'bg-surface-card text-ink hover:bg-surface-raised'}`}
            >
              From Applications
            </button>
            <button
              onClick={() => setActiveTab('custom')}
              className={`font-mono text-[11px] font-bold tracking-widest uppercase border-2 border-ink px-4 py-2 transition-none ${activeTab === 'custom' ? 'bg-ink text-canvas shadow-[4px_4px_0_0_#1A1A1A]' : 'bg-surface-card text-ink hover:bg-surface-raised'}`}
            >
              Custom Entry
            </button>
          </div>

          {activeTab === 'applications' && (
            <div className="border-2 border-ink bg-surface-ground overflow-hidden">
              {loading ? (
                <div className="p-8 text-center font-mono text-[10px] uppercase tracking-widest">Loading...</div>
              ) : applications.length === 0 ? (
                <div className="p-8 text-center font-mono text-[10px] uppercase tracking-widest">No applications found.</div>
              ) : (
                <div className="max-h-[300px] overflow-y-auto">
                  <table className="w-full text-left font-body text-sm whitespace-nowrap">
                    <thead className="sticky top-0 bg-surface-dark text-canvas">
                      <tr className="font-mono text-[10px] uppercase tracking-widest">
                        <th className="px-4 py-3 font-bold">Applicant</th>
                        <th className="px-4 py-3 font-bold">Applied Role</th>
                        <th className="px-4 py-3 font-bold text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ink/10">
                      {applications.map(app => (
                        <tr key={app.id} className="hover:bg-surface-raised">
                          <td className="px-4 py-3">
                            <div className="font-bold text-[14px] text-ink">{app.full_name}</div>
                            <div className="font-mono text-[10px] text-neutral-500">{app.email}</div>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`font-mono text-[9px] px-1.5 py-0.5 border ${app.job_id === role ? 'border-lime text-lime bg-lime/10' : 'border-ink text-ink bg-surface-card'}`}>
                              {app.job_id}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <button
                              onClick={() => handleAssignFromApp(app)}
                              className="font-mono text-[9px] uppercase tracking-widest font-bold border-2 border-ink px-3 py-1 bg-surface-card hover:bg-lime hover:border-lime transition-none"
                            >
                              Assign
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'custom' && (
            <form onSubmit={handleAssignCustom} className="space-y-4">
              <div>
                <label className="block font-mono text-[10px] font-bold tracking-widest uppercase text-ink mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={customName}
                  onChange={e => setCustomName(e.target.value)}
                  className="w-full border-2 border-ink bg-surface-ground px-4 py-3 font-mono text-[12px] focus:outline-none focus:border-lime focus:shadow-[4px_4px_0_0_#CDFF00] transition-none"
                  placeholder="e.g. Yash"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold tracking-widest uppercase text-ink mb-2">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={customEmail}
                  onChange={e => setCustomEmail(e.target.value)}
                  className="w-full border-2 border-ink bg-surface-ground px-4 py-3 font-mono text-[12px] focus:outline-none focus:border-lime focus:shadow-[4px_4px_0_0_#CDFF00] transition-none"
                  placeholder="e.g. yash@namolabs.in"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] font-bold tracking-widest uppercase text-ink mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  required
                  value={customStartDate}
                  onChange={e => setCustomStartDate(e.target.value)}
                  className="w-full border-2 border-ink bg-surface-ground px-4 py-3 font-mono text-[12px] focus:outline-none focus:border-lime focus:shadow-[4px_4px_0_0_#CDFF00] transition-none"
                />
              </div>
              <button
                type="submit"
                className="w-full border-2 border-ink bg-ink text-canvas font-mono text-[12px] font-bold tracking-widest uppercase py-4 mt-4 hover:bg-lime hover:text-ink hover:border-lime shadow-[4px_4px_0_0_#1A1A1A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
              >
                Add Custom Member
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
