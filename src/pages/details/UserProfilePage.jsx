import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { handleImageError } from '../../utils/imageFallback';
import { triggerSvgDownload, generateTransactionSvg } from '../../utils/svgGenerator';
import { formatDateDMY } from '../../utils/dateFormatter';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Heart,
  FileText,
  FileCode,
  Edit,
  Download
} from 'lucide-react';

export const UserProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users, showToast } = useApp();

  const user = users.find(u => u.id === id);

  if (!user) {
    return (
      <div className="w-full p-12 text-center brand-card space-y-4">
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

  // Get user's donations list & requested donations list
  const donationHistory = user.donationHistory || [];
  const requestHistory = user.requestHistory || [];

  return (
    <div className="w-full space-y-6 pb-12">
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
            <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">
              {user.fullName}
            </h2>
          </div>
        </div>

        <button
          onClick={() => navigate(`/users/edit/${user.id}`)}
          className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm flex items-center gap-2 shadow-md"
        >
          <Edit className="w-4 h-4 text-[#FDB515]" />
          <span>Edit Profile</span>
        </button>
      </div>

      {/* Main Profile Header Card */}
      <div className="brand-card overflow-hidden w-full">
        {/* Cover & Profile Banner */}
        <div className="bg-gradient-to-r from-[#111827] via-[#0F4C81] to-[#111827] p-6 text-white flex flex-col sm:flex-row items-center sm:items-start gap-5">
          <img
            src={user.profilePhoto}
            alt={user.fullName}
            className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-lg bg-slate-800 shrink-0"
            onError={(e) => handleImageError(e, 'avatar')}
          />

          <div className="text-center sm:text-left space-y-1.5 flex-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h2 className="text-2xl font-extrabold text-white">{user.fullName}</h2>
              <span className="px-2.5 py-0.5 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-white">
                {user.donationModel || 'One time Help'}
              </span>
            </div>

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
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-300" /> Registered: {formatDateDMY(user.registrationDate)}
              </span>
            </div>
          </div>
        </div>

        {/* Stats Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 bg-slate-50 border-b border-slate-200 text-center">
          <div className="p-4">
            <span className="text-xs text-slate-400 font-bold uppercase">Total Amount Donated</span>
            <p className="text-2xl font-black text-emerald-600 mt-0.5">₹{(user.totalAmountDonated || 0).toLocaleString('en-IN')}</p>
          </div>
          <div className="p-4">
            <span className="text-xs text-slate-400 font-bold uppercase">No of Donations</span>
            <p className="text-2xl font-black text-slate-900 mt-0.5">{user.totalDonationsCount || donationHistory.length || 0}</p>
          </div>
          <div className="p-4">
            <span className="text-xs text-slate-400 font-bold uppercase">Preferred Donation Model</span>
            <p className="text-xl font-black text-[#0F4C81] mt-0.5">{user.donationModel || 'One time Help'}</p>
          </div>
        </div>
      </div>

      {/* SECTION 1: No of Donations - 10 */}
      <div className="brand-card p-6 space-y-4 w-full">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#E63946]" />
            <span>No of Donations - {user.totalDonationsCount || donationHistory.length || 0}</span>
          </h3>
        </div>

        {donationHistory.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 text-slate-500 font-semibold text-xs">
            No donation records logged for this user.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider">
                  <th className="py-3 px-4 rounded-l-xl text-left w-16">S.NO</th>
                  <th className="py-3 px-4 text-left">PROJECT</th>
                  <th className="py-3 px-4 text-right">AMOUNT (₹)</th>
                  <th className="py-3 px-4 text-right rounded-r-xl">RECEIPT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-medium">
                {donationHistory.map((d, idx) => (
                  <tr key={d.id || idx} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-500 text-left">{idx + 1}</td>
                    <td className="py-3.5 px-4 font-extrabold text-slate-900">{d.project}</td>
                    <td className="py-3.5 px-4 text-right font-black text-emerald-600 text-base">
                      ₹{(Number(d.amount) || 0).toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
                          {d.receipt || d.id || 'REC-2026-7891'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const svgStr = generateTransactionSvg({
                              id: d.id || 'TXN-8801',
                              donorName: user.fullName,
                              targetTitle: d.project,
                              amount: d.amount,
                              method: 'UPI',
                              date: d.date || '2026-07-22',
                              time: '12:00',
                              status: 'Success'
                            });
                            triggerSvgDownload(`receipt-${d.receipt || d.id}.svg`, svgStr);
                            showToast(`Downloaded Receipt ${d.receipt || d.id}!`, 'success');
                          }}
                          className="p-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-[#B38E36] font-bold rounded-lg transition-all text-xs"
                          title="Download Receipt Voucher"
                        >
                          <FileCode className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* SECTION 2: Requested Donations */}
      <div className="brand-card p-6 space-y-4 w-full">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-base font-black text-slate-900 tracking-tight flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#0F4C81]" />
            <span>Requested Donations</span>
          </h3>
        </div>

        {requestHistory.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 text-slate-500 font-semibold text-xs">
            No assistance requests submitted by this user.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white text-xs font-bold uppercase tracking-wider">
                  <th className="py-3 px-4 rounded-l-xl text-left">S.NO</th>
                  <th className="py-3 px-4 text-left">TITLE</th>
                  <th className="py-3 px-4 text-right">GOAL (₹)</th>
                  <th className="py-3 px-4 text-right rounded-r-xl">REACHED</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-medium">
                {requestHistory.map((r, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition-colors">
                    {/* S.No / Auto Code */}
                    <td className="py-3.5 px-4 font-mono font-bold text-[#E63946] text-left">
                      {r.code || `ASU - ${String(idx + 67).padStart(4, '0')}`}
                    </td>

                    {/* Title */}
                    <td className="py-3.5 px-4 font-extrabold text-slate-900">
                      {r.title || user.fullName}
                    </td>

                    {/* Goal */}
                    <td className="py-3.5 px-4 text-right font-black text-slate-900">
                      ₹{(Number(r.goal) || 0).toLocaleString('en-IN')}
                    </td>

                    {/* Reached & Status */}
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <span className="font-black text-emerald-600 text-sm">
                          ₹{(Number(r.reached) || 0).toLocaleString('en-IN')}
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          {r.status || 'Completed'}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
