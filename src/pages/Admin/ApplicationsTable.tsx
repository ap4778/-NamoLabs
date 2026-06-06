import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { applicationRepository } from '../../infrastructure/container';

interface ApplicationRow {
  id: string;
  job_id: string;
  full_name: string;
  email: string;
  phone: string;
  resume_url: string;
  cover_letter: string;
  status: 'pending' | 'reviewed' | 'rejected' | 'hired';
  applied_at: string;
}

function parseDossier(coverLetter: string) {
  const linkedinMatch = coverLetter.match(/LinkedIn:\s*([^\n]+)/i);
  const githubMatch = coverLetter.match(/GitHub:\s*([^\n]+)/i);
  const portfolioMatch = coverLetter.match(/Portfolio:\s*([^\n]+)/i);
  
  let textOnly = coverLetter
    .replace(/LinkedIn:\s*([^\n]+)/i, '')
    .replace(/GitHub:\s*([^\n]+)/i, '')
    .replace(/Portfolio:\s*([^\n]+)/i, '')
    .trim();
    
  return {
    linkedin: linkedinMatch && linkedinMatch[1] !== 'N/A' ? linkedinMatch[1].trim() : null,
    github: githubMatch && githubMatch[1] !== 'N/A' ? githubMatch[1].trim() : null,
    portfolio: portfolioMatch && portfolioMatch[1] !== 'N/A' ? portfolioMatch[1].trim() : null,
    text: textOnly
  };
}

