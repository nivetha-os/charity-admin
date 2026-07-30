import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  Menu,
  ChevronDown,
  LogOut
} from 'lucide-react';

export const Header = ({ onOpenSidebar }) => {
  const { requests, logout, adminUser } = useApp();
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const pendingRequests = requests.filter(r => r.status === "Pending");

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return 'AU';
    const parts = name.trim().split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return name.slice(0, 2).toUpperCase();
  };

  const currentAdmin = adminUser || {
    name: 'Anbu Administrator',

  };

  return (
    <header className="fixed top-0 left-0 lg:left-72 right-0 z-30 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-xs">
      {/* Left: Mobile Toggle & Brand Indicator */}
      <div className="flex items-center gap-4">
        <button
          onClick={onOpenSidebar}
          className="lg:hidden p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Right: Notifications & Admin Profile */}
      <div className="flex items-center gap-4 z-50">
        {/* Admin Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowUserMenu(!showUserMenu);
              setShowNotifications(false);
            }}
            className="flex items-center gap-3 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <div className="w-9 h-9 rounded-xl bg-[#0F4C81] text-white flex items-center justify-center font-black text-xs shadow-xs">
              {getInitials(currentAdmin.name)}
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-extrabold text-slate-900 leading-tight">{currentAdmin.name}</span>
              <span className="text-[11px] font-semibold text-[#E63946]">{currentAdmin.role || 'Admin'}</span>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-500 hidden sm:block" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-200 py-2 z-50">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-900">{currentAdmin.name}</p>
                <p className="text-[11px] text-slate-500 font-medium truncate">{currentAdmin.email}</p>
                <span className="inline-block mt-1 px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md text-[10px] font-bold">
                  Role: {currentAdmin.role || 'Admin'}
                </span>
              </div>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2.5 text-xs text-[#E63946] hover:bg-red-50 flex items-center gap-2 font-bold transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

