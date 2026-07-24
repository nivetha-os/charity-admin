import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ImageUploader } from '../../components/common/ImageUploader';
import { ArrowLeft, Save, FolderHeart } from 'lucide-react';

export const ProjectFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, categories, addProject, editProject } = useApp();

  const isEditMode = Boolean(id);
  const existingProj = isEditMode ? projects.find(p => p.id === id) : null;

  const [formData, setFormData] = useState({
    name: '',
    beneficiaryName: '',
    category: categories[0]?.name || 'Health Care',
    donationType: 'One-Time',
    donationTypeLabel: '⚡ 1-Time Emergency Help',
    location: '',
    goalAmount: 100000,
    raisedAmount: 0,
    monthlyTarget: 30000,
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    coverImage: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb0?w=800&auto=format&fit=crop&q=80',
    description: '',
    status: 'Active'
  });

  useEffect(() => {
    if (isEditMode && existingProj) {
      setFormData({
        name: existingProj.name || '',
        beneficiaryName: existingProj.beneficiaryName || '',
        category: existingProj.category || categories[0]?.name || 'Health Care',
        donationType: existingProj.donationType || 'One-Time',
        donationTypeLabel: existingProj.donationTypeLabel || '⚡ 1-Time Emergency Help',
        location: existingProj.location || '',
        goalAmount: existingProj.goalAmount || 100000,
        raisedAmount: existingProj.raisedAmount || 0,
        monthlyTarget: existingProj.monthlyTarget || 30000,
        startDate: existingProj.startDate || '',
        endDate: existingProj.endDate || '',
        coverImage: existingProj.coverImage || '',
        description: existingProj.description || '',
        status: existingProj.status || 'Active'
      });
    }
  }, [id, existingProj, isEditMode, categories]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;

    if (isEditMode && existingProj) {
      editProject({ ...existingProj, ...formData });
    } else {
      addProject(formData);
    }
    navigate('/projects');
  };

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/projects"
            className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl transition-all shadow-xs"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <FolderHeart className="w-6 h-6 text-[#E63946]" />
              <span>{isEditMode ? 'Edit Charity Project' : 'Create New Charity Project'}</span>
            </h2>
            <p className="text-xs font-semibold text-slate-500">
              {isEditMode ? `Editing Project #${id}` : 'Set up a cause project with target goal and beneficiary details.'}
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
                Project Title *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Open Heart Surgery Support"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Beneficiary Name *
              </label>
              <input
                type="text"
                required
                value={formData.beneficiaryName}
                onChange={(e) => setFormData({ ...formData, beneficiaryName: e.target.value })}
                placeholder="e.g. Master Selvam (Age 6)"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Category *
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
                Donation Model
              </label>
              <select
                value={formData.donationType}
                onChange={(e) => {
                  const val = e.target.value;
                  setFormData({
                    ...formData,
                    donationType: val,
                    donationTypeLabel: val === 'One-Time' ? '⚡ 1-Time Emergency Help' : '🔄 Monthly Helping Cause'
                  });
                }}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800"
              >
                <option value="One-Time">⚡ 1-Time Emergency Help</option>
                <option value="Monthly Helping">🔄 Monthly Helping Cause</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Goal Amount (₹) *
              </label>
              <input
                type="number"
                required
                value={formData.goalAmount}
                onChange={(e) => setFormData({ ...formData, goalAmount: e.target.value })}
                placeholder="100000"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Location Name *
              </label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g. Madurai, Tamil Nadu"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Start Date *
              </label>
              <input
                type="date"
                required
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                End Date *
              </label>
              <input
                type="date"
                required
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800"
              />
            </div>
          </div>

          <ImageUploader
            label="Project Cover Image"
            value={formData.coverImage}
            onChange={(img) => setFormData({ ...formData, coverImage: img })}
          />

          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Project Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800"
            >
              <option value="Active">Active</option>
              <option value="Completed">Completed</option>
              <option value="Paused">Paused</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Detailed Description *
            </label>
            <textarea
              rows={4}
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detailed explanation of medical or educational situation..."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="px-5 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#E63946] hover:bg-[#d62839] text-white rounded-xl font-bold shadow-md shadow-[#E63946]/30 flex items-center gap-2 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{isEditMode ? 'Save Changes' : 'Create Project'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
