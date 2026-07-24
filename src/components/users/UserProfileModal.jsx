import React, { useState } from 'react';
import { handleImageError } from '../../utils/imageFallback';
import {
  X,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Heart,
  FileText,
  Award,
  ShieldAlert,
  ShieldCheck,
  IndianRupee
} from 'lucide-react';

export const UserProfileModal = ({ user, onClose, onToggleStatus }) => {
  const [activeTab, setActiveTab] = useState('profile');

  if (!user) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-slate-100 animate-in fade-in">
        
        {/* Header with Cover */}
        <div className="bg-gradient-to-r from-[#111827] via-[#0F4C81] to-[#111827] p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <img
              src={user.profilePhoto}
              alt={user.fullName}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-lg bg-slate-800"
              onError={(e) => handleImageError(e, 'avatar')}
            />

            <div className="text-center sm:text-left space-y-1">
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="font-mono text-xs font-bold text-[#FDB515]">{user.id}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  user.status === 'Active' ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
                }`}>
                  {user.status}
                </span>
              </div>
              <h2 className="text-xl font-extrabold text-white">{user.fullName}</h2>
              <p className="text-xs text-slate-300 flex items-center gap-2 justify-center sm:justify-start">
                <Mail className="w-3.5 h-3.5 text-[#FDB515]" /> {user.email}
                <span>•</span>
                <Phone className="w-3.5 h-3.5 text-[#FDB515]" /> {user.mobileNumber}
              </p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-slate-50 border-b border-slate-200 px-6 flex items-center gap-2 text-xs">
          <button
            onClick={() => setActiveTab('profile')}
            className={`py-3 px-4 font-bold border-b-2 ${activeTab === 'profile' ? 'border-[#E63946] text-[#E63946]' : 'border-transparent text-slate-500'}`}
          >
            Personal Details
          </button>
          <button
            onClick={() => setActiveTab('donations')}
            className={`py-3 px-4 font-bold border-b-2 ${activeTab === 'donations' ? 'border-[#E63946] text-[#E63946]' : 'border-transparent text-slate-500'}`}
          >
            Donation History ({user.totalDonationsCount || 0})
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`py-3 px-4 font-bold border-b-2 ${activeTab === 'requests' ? 'border-[#E63946] text-[#E63946]' : 'border-transparent text-slate-500'}`}
          >
            Submitted Requests ({user.submittedRequestsCount || 0})
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 text-xs text-slate-700 space-y-6">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              {/* Stat Pill Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-red-50 rounded-2xl border border-red-100 text-center">
                  <p className="text-[10px] font-bold text-[#E63946] uppercase">Total Donated</p>
                  <p className="text-base font-black text-slate-900 mt-0.5">₹{(user.totalAmountDonated || 0).toLocaleString('en-IN')}</p>
                </div>
                <div className="p-3 bg-amber-50 rounded-2xl border border-amber-100 text-center">
                  <p className="text-[10px] font-bold text-[#FDB515] uppercase">Donation Count</p>
                  <p className="text-base font-black text-slate-900 mt-0.5">{user.totalDonationsCount || 0} Times</p>
                </div>
                <div className="p-3 bg-blue-50 rounded-2xl border border-blue-100 text-center">
                  <p className="text-[10px] font-bold text-[#0F4C81] uppercase">Preferred Cause</p>
                  <p className="text-xs font-extrabold text-slate-900 mt-1 line-clamp-1">{user.preferredCategory || 'General'}</p>
                </div>
                <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-100 text-center">
                  <p className="text-[10px] font-bold text-emerald-600 uppercase">Campaign Drive</p>
                  <p className="text-base font-black text-slate-900 mt-0.5">{user.participatedCampaignsCount || 0} Drives</p>
                </div>
              </div>

              {/* Detailed Contact List */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                <h4 className="font-bold text-slate-900 text-sm">Account Overview</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-700">
                  <div>
                    <span className="text-slate-400 block font-semibold">Residential Address:</span>
                    <span className="font-bold text-slate-900">{user.address}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Registered Date:</span>
                    <span className="font-bold text-slate-900">{user.registrationDate}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Last Donation Date:</span>
                    <span className="font-bold text-slate-900">{user.lastDonationDate || 'N/A'}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Mobile App Status:</span>
                    <span className="font-bold text-emerald-600">{user.status}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'donations' && (
            <div className="space-y-3">
              {(user.donationHistory || []).length === 0 ? (
                <div className="p-8 text-center text-slate-500 bg-slate-50 rounded-2xl">
                  No individual donation records associated with this user.
                </div>
              ) : (
                user.donationHistory.map((d, i) => (
                  <div key={i} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-slate-900">{d.project}</p>
                      <p className="text-[11px] text-slate-400">{d.date} • Method: {d.method}</p>
                    </div>
                    <span className="font-black text-emerald-600 text-sm">
                      +₹{d.amount.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'requests' && (
            <div className="space-y-3">
              {(user.requestHistory || []).length === 0 ? (
                <div className="p-8 text-center text-slate-500 bg-slate-50 rounded-2xl">
                  This user has not submitted any financial aid requests.
                </div>
              ) : (
                user.requestHistory.map((r, i) => (
                  <div key={i} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-slate-900">{r.title}</p>
                      <p className="text-[11px] text-slate-400">Submitted: {r.date}</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                      r.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {r.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={() => onToggleStatus(user.id)}
            className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 ${
              user.status === 'Active'
                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
            }`}
          >
            {user.status === 'Active' ? <ShieldAlert className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
            <span>{user.status === 'Active' ? 'Suspend User Access' : 'Activate User Access'}</span>
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
