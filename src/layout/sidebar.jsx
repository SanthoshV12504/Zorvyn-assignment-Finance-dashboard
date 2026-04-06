import React from 'react';
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  Zap, 
  LogOut, 
  ShieldCheck,
  Eye,
  X
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useStore } from '../store/useStore';

const NavItem = ({ to, icon: Icon, label, onClick }) => (
  <NavLink 
    to={to}
    onClick={onClick}
    className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-300 ${
      isActive ? 'bg-brand-emerald/10 text-brand-emerald border-r-4 border-brand-emerald shadow-[inset_0_0_20px_rgba(16,185,129,0.05)]' : 'text-slate-500 hover:bg-brand-slate/10 hover:text-brand-text'
    }`}
  >
    <Icon size={20} />
    <span className="font-bold text-xs uppercase tracking-widest">{label}</span>
  </NavLink>
);

export const Sidebar = () => {
  const { currentRole, setRole, isSidebarOpen, setSidebarOpen } = useStore();

  return (
    <>
      <div className={`fixed inset-y-0 left-0 z-50 w-72 bg-brand-surface border-r border-brand-slate/10 flex flex-col p-6 transition-transform duration-500 ease-in-out lg:translate-x-0 lg:static lg:h-screen ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-2xl font-bold text-brand-emerald tracking-tight">Zorvyn</h1>
            <p className="text-[10px] text-brand-text/40 uppercase tracking-widest font-bold">Financial Terminal</p>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 hover:bg-brand-slate/10 rounded-xl transition-all"
          >
            <X size={20} className="text-brand-text/60" />
          </button>
        </div>

        <nav className="flex-1 space-y-1">
          <NavItem to="/" icon={LayoutDashboard} label="Dashboard" onClick={() => setSidebarOpen(false)} />
          <NavItem to="/transactions" icon={ArrowLeftRight} label="Transactions" onClick={() => setSidebarOpen(false)} />
          <NavItem to="/insights" icon={Zap} label="Insights" onClick={() => setSidebarOpen(false)} />
        </nav>

        <div className="mt-auto space-y-6 pt-6 border-t border-brand-slate/10">
          <div className="p-4 rounded-2xl bg-brand-navy/50 border border-brand-slate/10">
            <div className="flex items-center gap-2 mb-3">
              {currentRole === 'Admin' ? <ShieldCheck size={16} className="text-brand-emerald" /> : <Eye size={16} className="text-blue-400" />}
              <span className="text-xs font-bold text-brand-text/80">{currentRole} Mode</span>
            </div>
            <button 
              onClick={() => setRole(currentRole === 'Admin' ? 'Viewer' : 'Admin')}
              className="w-full py-2.5 text-[10px] font-bold uppercase tracking-widest rounded-xl bg-brand-emerald/10 text-brand-emerald hover:bg-brand-emerald hover:text-black transition-all border border-brand-emerald/20"
            >
              Switch Role
            </button>
          </div>

          <div className="flex items-center gap-3 px-4 py-3 text-brand-text/40 hover:text-brand-text cursor-pointer transition-colors group">
            <LogOut size={18} className="group-hover:text-red-400 transition-colors" />
            <span className="font-bold text-xs uppercase tracking-widest">Logout</span>
          </div>
        </div>
      </div>
    </>
  );
};
