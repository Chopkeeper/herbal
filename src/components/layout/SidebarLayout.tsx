import React from 'react';
import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { Package, LayoutDashboard, Truck, ClipboardCheck, LogOut, FileText, Database, Factory, Globe } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useTranslation } from 'react-i18next';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Check if user is authenticated
function RequireAuth({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('token');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export function SidebarLayout() {
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const userName = localStorage.getItem('userName') || 'User';
  const role = localStorage.getItem('role') || 'Role';

  const menuItems = [
    { name: t('sidebar.dashboard'), path: '/', icon: LayoutDashboard },
    { name: t('sidebar.materials'), path: '/materials', icon: Database },
    { name: t('sidebar.inventory'), path: '/inventory', icon: Package },
    { name: t('sidebar.production'), path: '/production', icon: Factory },
    { name: t('sidebar.purchasing'), path: '/purchases', icon: Truck },
    { name: t('sidebar.qc'), path: '/qc', icon: ClipboardCheck },
    { name: t('sidebar.reports'), path: '/reports', icon: FileText },
  ];

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  return (
    <RequireAuth>
      <div className="flex h-screen bg-[#050505] text-[#e0e6ed] font-sans overflow-hidden">
        {/* Sidebar */}
        <aside className="w-[220px] flex flex-col bg-[#101214] border-r border-[#00f2ff]/15 py-5 transition-all relative shrink-0">
          
          {/* Top Logo */}
          <div className="px-5 pb-[30px] border-b border-[#00f2ff]/15 mb-5">
            <h1 className="text-[14px] tracking-[2px] text-[#00f2ff] uppercase flex items-center gap-[8px] font-bold m-0 p-0">
              <div className="w-[12px] h-[12px] bg-[#00f2ff] [clip-path:polygon(50%_0%,100%_50%,50%_100%,0%_50%)]"></div>
              Herbal ERP v.1
            </h1>
          </div>

          {/* Nav Links */}
          <nav className="flex-1 overflow-y-auto">
            <div className="mb-[24px]">
              <div className="text-[10px] text-[#4a5568] px-5 pb-2 font-[800]">CORE MODULES</div>
              <ul className="space-y-0">
                {menuItems.map((item) => {
                  const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                  return (
                    <li key={item.path}>
                      <Link
                        to={item.path}
                        className={cn(
                          'flex items-center px-5 py-3 text-[12px] uppercase tracking-[1px] transition-all duration-200 border-l-[3px] font-sans',
                          isActive 
                            ? 'bg-[#00f2ff]/15 text-[#00f2ff] border-l-[#00f2ff]' 
                            : 'text-[#718096] border-l-transparent hover:bg-[#00f2ff]/15 hover:text-[#00f2ff] hover:border-l-[#00f2ff]'
                        )}
                      >
                        <span className="font-medium">{item.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-[#00f2ff]/15">
            <button
              onClick={handleLogout}
              className="w-full flex items-center px-3 py-2 text-[#718096] text-[12px] uppercase tracking-[1px] font-bold hover:text-[#ff4e00] transition-colors"
            >
              <LogOut className="w-4 h-4 mr-3" />
              <span>{t('sidebar.logout')}</span>
            </button>
          </div>
        </aside>

        {/* Selected Main Content */}
        <main className="flex-1 flex flex-col relative h-full">
          <header className="h-[60px] border-b border-[#00f2ff]/15 flex items-center justify-between px-[30px] bg-[#101214]/50 shrink-0">
            <div className="flex gap-[24px] font-mono text-[11px] text-[#00f2ff]">
              <span>SYS_STATUS: OPTIMAL</span>
              <span>NETWORK: ENCRYPTED</span>
              <span>NODE_01: ACTIVE</span>
            </div>
            <div className="flex items-center gap-[15px]">
              
              {/* Language Switcher */}
              <div className="relative group mr-4">
                <button className="flex items-center gap-2 text-[10px] uppercase font-bold text-[#718096] hover:text-[#00f2ff] transition-colors font-mono">
                  <Globe className="w-4 h-4" />
                  {i18n.language}
                </button>
                <div className="absolute right-0 top-full mt-2 w-32 bg-[#101214] border border-[#00f2ff]/30 py-2 hidden group-hover:block z-50 rounded-[4px] shadow-lg">
                  <button onClick={() => i18n.changeLanguage('en')} className="w-full text-left px-4 py-2 text-[10px] text-[#e0e6ed] hover:bg-[#00f2ff]/15 hover:text-[#00f2ff] font-sans">English</button>
                  <button onClick={() => i18n.changeLanguage('th')} className="w-full text-left px-4 py-2 text-[10px] text-[#e0e6ed] hover:bg-[#00f2ff]/15 hover:text-[#00f2ff] font-sans">ไทย (Thai)</button>
                  <button onClick={() => i18n.changeLanguage('zh')} className="w-full text-left px-4 py-2 text-[10px] text-[#e0e6ed] hover:bg-[#00f2ff]/15 hover:text-[#00f2ff] font-sans">中文 (Chinese)</button>
                </div>
              </div>

              <div className="text-right">
                <div className="text-[12px] font-bold uppercase text-[#e0e6ed]">{userName.replace(' ', '_')}</div>
                <div className="text-[10px] text-[#718096] uppercase">{role}</div>
              </div>
              <div className="w-[30px] h-[30px] border border-[#00f2ff] rounded-[2px] bg-[linear-gradient(45deg,#101214,#2d3748)] grid place-items-center font-mono text-[#00f2ff] text-[12px] font-bold uppercase">
                {userName.substring(0, 2)}
              </div>
            </div>
          </header>
          
          <div className="flex-1 overflow-x-hidden overflow-y-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </RequireAuth>
  );
}
