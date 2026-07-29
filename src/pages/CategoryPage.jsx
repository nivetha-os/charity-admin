import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { handleImageError } from '../utils/imageFallback';

import {
  Plus,
  Search,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Image as ImageIcon
} from 'lucide-react';

export const CategoryPage = () => {
  const navigate = useNavigate();
  const { categories, projects = [], deleteCategory } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Delete Error Popup State
  const [deleteErrorPopup, setDeleteErrorPopup] = useState(null);

  // Confirm Delete Modal State
  const [confirmDeleteModal, setConfirmDeleteModal] = useState(null);

  // Filtering
  const filteredCategories = categories.filter(cat => {
    const matchesSearch = (cat.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (cat.description || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || cat.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredCategories.length / itemsPerPage) || 1;
  const paginatedCategories = filteredCategories.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Helper to calculate total linked projects for a category
  const getLinkedProjectsCount = (cat) => {
    const matchedInState = (projects || []).filter(p => p.category === cat.name).length;
    return Math.max(matchedInState, cat.itemCount || 0);
  };

  // Handle Delete Click
  const handleDeleteClick = (cat) => {
    const linkedCount = getLinkedProjectsCount(cat);
    if (linkedCount > 0) {
      // Show popup error message as requested
      setDeleteErrorPopup({
        categoryName: cat.name,
        linkedCount
      });
    } else {
      // Ask confirmation if no linked projects
      setConfirmDeleteModal(cat);
    }
  };

  const handleConfirmDelete = () => {
    if (confirmDeleteModal) {
      deleteCategory(confirmDeleteModal.id);
      setConfirmDeleteModal(null);
    }
  };

  return (
    <div className="space-y-6 pb-12 w-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Category Management
          </h2>
        </div>

        <button
          onClick={() => navigate('/categories/new')}
          className="px-4 py-2.5 bg-gradient-to-r from-[#E63946] to-[#d62839] hover:from-[#d62839] hover:to-[#c01f2f] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#E63946]/20 transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>Add New Category</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="brand-card p-4 flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
        <div className="relative w-full sm:w-80">
          <Search className="w-5 h-5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:bg-white focus:border-[#E63946] outline-none"
          />
        </div>
      </div>

      {/* Categories Data Table */}
      <div className="brand-card p-0 overflow-hidden w-full max-w-full">
        <div className="overflow-x-auto w-full max-w-full pb-2">
          <table className="w-full min-w-[950px] text-left border-collapse">
            <thead>
              <tr className="bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4 rounded-l-xl text-center font-bold w-32 whitespace-nowrap">S.NO</th>
                <th className="py-3.5 px-4 text-center font-bold w-20 whitespace-nowrap">
                  <span className="inline-flex items-center gap-1.5">
                    <span>ICON</span>
                  </span>
                </th>
                <th className="py-3.5 px-4 text-left font-bold whitespace-nowrap">CATEGORY NAME</th>
                <th className="py-3.5 px-4 text-center font-bold whitespace-nowrap">LINKED PROJECTS</th>
                <th className="py-3.5 px-4 text-center font-bold whitespace-nowrap">DISPLAY CATEGORY</th>
                <th className="py-3.5 px-4 text-center font-bold whitespace-nowrap">STATUS</th>
                <th className="py-3.5 px-4 text-right rounded-r-xl font-bold whitespace-nowrap">ACTION</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm font-medium">
              {paginatedCategories.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500 font-semibold">
                    No categories found matching filters.
                  </td>
                </tr>
              ) : (
                paginatedCategories.map((cat, index) => {
                  const slNo = (currentPage - 1) * itemsPerPage + index + 1;
                  const autoGeneratedCode = cat.id && cat.id.startsWith('ASU')
                    ? cat.id
                    : `ASU - ${String(slNo).padStart(4, '0')}`;
                  const linkedProjectsCount = getLinkedProjectsCount(cat);

                  return (
                    <tr key={cat.id} className="hover:bg-slate-50/70 transition-colors">
                      {/* Separate Column 1: S.No (ASU - 0001) */}
                      <td className="py-3.5 px-4 text-center align-middle">
                        <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200 inline-block">
                          {autoGeneratedCode}
                        </span>
                      </td>

                      {/* Separate Column 2: Icon */}
                      <td className="py-3.5 px-4 text-center align-middle">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-11 h-11 rounded-xl object-cover border border-slate-200 shadow-xs bg-slate-100 mx-auto"
                          onError={(e) => handleImageError(e, 'category')}
                        />
                      </td>

                      {/* Category Name */}
                      <td className="py-3.5 px-4 text-left align-middle font-bold text-slate-900">
                        {cat.name}
                      </td>

                      {/* Linked Projects */}
                      <td className="py-3.5 px-4 text-center align-middle font-semibold text-slate-700">
                        <span className={`px-3 py-1 rounded-lg text-xs font-bold inline-block ${
                          linkedProjectsCount > 0
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-slate-100 text-slate-500'
                        }`}>
                          {linkedProjectsCount} Projects
                        </span>
                      </td>

                      {/* Display Category */}
                      <td className="py-3.5 px-4 text-center align-middle font-extrabold text-slate-800">
                        <span className="px-3 py-1 bg-slate-100 border border-slate-200 rounded-lg text-xs">
                          {cat.displayCategory !== undefined ? cat.displayCategory : slNo}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4 text-center align-middle">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                          cat.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-700'
                        }`}>
                          {cat.status === 'Active' ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                          {cat.status}
                        </span>
                      </td>

                      {/* Action */}
                      <td className="py-3.5 px-4 text-right align-middle">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => navigate(`/categories/edit/${cat.id}`)}
                            className="p-1.5 text-slate-600 hover:text-[#0F4C81] hover:bg-slate-100 rounded-lg transition-colors"
                            title="Edit Category"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(cat)}
                            className="p-1.5 text-slate-400 hover:text-[#E63946] hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete Category"
                          >
                            <Trash2 className="w-4 h-4" />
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

        {/* Table Pagination */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {paginatedCategories.length} of {filteredCategories.length} categories</span>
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

      {/* Delete Error Popup Modal (When linked projects exist) */}
      {deleteErrorPopup && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 space-y-5 text-center">
            <div className="w-14 h-14 bg-red-100 text-[#E63946] rounded-2xl flex items-center justify-center mx-auto shadow-inner">
              <AlertTriangle className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-black text-slate-900 tracking-tight">
                Cannot Delete Category
              </h3>
              <p className="text-sm font-bold text-slate-700 bg-red-50 p-3.5 rounded-xl border border-red-200/80">
                Please remove all projects before deleting. Only then will I be able to allow deletion.
              </p>
              <p className="text-xs font-semibold text-slate-500 pt-1">
                Category <span className="font-extrabold text-slate-900">"{deleteErrorPopup.categoryName}"</span> currently has {deleteErrorPopup.linkedCount} linked projects.
              </p>
            </div>

            <button
              onClick={() => setDeleteErrorPopup(null)}
              className="w-full py-3 bg-[#E63946] hover:bg-[#d62839] text-white font-bold rounded-xl text-sm shadow-md shadow-[#E63946]/20 transition-all"
            >
              OK, Understood
            </button>
          </div>
        </div>
      )}

      {/* Confirm Delete Modal (When 0 linked projects) */}
      {confirmDeleteModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 space-y-5 text-center">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-black text-slate-900">
                Confirm Category Deletion
              </h3>
              <p className="text-xs font-semibold text-slate-600">
                Are you sure you want to permanently delete category <strong className="text-slate-900">"{confirmDeleteModal.categoryName || confirmDeleteModal.name}"</strong>?
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setConfirmDeleteModal(null)}
                className="w-1/2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="w-1/2 py-2.5 bg-[#E63946] hover:bg-[#d62839] text-white font-bold rounded-xl text-xs shadow-md shadow-[#E63946]/20 transition-colors"
              >
                Delete Category
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