export default function ApplicationsTable() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<ApplicationRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [selectedApp, setSelectedApp] = useState<ApplicationRow | null>(null);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyPhone = useCallback((phone: string) => {
    navigator.clipboard.writeText(phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 1500);
  }, []);

  async function fetchApplications() {
    setErrorMsg(null);
    try {
      const data = await applicationRepository.getApplications();
      setApplications(data || []);
    } catch (err: unknown) {
      console.error('Error fetching applications:', err);
      setErrorMsg('Failed to load applications from database.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleStatusChange = async (app: ApplicationRow, newStatus: ApplicationRow['status']) => {
    setUpdatingId(app.id);
    setErrorMsg(null);

    try {
      await applicationRepository.updateApplicationStatus(app.id, newStatus);
      setApplications(prev =>
        prev.map(a => (a.id === app.id ? { ...a, status: newStatus } : a))
      );
      
      // If hired, redirect to generate offer letter with params
      if (newStatus === 'hired') {
        navigate(`/admin/offer-letter?candidateName=${encodeURIComponent(app.full_name)}&roleName=${encodeURIComponent(app.job_id)}`);
      }
      
      if (selectedApp && selectedApp.id === app.id) {
        setSelectedApp({ ...selectedApp, status: newStatus });
      }
    } catch (err: unknown) {
      console.error('Error updating status:', err);
      const message = err instanceof Error ? err.message : 'Unknown error';
      setErrorMsg(`Failed to update application status: ${message}`);
    } finally {
      setUpdatingId(null);
    }
  };

  const handleViewResume = async (resumePath: string) => {
    if (!resumePath) return;
    try {
      const signedUrl = await applicationRepository.getResumeSignedUrl(resumePath);
      window.open(signedUrl, '_blank', 'noopener,noreferrer');
    } catch (err: unknown) {
      console.error('Resume access error:', err);
      alert(`Could not access resume.`);
    }
  };

  const getStatusClasses = (status: ApplicationRow['status']) => {
    switch (status) {
      case 'hired':
        return 'bg-lime text-ink border-lime shadow-[2px_2px_0_0_#1A1A1A]';
      case 'rejected':
        return 'bg-red-500 text-canvas border-red-500 shadow-[2px_2px_0_0_#1A1A1A]';
      case 'reviewed':
        return 'bg-cyan-500 text-ink border-cyan-500 shadow-[2px_2px_0_0_#1A1A1A]';
      default:
        return 'bg-surface-raised text-ink border-ink shadow-[2px_2px_0_0_#1A1A1A]';
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 font-mono">
        <div className="w-8 h-8 border-2 border-ink border-t-lime animate-spin mb-4" />
        <span className="text-[10px] uppercase tracking-widest text-neutral-500 font-bold">
          Loading Data...
        </span>
      </div>
    );
  }

  // SINGLE APPLICANT DETAILED VIEW
  if (selectedApp) {
    const parsed = parseDossier(selectedApp.cover_letter);
    
    return (
      <div className="bg-surface-card border-2 border-ink shadow-[4px_4px_0_0_#1A1A1A] flex flex-col font-body mb-10">
        <div className="border-b-2 border-ink p-8 bg-surface-ground flex flex-col md:flex-row justify-between items-start gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <button
                onClick={() => setSelectedApp(null)}
                className="font-mono text-[10px] tracking-widest text-neutral-500 hover:text-ink uppercase font-bold border border-transparent hover:border-ink px-2 py-1 transition-none"
              >
                ← Back to List
              </button>
            </div>
            <h3 className="font-heading font-extrabold text-4xl text-ink uppercase tracking-tight">
              {selectedApp.full_name}
            </h3>
            <p className="font-mono text-[11px] text-neutral-500 uppercase tracking-widest mt-3 flex items-center gap-2">
              Target Role 
              <span className="font-bold border border-ink px-1.5 py-0.5 bg-surface-card text-ink shadow-[1px_1px_0_0_#1A1A1A]">
                {selectedApp.job_id}
              </span>
            </p>
          </div>
          
          <div className="flex flex-col gap-3 min-w-[240px]">
             <div className="relative group">
               <select
                  value={selectedApp.status}
                  onChange={(e) => handleStatusChange(selectedApp, e.target.value as ApplicationRow['status'])}
                  className={`appearance-none font-mono text-[11px] font-bold uppercase tracking-widest border-2 w-full px-5 py-3 focus:outline-none cursor-pointer text-center transition-all duration-200 ${getStatusClasses(selectedApp.status)} hover:brightness-95`}
                >
                  <option value="pending">PENDING</option>
                  <option value="reviewed">REVIEWED</option>
                  <option value="rejected">REJECTED</option>
                  <option value="hired">HIRE (GENERATE OFFER)</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-50 text-[10px]">▼</div>
              </div>
              
              {selectedApp.resume_url && (
                <button
                  onClick={() => handleViewResume(selectedApp.resume_url)}
                  className="group relative font-mono text-[11px] font-bold tracking-widest uppercase border-2 border-ink bg-surface-card text-ink px-5 py-3 hover:bg-ink hover:text-canvas transition-colors duration-200 flex justify-center items-center gap-2"
                >
                  <span>View Resume PDF</span>
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1">→</span>
                </button>
              )}
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-[1fr_300px] gap-12">
          {/* Main Content */}
          <div>
            <h4 className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 font-bold mb-4 border-b-2 border-ink/10 pb-2">Application Answers</h4>
            <div className="font-body text-[14px] leading-[1.8] text-ink whitespace-pre-wrap max-w-[65ch]">
              {parsed.text}
            </div>
          </div>
          
          {/* Sidebar Links */}
          <div className="space-y-6">
            <div className="bg-surface-raised border border-ink/10 p-6 flex flex-col gap-6">
               <div>
                 <h4 className="font-mono text-[9px] tracking-widest uppercase text-neutral-400 font-bold mb-2">Contact</h4>
                 <div className="space-y-1">
                   <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${selectedApp.email}`} target="_blank" rel="noopener noreferrer" className="font-mono text-[12px] text-ink font-bold break-all hover:text-lime hover:underline decoration-2 underline-offset-4">{selectedApp.email}</a>
                   {selectedApp.phone && selectedApp.phone !== '' && (
                     <div className="flex items-center gap-2 mt-1">
                       <a href={`tel:${selectedApp.phone.replace(/\s/g,'')}`} className="font-mono text-[12px] text-ink font-bold hover:text-lime hover:underline decoration-2 underline-offset-4">
                         📞 {selectedApp.phone}
                       </a>
                       <button
                         onClick={() => handleCopyPhone(selectedApp.phone)}
                         className="font-mono text-[9px] uppercase tracking-widest border border-ink px-1.5 py-0.5 hover:bg-lime hover:border-lime hover:text-ink transition-none"
                         title="Copy phone number"
                       >
                         {copiedPhone ? '✓' : 'Copy'}
                       </button>
                     </div>
                   )}
                   {(!selectedApp.phone || selectedApp.phone === '') && (
                     <div className="font-mono text-[11px] text-neutral-400 italic">No phone on file</div>
                   )}
                 </div>
               </div>
               
               <div className="w-full h-px bg-ink/10"></div>
               
               <div>
                 <h4 className="font-mono text-[9px] tracking-widest uppercase text-neutral-400 font-bold mb-3">Profiles</h4>
                 <div className="flex flex-col gap-2">
                   {parsed.linkedin ? (
                     <a href={parsed.linkedin} target="_blank" rel="noopener noreferrer" className="font-mono text-[12px] text-lime font-bold uppercase tracking-widest hover:underline decoration-2 underline-offset-4 flex items-center justify-between group">
                       LinkedIn <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                     </a>
                   ) : (
                     <span className="font-mono text-[12px] text-neutral-400 flex items-center justify-between">No LinkedIn</span>
                   )}
                   {parsed.github ? (
                     <a href={parsed.github} target="_blank" rel="noopener noreferrer" className="font-mono text-[12px] text-lime font-bold uppercase tracking-widest hover:underline decoration-2 underline-offset-4 flex items-center justify-between group">
                       GitHub <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                     </a>
                   ) : (
                     <span className="font-mono text-[12px] text-neutral-400 flex items-center justify-between">No GitHub</span>
                   )}
                   {parsed.portfolio ? (
                     <a href={parsed.portfolio} target="_blank" rel="noopener noreferrer" className="font-mono text-[12px] text-lime font-bold uppercase tracking-widest hover:underline decoration-2 underline-offset-4 flex items-center justify-between group">
                       Portfolio <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
                     </a>
                   ) : null}
                 </div>
               </div>
               
               <div className="w-full h-px bg-ink/10"></div>
               
               <div>
                 <h4 className="font-mono text-[9px] tracking-widest uppercase text-neutral-400 font-bold mb-2">Metadata</h4>
                 <div className="font-mono text-[11px] text-neutral-600 uppercase tracking-widest leading-relaxed">
                   Applied:<br/>
                   <span className="text-ink font-bold">{new Date(selectedApp.applied_at).toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' })}</span>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // LIST VIEW
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-heading font-extrabold text-2xl text-ink tracking-tight uppercase flex items-center gap-3">
            Applications Pool
            <span className="font-mono text-[11px] font-bold tracking-widest bg-ink text-canvas px-2 py-0.5">
              {applications.length}
            </span>
          </h2>
        </div>
        <button
          onClick={fetchApplications}
          className="font-mono text-[10px] font-bold tracking-widest uppercase border-2 border-ink px-4 py-2 hover:bg-ink hover:text-canvas transition-none bg-surface-card cursor-pointer shadow-[2px_2px_0_0_#1A1A1A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          ↻ Refresh Database
        </button>
      </div>

      {errorMsg && (
        <div className="p-4 border-l-4 border-red-500 bg-red-500/10 text-red-600 font-mono text-[11px] uppercase tracking-wider leading-relaxed flex items-start gap-3">
          <span className="font-bold tracking-widest">⚠ DB Error</span>
          <span className="opacity-80">{errorMsg}</span>
        </div>
      )}

      {applications.length === 0 ? (
        <div className="border-2 border-dashed border-ink p-20 text-center bg-surface-card">
          <div className="text-3xl mb-4 font-mono text-neutral-400">∅</div>
          <p className="font-mono font-bold text-ink text-[12px] uppercase tracking-widest">No Applications Present</p>
          <p className="font-mono text-neutral-500 text-[10px] uppercase tracking-widest mt-2">
            Awaiting new submissions to the datastore.
          </p>
        </div>
      ) : (
        <div className="border-2 border-ink bg-surface-card shadow-[4px_4px_0_0_#1A1A1A]">
          <div className="overflow-x-auto">
            <table className="w-full text-left font-body text-sm whitespace-nowrap tabular-nums">
              <thead>
                <tr className="bg-surface-dark text-canvas border-b-2 border-ink font-mono text-[10px] uppercase tracking-widest select-none">
                  <th className="px-6 py-4 font-bold">Applicant</th>
                  <th className="px-6 py-4 font-bold">Role</th>
                  <th className="px-6 py-4 font-bold text-right">Date</th>
                  <th className="px-6 py-4 font-bold">Status</th>
                  <th className="px-6 py-4 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-300/30">
                {applications.map((app) => (
                  <tr
                    key={app.id}
                    className={`hover:bg-surface-dark hover:text-canvas transition-none group cursor-pointer ${
                      updatingId === app.id ? 'opacity-50 pointer-events-none' : ''
                    }`}
                    onClick={() => setSelectedApp(app)}
                  >
                    <td className="px-6 py-4">
                      <div className="font-bold text-[14px] mb-1 group-hover:text-canvas text-ink">
                        {app.full_name}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 group-hover:text-neutral-400">
                        {app.email}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="font-mono text-[10px] font-bold tracking-widest uppercase border border-ink px-2 py-0.5 bg-surface-ground text-ink group-hover:bg-transparent group-hover:text-canvas group-hover:border-neutral-500">
                        {app.job_id}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-right font-mono text-[10px] uppercase tracking-widest text-neutral-500 group-hover:text-neutral-400">
                      {new Date(app.applied_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: '2-digit',
                      })}
                    </td>

                    <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                      <div className="relative inline-block w-[120px]">
                        <select
                          value={app.status}
                          onChange={(e) => handleStatusChange(app, e.target.value as ApplicationRow['status'])}
                          className={`appearance-none font-mono text-[10px] font-bold uppercase tracking-widest border-2 w-full px-3 py-1.5 focus:outline-none cursor-pointer text-center ${getStatusClasses(app.status)}`}
                        >
                          <option value="pending">PENDING</option>
                          <option value="reviewed">REVIEWED</option>
                          <option value="rejected">REJECTED</option>
                          <option value="hired">HIRED</option>
                        </select>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 text-right">
                       <button
                          onClick={(e) => { e.stopPropagation(); setSelectedApp(app); }}
                          className="font-mono text-[9px] tracking-widest uppercase font-bold border-2 border-ink px-3 py-1.5 hover:bg-lime hover:text-ink hover:border-lime transition-none text-ink bg-surface-ground group-hover:bg-transparent group-hover:text-lime group-hover:border-lime inline-block"
                        >
                          View ↗
                        </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
