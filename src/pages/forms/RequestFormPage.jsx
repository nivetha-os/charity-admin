import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, Save, Inbox } from 'lucide-react';

export const RequestFormPage = () => {
  const navigate = useNavigate();
  const { categories, showToast } = useApp();

  const [formData, setFormData] = useState({
    applicantName: '',
    mobileNumber: '',
    category: categories[0]?.name || 'Health Care',
    requestTitle: '',
    requiredAmount: 50000,
    address: '',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.applicantName || !formData.requestTitle) return;

    showToast(`Request from "${formData.applicantName}" created successfully!`, "success");
    navigate('/requests');
  };

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/requests"
            className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl transition-all shadow-xs"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Inbox className="w-6 h-6 text-[#E63946]" />
              <span>Submit Manual Assistance Request</span>
            </h2>
            <p className="text-xs font-semibold text-slate-500">
              Submit an assistance application on behalf of an offline beneficiary.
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
                Applicant Name *
              </label>
              <input
                type="text"
                required
                value={formData.applicantName}
                onChange={(e) => setFormData({ ...formData, applicantName: e.target.value })}
                placeholder="e.g. Ramesh Kumar"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Mobile Number *
              </label>
              <input
                type="tel"
                required
                value={formData.mobileNumber}
                onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Assistance Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800"
              >
                {categories.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Required Amount (₹) *
              </label>
              <input
                type="number"
                required
                value={formData.requiredAmount}
                onChange={(e) => setFormData({ ...formData, requiredAmount: Number(e.target.value) })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Request Title *
            </label>
            <input
              type="text"
              required
              value={formData.requestTitle}
              onChange={(e) => setFormData({ ...formData, requestTitle: e.target.value })}
              placeholder="e.g. Financial support for dialysis treatments"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
            />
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
              placeholder="e.g. Door No. 42, Anna Nagar, Chennai"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Detailed Case Explanation *
            </label>
            <textarea
              rows={4}
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Provide background context and reasons for assistance..."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate('/requests')}
              className="px-5 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#E63946] hover:bg-[#d62839] text-white rounded-xl font-bold shadow-md shadow-[#E63946]/30 flex items-center gap-2 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>Submit Application</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
