import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, Save, User } from 'lucide-react';

export const UserFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users, categories, editUser, showToast } = useApp();

  const isEditMode = Boolean(id);
  const existingUser = isEditMode ? users.find(u => u.id === id) : null;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    address: '',
    preferredCategory: categories[0]?.name || 'Health Care'
  });

  useEffect(() => {
    if (isEditMode && existingUser) {
      setFormData({
        fullName: existingUser.fullName || '',
        email: existingUser.email || '',
        mobileNumber: existingUser.mobileNumber || '',
        address: existingUser.address || '',
        preferredCategory: existingUser.preferredCategory || categories[0]?.name || 'Health Care'
      });
    }
  }, [id, existingUser, isEditMode, categories]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) return;

    if (isEditMode && existingUser) {
      editUser({ ...existingUser, ...formData });
    } else {
      showToast(`User "${formData.fullName}" registered successfully!`, "success");
    }
    navigate('/users');
  };

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/users"
            className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl transition-all shadow-xs"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <User className="w-6 h-6 text-[#E63946]" />
              <span>{isEditMode ? 'Edit User & Donor Profile' : 'Register New App User'}</span>
            </h2>
            <p className="text-xs font-semibold text-slate-500">
              {isEditMode ? `Editing User #${id}` : 'Manually register a new app user or financial donor.'}
            </p>
          </div>
        </div>
      </div>

      {/* Form Card */}
      <div className="brand-card p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-5 text-sm font-medium">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="e.g. Anitha Sundaram"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="anitha@example.com"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={formData.mobileNumber}
                onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                placeholder="+91 98400 12345"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Preferred Cause Category
              </label>
              <select
                value={formData.preferredCategory}
                onChange={(e) => setFormData({ ...formData, preferredCategory: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800"
              >
                {categories.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Residential Address *
            </label>
            <input
              type="text"
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="e.g. Coimbatore, Tamil Nadu"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate('/users')}
              className="px-5 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#E63946] hover:bg-[#d62839] text-white rounded-xl font-bold shadow-md shadow-[#E63946]/30 flex items-center gap-2 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{isEditMode ? 'Save User Changes' : 'Register User'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
