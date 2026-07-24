import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { handleImageError } from '../../utils/imageFallback';
import {
  LayoutDashboard,
  Tag,
  Megaphone,
  FolderHeart,
  Inbox,
  Users,
  CreditCard,
  BarChart3,
  ShieldCheck,
  LogOut,
  X
} from 'lucide-react';

export const Sidebar = ({ isOpen, setIsOpen }) => {
  const { logout, stats } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
    { path: '/categories', label: 'Categories', icon: Tag, badge: null },
    { path: '/campaigns', label: 'Campaigns', icon: Megaphone, badge: null },
    { path: '/projects', label: 'Projects', icon: FolderHeart, badge: null },
    { path: '/requests', label: 'Requests', icon: Inbox, badge: stats.pendingRequests, badgeColor: 'bg-[#E63946]' },
    { path: '/users', label: 'Users', icon: Users, badge: null },
    { path: '/transactions', label: 'Transactions', icon: CreditCard, badge: null },
    { path: '/reports', label: 'Reports', icon: BarChart3, badge: null },
    { path: '/roles', label: 'Roles & Permissions', icon: ShieldCheck, badge: null }
  ];

  const handleNavClick = () => {
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-72 bg-[#111827] text-gray-300 flex flex-col justify-between transition-transform duration-300 ease-in-out border-r border-gray-800
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Sidebar Header with Brand Logo */}
        <div>
          <div className="p-5 flex items-center justify-between border-b border-gray-800/80">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white p-1 shadow-md flex items-center justify-center shrink-0 border border-gray-700">
                <img
                  src="/logo.png"
                  alt="Anbu Suzh Ulagu Logo"
                  className="w-full h-full object-contain"
                  onError={(e) => handleImageError(e, 'logo')}
                />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-white text-base tracking-tight leading-tight flex items-center gap-1.5">
                  Anbu Suzh Ulagu
                </span>
                <span className="text-[11px] text-[#FDB515] font-medium tracking-wide">
                  Let humanity bloom
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-2 overflow-y-auto max-h-[calc(100vh-180px)] no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            <div className="px-3 pb-2 text-xs font-black text-gray-400 tracking-wider uppercase">
              Main Menu
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname.startsWith(item.path);

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={handleNavClick}
                  className={`
                    w-full flex items-center justify-between px-4 py-3 rounded-xl font-extrabold text-base transition-all duration-200 group
                    ${isActive
                      ? 'bg-[#E63946] text-white shadow-md'
                      : 'text-gray-300 hover:bg-[#E63946] hover:text-white'
                    }
                  `}
                >
                  <div className="flex items-center gap-3.5">
                    <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} />
                    <span className="tracking-tight">{item.label}</span>
                  </div>

                  {item.badge !== null && item.badge > 0 && (
                    <span className={`
                      text-xs font-black px-2.5 py-0.5 rounded-full transition-colors
                      ${isActive
                        ? 'bg-white/20 text-white'
                        : item.badgeColor || 'bg-gray-800 text-gray-200 border border-gray-700 group-hover:bg-white/20 group-hover:text-white'
                      }
                    `}>
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer with Admin Profile & Logout */}
        <div className="p-4 border-t border-gray-800/80 bg-gray-950/40">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#E63946] to-[#FDB515] flex items-center justify-center font-bold text-white text-sm shadow">
                A
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-white">Super Admin</span>
                <span className="text-[11px] text-gray-400">admin@anbu.org</span>
              </div>
            </div>

            <button
              onClick={handleLogout}
              title="Logout"
              className="p-2 text-gray-400 hover:text-[#E63946] hover:bg-gray-800/60 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
