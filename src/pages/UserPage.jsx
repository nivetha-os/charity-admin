import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { handleImageError } from '../utils/imageFallback';
import { triggerSvgDownload, generateUserCardSvg } from '../utils/svgGenerator';

import {
  Search,
  Eye,
  Edit,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Download,
  FileCode,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const UserPage = () => {
  const navigate = useNavigate();
  const {
    users,
    categories,
    toggleUserStatus,
    showToast
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // CSV Export Utility
  const handleExportCSV = () => {
    const headers = ["User ID,Full Name,Email,Mobile,Address,Total Donated,Donation Count,Category,Status\n"];
    const rows = filteredUsers.map(u => 
      `"${u.id}","${u.fullName}","${u.email}","${u.mobileNumber}","${u.address}",${u.totalAmountDonated || 0},${u.totalDonationsCount || 0},"${u.preferredCategory}","${u.status}"`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Anbu_Suzh_Ulagu_Users_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          u.mobileNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || u.status === statusFilter;
    const matchesCat = categoryFilter === 'All' || u.preferredCategory === categoryFilter;
    return matchesSearch && matchesStatus && matchesCat;
  });

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage) || 1;
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            User & Donor Directory
          </h2>
          <p className="text-sm font-semibold text-slate-500">
            Registered app members, active financial donors, and request applicants.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/users/new')}
            className="px-4 py-2.5 bg-gradient-to-r from-[#E63946] to-[#d62839] hover:from-[#d62839] hover:to-[#c01f2f] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#E63946]/20 transition-all flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            <span>Register New User</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-[#FDB515]" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="brand-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search full name, email, mobile..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-[#E63946] outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#E63946] outline-none text-slate-800"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#E63946] outline-none text-slate-800"
          >
            <option value="All">All Preferred Causes</option>
            {categories.map(c => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="brand-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4 rounded-l-xl text-left">S.NO & USER PROFILE</th>
                <th className="py-3.5 px-4 text-left">CONTACT INFO</th>
                <th className="py-3.5 px-4 text-right">TOTAL DONATED</th>
                <th className="py-3.5 px-4 text-center">PREFERRED CAUSE</th>
                <th className="py-3.5 px-4 text-center">REG. DATE</th>
                <th className="py-3.5 px-4 text-center">STATUS</th>
                <th className="py-3.5 px-4 text-right rounded-r-xl">ACTION</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm font-medium">
              {paginatedUsers.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500">
                    No registered users matching search.
                  </td>
                </tr>
              ) : (
                paginatedUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 text-left align-middle">
                      <div className="flex items-center gap-3">
                        <img
                          src={u.profilePhoto}
                          alt={u.fullName}
                          className="w-10 h-10 rounded-xl object-cover border border-slate-200 shadow-xs bg-slate-100"
                          onError={(e) => handleImageError(e, 'avatar')}
                        />
                        <div>
                          <p className="font-bold text-slate-900">{u.fullName}</p>
                          <p className="font-mono text-[10px] text-slate-400">{u.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-left align-middle">
                      <div className="font-semibold text-slate-800">{u.email}</div>
                      <div className="text-[10px] text-slate-500 font-mono">{u.mobileNumber}</div>
                    </td>
                    <td className="py-3.5 px-4 text-right align-middle">
                      <div className="font-black text-emerald-600">
                        ₹{(u.totalAmountDonated || 0).toLocaleString('en-IN')}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {u.totalDonationsCount || 0} Donations
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-center align-middle font-semibold text-slate-700">
                      <span className="bg-slate-100 px-2.5 py-0.5 rounded-md text-slate-800 inline-block">
                        {u.preferredCategory || 'General'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center align-middle text-slate-500 font-medium">
                      {u.registrationDate}
                    </td>
                    <td className="py-3.5 px-4 text-center align-middle">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-block ${
                        u.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right align-middle">
                      <div className="flex items-center justify-end gap-1.5 whitespace-nowrap">
                        <button
                          onClick={() => {
                            const svgStr = generateUserCardSvg(u);
                            triggerSvgDownload(`user-badge-${u.id}.svg`, svgStr);
                            showToast(`Downloaded SVG Badge Card for ${u.fullName}!`, 'success');
                          }}
                          className="px-2 py-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-[#B38E36] font-bold rounded-xl flex items-center gap-1 text-xs transition-all shadow-2xs"
                          title="Download User SVG Profile Badge Card"
                        >
                          <FileCode className="w-4 h-4 text-[#B38E36]" />
                          <span>SVG</span>
                        </button>

                        <button
                          onClick={() => navigate(`/users/${u.id}`)}
                          className="p-1.5 text-slate-600 hover:text-[#0F4C81] bg-slate-50 hover:bg-blue-50 border border-slate-200 rounded-xl transition-all shadow-2xs"
                          title="view details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => navigate(`/users/edit/${u.id}`)}
                          className="p-1.5 text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl transition-all shadow-2xs"
                          title="edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => toggleUserStatus(u.id)}
                          className={`p-1.5 rounded-xl border transition-all shadow-2xs ${
                            u.status === 'Active'
                              ? 'text-slate-400 bg-slate-50 border-slate-200 hover:text-red-600 hover:bg-red-50 hover:border-red-200'
                              : 'text-emerald-600 bg-emerald-50 border-emerald-200 hover:bg-emerald-100'
                          }`}
                          title={u.status === 'Active' ? 'delete' : 'approve'}
                        >
                          {u.status === 'Active' ? <ShieldAlert className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {paginatedUsers.length} of {filteredUsers.length} users</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setCurrentPage(p => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-bold text-slate-700">Page {currentPage} of {totalPages}</span>
            <button
              onClick={() => {
                setCurrentPage(p => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
