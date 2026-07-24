import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { handleImageError } from '../utils/imageFallback';

import {
  Plus,
  Search,
  LayoutGrid,
  List,
  Edit,
  Trash2,
  Eye,
  Calendar,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export const ProjectPage = () => {
  const navigate = useNavigate();
  const {
    projects,
    categories,
    deleteProject
  } = useApp();

  const [viewMode, setViewMode] = useState('cards'); // 'cards' | 'table'
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const filteredProjects = projects.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.beneficiaryName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
    const matchesType = typeFilter === 'All' || (p.donationType || 'One-Time') === typeFilter;
    return matchesSearch && matchesStatus && matchesCat && matchesType;
  });

  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage) || 1;
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Page Title & Add Button */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Charity Projects Management
          </h2>
          <p className="text-sm font-semibold text-slate-500">
            Create, track, and manage all active, completed, and paused fundraising causes.
          </p>
        </div>

        <button
          onClick={() => navigate('/projects/new')}
          className="px-4 py-2.5 bg-gradient-to-r from-[#E63946] to-[#d62839] hover:from-[#d62839] hover:to-[#c01f2f] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#E63946]/20 transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>Create New Project</span>
        </button>
      </div>

      {/* Filters Bar & View Mode Toggle */}
      <div className="brand-card p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search projects, beneficiaries, locations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-[#E63946] outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#E63946] outline-none text-slate-800"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
            <option value="Paused">Paused</option>
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:border-[#E63946] outline-none text-slate-800"
          >
            <option value="All">All Categories</option>
            {categories.map(c => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>

          {/* View Toggle */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
            <button
              onClick={() => setViewMode('cards')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'cards' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
              }`}
              title="Card Grid View"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'table' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500'
              }`}
              title="Table List View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Cards View */}
      {viewMode === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedProjects.length === 0 ? (
            <div className="col-span-full brand-card p-12 text-center text-slate-500">
              No projects found matching search filter.
            </div>
          ) : (
            paginatedProjects.map((proj) => (
              <div key={proj.id} className="brand-card overflow-hidden flex flex-col justify-between group">
                <div>
                  {/* Cover */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                    <img
                      src={proj.coverImage}
                      alt={proj.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => handleImageError(e, 'project')}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs">
                        {proj.category}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="text-[10px] font-mono font-bold text-[#FDB515] uppercase tracking-wider">
                        {proj.id}
                      </span>
                      <h3 className="text-base font-extrabold text-white leading-tight line-clamp-1">
                        {proj.name}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-semibold">Beneficiary:</span>
                      <span className="font-bold text-slate-900 line-clamp-1">{proj.beneficiaryName}</span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 font-semibold bg-slate-50 p-2 rounded-lg border border-slate-100">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#E63946]" />
                        <span>Start: <strong className="text-slate-800">{proj.startDate || 'N/A'}</strong></span>
                      </span>
                      <span>End: <strong className="text-slate-800">{proj.endDate || 'N/A'}</strong></span>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1 pt-1">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-emerald-600">₹{(proj.raisedAmount || 0).toLocaleString('en-IN')}</span>
                        <span className="text-slate-400">Goal: ₹{(proj.goalAmount || 0).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-[#E63946] to-[#FDB515] h-full rounded-full transition-all"
                          style={{ width: `${Math.min(100, proj.progressPercentage || 0)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-[#E63946]">
                    {proj.progressPercentage || 0}% Raised
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(`/projects/${proj.id}`)}
                      className="px-2.5 py-1 bg-[#0F4C81] text-white rounded-lg font-bold text-xs flex items-center gap-1 hover:bg-[#0c3d68]"
                      title="View Project Detail Page"
                    >
                      <Eye className="w-3.5 h-3.5" /> View
                    </button>

                    <button
                      onClick={() => navigate(`/projects/edit/${proj.id}`)}
                      className="p-1.5 text-slate-600 hover:text-slate-900 bg-slate-200/60 rounded-lg"
                      title="Edit Project Page"
                    >
                      <Edit className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => deleteProject(proj.id)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                      title="Delete Project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        /* Table View */
        <div className="brand-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-4 rounded-l-xl text-left">S.NO & PROJECT ID</th>
                  <th className="py-3.5 px-4 text-left">PROJECT & BENEFICIARY</th>
                  <th className="py-3.5 px-4 text-left">START & END DATE</th>
                  <th className="py-3.5 px-4 text-right">GOAL & RAISED</th>
                  <th className="py-3.5 px-4 text-center">PROGRESS</th>
                  <th className="py-3.5 px-4 text-center">STATUS</th>
                  <th className="py-3.5 px-4 text-right rounded-r-xl">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-medium">
                {paginatedProjects.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 text-left align-middle font-mono font-bold text-slate-500">{p.id}</td>
                    <td className="py-3.5 px-4 text-left align-middle">
                      <p className="font-bold text-slate-900">{p.name}</p>
                      <p className="text-[11px] text-slate-400">Beneficiary: {p.beneficiaryName}</p>
                    </td>
                    <td className="py-3.5 px-4 text-left align-middle text-xs font-semibold text-slate-700">
                      <p className="flex items-center gap-1 text-slate-900 font-bold">
                        <Calendar className="w-3.5 h-3.5 text-[#E63946]" />
                        <span>Start: {p.startDate || 'N/A'}</span>
                      </p>
                      <p className="text-[11px] text-slate-500 pl-4.5">End: {p.endDate || 'N/A'}</p>
                    </td>
                    <td className="py-3.5 px-4 text-right align-middle">
                      <p className="font-black text-emerald-600">₹{p.raisedAmount?.toLocaleString('en-IN')}</p>
                      <p className="text-[10px] text-slate-400">Goal: ₹{p.goalAmount?.toLocaleString('en-IN')}</p>
                    </td>
                    <td className="py-3.5 px-4 text-center align-middle font-bold text-amber-600">
                      {p.progressPercentage || 0}%
                    </td>
                    <td className="py-3.5 px-4 text-center align-middle">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 inline-block">
                        {p.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right align-middle">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => navigate(`/projects/${p.id}`)}
                          className="p-1.5 bg-[#0F4C81] text-white hover:bg-[#0c3d68] rounded-lg font-bold text-xs transition-colors"
                          title="view details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => navigate(`/projects/edit/${p.id}`)}
                          className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                          title="edit"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteProject(p.id)}
                          className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination Footer */}
      <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span>Showing {paginatedProjects.length} of {filteredProjects.length} projects</span>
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
  );
};
