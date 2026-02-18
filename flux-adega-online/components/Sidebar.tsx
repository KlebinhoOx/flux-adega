import React from 'react';
import { LayoutDashboard, MessageSquare, Zap, Wine, Settings, LogOut, LifeBuoy, Image as ImageIcon, Home } from 'lucide-react';
import { ViewState, UserRole } from '../types';

interface SidebarProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  userRole: UserRole;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onChangeView, userRole, onLogout }) => {
  
  // Definição dos itens de navegação
  const allNavItems = [
    { 
      id: ViewState.DASHBOARD, 
      label: userRole === 'admin' ? 'Painel' : 'Início', 
      icon: userRole === 'admin' ? LayoutDashboard : Home,
      roles: ['admin', 'user']
    },
    { 
      id: ViewState.IMAGINE, 
      label: 'Studio', 
      icon: ImageIcon,
      roles: ['admin']
    },
    { 
      id: ViewState.ADEGA, 
      label: 'Adega', 
      icon: Wine,
      roles: ['admin', 'user']
    },
    { 
      id: ViewState.CHAT, 
      label: userRole === 'admin' ? 'Chat' : 'Suporte', 
      icon: userRole === 'admin' ? MessageSquare : LifeBuoy,
      roles: ['admin', 'user']
    },
  ];

  // Filtrar itens baseados no role do usuário
  const navItems = allNavItems.filter(item => item.roles.includes(userRole || 'user'));

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="relative z-20 hidden md:flex flex-col w-20 lg:w-72 h-full py-4 pl-4">
        <div className="h-full rounded-3xl glass-panel flex flex-col shadow-2xl ring-1 ring-white/5 overflow-hidden relative">
          
          {/* Decorative Glow */}
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-cyan-500/10 to-transparent pointer-events-none"></div>

          {/* Logo Section */}
          <div className="p-6 flex items-center gap-4 mb-6 relative z-10">
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-2xl blur-lg opacity-40 group-hover:opacity-75 transition duration-500 animate-pulse"></div>
              <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center border border-white/10 shadow-xl ring-1 ring-cyan-500/20 group-hover:ring-cyan-400/50 transition-all">
                <Zap className="w-6 h-6 text-cyan-400 fill-cyan-400/20" />
              </div>
            </div>
            <div className="hidden lg:block">
              <h1 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-slate-400 tracking-tight">
                Fluxapp
              </h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className={`w-1.5 h-1.5 rounded-full ${userRole === 'admin' ? 'bg-purple-500' : 'bg-emerald-500'} animate-pulse`}></span>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  {userRole === 'admin' ? 'Admin OS' : 'Cliente Vip'}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 space-y-2 relative z-10">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onChangeView(item.id)}
                  className={`relative w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 group overflow-hidden ${
                    isActive
                      ? 'text-white shadow-[0_0_20px_rgba(6,182,212,0.15)]'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-600/20 via-blue-600/10 to-transparent border-l-2 border-cyan-400" />
                  )}
                  
                  <item.icon 
                    className={`w-5 h-5 z-10 transition-transform duration-300 ${
                      isActive ? 'text-cyan-400 scale-110 drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]' : 'group-hover:text-cyan-200'
                    }`} 
                  />
                  
                  <span className={`font-medium z-10 hidden lg:block ${isActive ? 'text-white' : ''}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* User / Footer */}
          <div className="p-4 mt-auto border-t border-white/5 mx-4 space-y-2 relative z-10">
             <div className="flex items-center gap-3 w-full p-2 rounded-xl bg-white/5 group border border-white/5 hover:border-white/10 transition-colors">
              <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shadow-lg ring-2 ring-white/5
                ${userRole === 'admin' ? 'bg-gradient-to-br from-purple-500 to-indigo-500' : 'bg-gradient-to-br from-emerald-500 to-teal-500'}
              `}>
                {userRole === 'admin' ? 'AD' : 'CL'}
              </div>
              <div className="hidden lg:block text-left overflow-hidden">
                <p className="text-sm font-medium text-white truncate group-hover:text-cyan-200 transition-colors">
                  {userRole === 'admin' ? 'Administrador' : 'Cliente Vip'}
                </p>
                <p className="text-xs text-slate-500">Online • v2.0</p>
              </div>
            </div>

            <button 
              onClick={onLogout}
              className="flex items-center gap-3 w-full p-2 rounded-xl hover:bg-red-500/10 hover:text-red-400 text-slate-500 transition-colors group"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden lg:block text-sm font-medium">Sair</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-[#0f172a]/95 backdrop-blur-xl border-t border-white/10 z-[60] pb-safe">
        <div className="flex justify-around items-center p-2">
          {navItems.map((item) => {
             const isActive = currentView === item.id;
             return (
              <button
                key={item.id}
                onClick={() => onChangeView(item.id)}
                className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all min-w-[60px] ${
                  isActive ? 'text-cyan-400' : 'text-slate-500'
                }`}
              >
                <div className={`p-1.5 rounded-lg transition-all ${isActive ? 'bg-cyan-500/10 shadow-[0_0_10px_rgba(6,182,212,0.3)]' : ''}`}>
                   <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className={`text-[10px] font-medium ${isActive ? 'text-cyan-400' : 'text-slate-500'}`}>
                  {item.label}
                </span>
              </button>
             );
          })}
          <button
            onClick={onLogout}
            className="flex flex-col items-center gap-1 p-2 text-slate-500 min-w-[60px]"
          >
             <div className="p-1.5">
                <LogOut size={22} />
             </div>
             <span className="text-[10px] font-medium">Sair</span>
          </button>
        </div>
      </div>
    </>
  );
};