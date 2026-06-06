import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import ApplicationsTable from './ApplicationsTable.tsx';
import MessagesTable from './MessagesTable.tsx';
import ChangePassword from './ChangePassword.tsx';
import TeamRoster from './TeamRoster.tsx';
import { ROLES } from '../../data/careers';

export default function AdminIndex() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'applications' | 'messages' | 'roster'>('applications');
  const [showSettings, setShowSettings] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  
  const [appMetrics, setAppMetrics] = useState({
    total: 0,
    hired: 0,
    rejected: 0,
    pending: 0,
    reviewed: 0
  });
  const activeJobsCount = ROLES.filter(r => r.type !== 'Internship').length; // Or just ROLES.length

  useEffect(() => {
    let mounted = true;

    async function initializeAdmin() {
      try {
        const { data: { session }, error: sessionError } = await supabase.auth.getSession();
        if (sessionError) throw sessionError;

        if (!session) {
          navigate('/admin/login');
          return;
        }

        // Fetch application statuses for metrics
        const { data: apps, error: countError } = await supabase
          .from('applications')
          .select('status');

        if (countError) throw countError;

        if (mounted && apps) {
          setUserEmail(session.user?.email || 'admin@namolabs.com');
          
          const metrics = { total: apps.length, hired: 0, rejected: 0, pending: 0, reviewed: 0 };
          apps.forEach(app => {
            if (app.status === 'hired') metrics.hired++;
            else if (app.status === 'rejected') metrics.rejected++;
            else if (app.status === 'pending') metrics.pending++;
            else if (app.status === 'reviewed') metrics.reviewed++;
          });
          
          setAppMetrics(metrics);
          setLoading(false);
        }
      } catch (err) {
        console.error('Admin init error:', err);
        navigate('/admin/login');
      }
    }

    initializeAdmin();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session && mounted) {
        navigate('/admin/login');
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      navigate('/admin/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-surface-ground text-ink flex flex-col items-center justify-center font-mono">
        <div className="w-12 h-12 border-2 border-ink border-t-lime animate-spin mb-4" />
        <span className="text-[10px] font-bold tracking-widest text-neutral-500 uppercase">
          Verifying Credentials...
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-ground text-ink flex flex-col font-body">
      {/* Header */}
      <header className="bg-surface-card border-b-4 border-ink py-4 sticky top-0 z-50">
        <div className="container-page flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex flex-col">
             <Link to="/admin" className="font-heading font-extrabold text-2xl tracking-tight uppercase hover:text-lime transition-none">
                NamoLabs // Admin
             </Link>
             <span className="font-mono text-[10px] tracking-widest text-neutral-500 uppercase font-bold mt-1">
                {userEmail}
             </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowSettings(true)}
              title="Security Settings"
              className="border-2 border-ink w-10 h-10 flex items-center justify-center bg-surface-ground hover:bg-ink hover:text-canvas transition-none shadow-[2px_2px_0_0_#1A1A1A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" className="group-hover:animate-spin">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
              </svg>
            </button>
            <button
              onClick={handleLogout}
              className="border-2 border-ink px-4 h-10 bg-surface-ground hover:bg-ink hover:text-canvas font-mono text-[10px] tracking-widest uppercase font-bold transition-none shadow-[2px_2px_0_0_#1A1A1A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              Terminate
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 py-12 w-full max-w-[1600px] mx-auto px-4 md:px-8">
        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-surface-card border-2 border-ink p-5 flex flex-col items-center justify-center shadow-[4px_4px_0_0_#1A1A1A]">
            <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 font-bold mb-2">Active Jobs</span>
            <span className="font-heading text-4xl font-extrabold text-ink tracking-tight">{activeJobsCount}</span>
          </div>
          <div className="bg-surface-card border-2 border-ink p-5 flex flex-col items-center justify-center shadow-[4px_4px_0_0_#1A1A1A]">
            <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 font-bold mb-2">Total Apps</span>
            <span className="font-heading text-4xl font-extrabold text-ink tracking-tight">{appMetrics.total}</span>
          </div>
          <div className="bg-surface-card border-2 border-ink p-5 flex flex-col items-center justify-center shadow-[4px_4px_0_0_#1A1A1A]">
            <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500 font-bold mb-2">In Process</span>
            <span className="font-heading text-4xl font-extrabold text-ink tracking-tight">{appMetrics.pending + appMetrics.reviewed}</span>
          </div>
          <div className="bg-lime border-2 border-ink p-5 flex flex-col items-center justify-center shadow-[4px_4px_0_0_#1A1A1A]">
            <span className="font-mono text-[10px] uppercase tracking-widest text-ink/80 font-bold mb-2">Hired</span>
            <span className="font-heading text-4xl font-extrabold text-ink tracking-tight">{appMetrics.hired}</span>
          </div>
          <div className="bg-red-50 border-2 border-ink p-5 flex flex-col items-center justify-center shadow-[4px_4px_0_0_#1A1A1A]">
            <span className="font-mono text-[10px] uppercase tracking-widest text-red-500 font-bold mb-2">Rejected</span>
            <span className="font-heading text-4xl font-extrabold text-red-600 tracking-tight">{appMetrics.rejected}</span>
          </div>
        </div>

        {/* Tab Controls (Brutalist toggle) */}
        <div className="flex flex-wrap gap-4 mb-8">
           <button
             onClick={() => setActiveTab('applications')}
             className={`font-mono text-[11px] font-bold tracking-widest uppercase border-2 border-ink px-6 py-3 transition-none ${activeTab === 'applications' ? 'bg-ink text-canvas shadow-[4px_4px_0_0_#1A1A1A]' : 'bg-surface-card text-ink hover:bg-surface-raised'}`}
           >
             Careers / Applications
           </button>
           <button
             onClick={() => setActiveTab('messages')}
             className={`font-mono text-[11px] font-bold tracking-widest uppercase border-2 border-ink px-6 py-3 transition-none ${activeTab === 'messages' ? 'bg-ink text-canvas shadow-[4px_4px_0_0_#1A1A1A]' : 'bg-surface-card text-ink hover:bg-surface-raised'}`}
           >
             Contact / Comm Log
           </button>
           <button
             onClick={() => setActiveTab('roster')}
             className={`font-mono text-[11px] font-bold tracking-widest uppercase border-2 border-ink px-6 py-3 transition-none ${activeTab === 'roster' ? 'bg-ink text-canvas shadow-[4px_4px_0_0_#1A1A1A]' : 'bg-surface-card text-ink hover:bg-surface-raised'}`}
           >
             Team Roster
           </button>
           <a
             href="/admin/offer-letter"
             target="_blank"
             rel="noopener noreferrer"
             className="font-mono text-[11px] font-bold tracking-widest uppercase border-2 border-ink px-6 py-3 transition-none bg-surface-card text-ink hover:bg-surface-raised flex items-center gap-2 ml-auto"
           >
             Custom Offer Letter ↗
           </a>
        </div>

        {/* Main Content Area */}
        <div className="min-h-[600px]">
          {activeTab === 'applications' && <ApplicationsTable />}
          {activeTab === 'messages' && <MessagesTable />}
          {activeTab === 'roster' && <TeamRoster />}
        </div>
      </main>

      {/* Settings Modal */}
      {showSettings && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={() => setShowSettings(false)}
        >
          <div 
            className="bg-surface-card border-4 border-ink shadow-[8px_8px_0_0_#1A1A1A] w-full max-w-md max-h-[90vh] overflow-y-auto flex flex-col relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowSettings(false)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center border-2 border-ink bg-surface-ground hover:bg-ink hover:text-canvas font-mono font-bold text-[14px] transition-none z-10"
            >
              ✕
            </button>
            <div className="p-2 pt-6">
              <ChangePassword />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
