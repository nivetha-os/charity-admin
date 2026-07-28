import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { handleImageError } from '../utils/imageFallback';
import { formatDateDMY } from '../utils/dateFormatter';

import {
  Search,
  Eye,
  Edit,
  Plus,
  Download,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const UserPage = () => {
  const navigate = useNavigate();
  const {
    users,
    showToast
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [donationModelFilter, setDonationModelFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // CSV Export Utility
  const handleExportCSV = () => {
    const headers = ["S.No,Full Name,Mobile Number,Location,Total Donation,Donation Model,Joining Date,Status\n"];
    const rows = filteredUsers.map((u, idx) => 
      `${idx + 1},"${u.fullName}","${u.mobileNumber}","${u.address}",${u.totalAmountDonated || 0},"${u.donationModel || 'One time Help'}","${u.registrationDate}","${u.status}"`
    ).join("\n");

    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Users_Directory_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const filteredUsers = users.filter(u => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = (u.fullName || '').toLowerCase().includes(term) ||
                          (u.email || '').toLowerCase().includes(term) ||
                          (u.mobileNumber || '').toLowerCase().includes(term) ||
                          (u.address || '').toLowerCase().includes(term);
    
    const matchesModel = donationModelFilter === 'All' || (u.donationModel || 'One time Help') === donationModelFilter;
    return matchesSearch && matchesModel;
  });

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage) || 1;
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 pb-12 w-full">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Users Directory
          </h2>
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

      {/* Filter Tabs & Search */}
      <div className="brand-card p-4 flex flex-col md:flex-row items-center justify-between gap-4 w-full">
        {/* Donation Model Sub-Tabs (One time Help, Monthly, Yearly) */}
        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 w-full md:w-auto overflow-x-auto">
          {['All', 'One time Help', 'Monthly', 'Yearly'].map((model) => (
            <button
              key={model}
              onClick={() => {
                setDonationModelFilter(model);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all whitespace-nowrap ${
                donationModelFilter === model
                  ? 'bg-[#E63946] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              {model === 'All' ? 'All Users' : model}
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:w-80">
          <Search className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search name, mobile, location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-[#E63946] outline-none"
          />
        </div>
      </div>

      {/* Data Table */}
      <div className="brand-card p-0 overflow-hidden w-full max-w-full">
        <div className="overflow-x-auto w-full max-w-full pb-2">
          <table className="w-full min-w-[1250px] text-left border-collapse">
            <thead>
              <tr className="bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4 rounded-l-xl text-center w-16 whitespace-nowrap">S.NO</th>
                <th className="py-3.5 px-4 text-center w-24 whitespace-nowrap">PROFILE IMAGE</th>
                <th className="py-3.5 px-4 text-left whitespace-nowrap">NAME</th>
                <th className="py-3.5 px-4 text-left whitespace-nowrap">MOBILE NUMBER</th>
                <th className="py-3.5 px-4 text-left whitespace-nowrap">LOCATION</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">TOTAL DONATION</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">JOINING DATE</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">STATUS</th>
                <th className="py-3.5 px-4 text-right rounded-r-xl whitespace-nowrap">ACTION</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm font-medium">
              {paginatedUsers.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-slate-500 font-semibold whitespace-nowrap">
                    No registered users matching current filter criteria.
                  </td>
                </tr>
              ) : (
                paginatedUsers.map((u, index) => {
                  const slNo = (currentPage - 1) * itemsPerPage + index + 1;

                  return (
                    <tr key={u.id} className="hover:bg-slate-50/70 transition-colors">
                      {/* 1. S.No */}
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-500 text-center whitespace-nowrap">{slNo}</td>

                      {/* 2. Profile Image */}
                      <td className="py-3.5 px-4 text-center align-middle whitespace-nowrap">
                        <img
                          src={u.profilePhoto}
                          alt={u.fullName}
                          className="w-11 h-11 rounded-xl object-cover border border-slate-200 shadow-xs bg-slate-100 mx-auto"
                          onError={(e) => handleImageError(e, 'avatar')}
                        />
                      </td>

                      {/* 3. Name */}
                      <td className="py-3.5 px-4 text-left align-middle whitespace-nowrap">
                        <p className="font-extrabold text-slate-900">{u.fullName}</p>
                      </td>

                      {/* 4. Mobile Number */}
                      <td className="py-3.5 px-4 text-left align-middle font-mono font-bold text-slate-700 whitespace-nowrap">
                        {u.mobileNumber}
                      </td>

                      {/* 5. Location */}
                      <td className="py-3.5 px-4 text-left align-middle text-xs font-semibold text-slate-700 whitespace-nowrap">
                        {u.address || 'Chennai'}
                      </td>

                      {/* 6. Total donation */}
                      <td className="py-3.5 px-4 text-right align-middle font-black text-emerald-600 text-base whitespace-nowrap">
                        ₹{(u.totalAmountDonated || 0).toLocaleString('en-IN')}
                      </td>

                      {/* 7. Joining Date */}
                      <td className="py-3.5 px-4 text-center align-middle text-slate-600 font-semibold text-xs whitespace-nowrap">
                        {formatDateDMY(u.registrationDate)}
                      </td>

                      {/* 8. Status */}
                      <td className="py-3.5 px-4 text-center align-middle whitespace-nowrap">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-block ${
                          u.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {u.status}
                        </span>
                      </td>

                      {/* 9. Action (Edit, View) */}
                      <td className="py-3.5 px-4 text-right align-middle whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => navigate(`/users/edit/${u.id}`)}
                            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                            title="Edit User"
                          >
                            <Edit className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => navigate(`/users/${u.id}`)}
                            className="p-1.5 bg-[#0F4C81] hover:bg-[#0c3d68] text-white rounded-lg transition-colors"
                            title="View User Profile"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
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
