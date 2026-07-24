import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { handleImageError } from '../../utils/imageFallback';
import { triggerSvgDownload, generateUserCardSvg } from '../../utils/svgGenerator';
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Heart,
  FileCode,
  ShieldAlert,
  ShieldCheck,
  Edit
} from 'lucide-react';

export const UserProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users, toggleUserStatus, showToast } = useApp();
  const [activeTab, setActiveTab] = useState('profile');

  const user = users.find(u => u.id === id);

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto p-12 text-center brand-card space-y-4">
        <h3 className="text-xl font-bold text-slate-900">User Not Found</h3>
        <p className="text-sm text-slate-500">No user matching ID "{id}".</p>
        <Link
          to="/users"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#E63946] text-white rounded-xl font-bold text-sm"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Users Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/users"
            className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl transition-all shadow-xs"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-[#E63946]">{user.id}</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                user.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
              }`}>
                {user.status}
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              {user.fullName}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              const svgStr = generateUserCardSvg(user);
              triggerSvgDownload(`user-badge-${user.id}.svg`, svgStr);
              showToast(`Downloaded SVG Profile Badge Card for ${user.fullName}!`, 'success');
            }}
            className="px-4 py-2 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-[#B38E36] rounded-xl font-bold text-sm flex items-center gap-1.5 transition-all"
          >
            <FileCode className="w-4 h-4" />
            <span>Download SVG Badge</span>
          </button>

          <button
            onClick={() => navigate(`/users/edit/${user.id}`)}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm flex items-center gap-2 shadow-md"
          >
            <Edit className="w-4 h-4 text-[#FDB515]" />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      {/* Main Profile Card */}
      <div className="brand-card overflow-hidden">
        {/* Cover & Profile Banner */}
        <div className="bg-gradient-to-r from-[#111827] via-[#0F4C81] to-[#111827] p-6 text-white flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <img
            src={user.profilePhoto}
            alt={user.fullName}
            className="w-24 h-24 rounded-2xl object-cover border-2 border-white shadow-lg bg-slate-800"
            onError={(e) => handleImageError(e, 'avatar')}
          />

          <div className="text-center sm:text-left space-y-1.5 flex-1">
            <h2 className="text-2xl font-extrabold text-white">{user.fullName}</h2>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-300">
              <span className="flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-[#FDB515]" /> {user.email}
              </span>
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-[#FDB515]" /> {user.mobileNumber}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" /> {user.address}
              </span>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 bg-slate-50 border-b border-slate-200">
          <div className="p-4 text-center">
            <span className="text-xs text-slate-400 font-bold uppercase">Total Donated</span>
            <p className="text-xl font-black text-emerald-600 mt-1">₹{(user.totalAmountDonated || 0).toLocaleString('en-IN')}</p>
          </div>
          <div className="p-4 text-center">
            <span className="text-xs text-slate-400 font-bold uppercase">Donations Count</span>
            <p className="text-xl font-black text-slate-900 mt-1">{user.totalDonationsCount || 0} Transactions</p>
          </div>
          <div className="p-4 text-center">
            <span className="text-xs text-slate-400 font-bold uppercase">Preferred Cause</span>
            <p className="text-xl font-black text-[#0F4C81] mt-1">{user.preferredCategory || 'General Support'}</p>
          </div>
        </div>

        {/* Profile Details Content */}
        <div className="p-6 space-y-6">
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
              Account Metadata & Registration Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-xs text-slate-400 font-bold">User Unique Identifier</span>
                <p className="font-mono font-bold text-slate-900 mt-0.5">{user.id}</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-xs text-slate-400 font-bold">Registration Date</span>
                <p className="font-bold text-slate-900 mt-0.5">{user.registrationDate}</p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-xs text-slate-400 font-bold">Account Access Status</span>
                <p className="font-bold text-slate-900 mt-0.5 flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${user.status === 'Active' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                  {user.status}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-xs text-slate-400 font-bold">Mobile App Notification Subscription</span>
                <p className="font-bold text-emerald-600 mt-0.5">Enabled (Push Alerts Active)</p>
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex items-center justify-between pt-6 border-t border-slate-100">
            <span className="text-xs font-semibold text-slate-400">
              Manage account permissions or suspend user access.
            </span>

            <button
              onClick={() => toggleUserStatus(user.id)}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                user.status === 'Active'
                  ? 'bg-red-50 text-red-700 hover:bg-red-100 border border-red-200'
                  : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              {user.status === 'Active' ? (
                <>
                  <ShieldAlert className="w-4 h-4" /> Suspend User Account
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" /> Re-Activate User Account
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
