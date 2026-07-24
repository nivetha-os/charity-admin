import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, Save, Shield } from 'lucide-react';

export const RoleFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { roles, addRole, editRolePermissions, showToast } = useApp();

  const isEditMode = Boolean(id);
  const existingRole = isEditMode ? roles.find(r => r.id === id) : null;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    permissions: {
      dashboard: ['view', 'stats'],
      categories: ['view'],
      campaigns: ['view'],
      projects: ['view'],
      requests: ['view'],
      users: ['view'],
      transactions: ['view'],
      reports: ['view'],
      roles: ['view']
    }
  });

  useEffect(() => {
    if (isEditMode && existingRole) {
      setFormData({
        name: existingRole.name || '',
        description: existingRole.description || '',
        permissions: existingRole.permissions || {}
      });
    }
  }, [id, existingRole, isEditMode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;

    if (isEditMode && existingRole) {
      editRolePermissions(existingRole.id, formData.permissions);
      showToast(`Role "${formData.name}" updated!`);
    } else {
      addRole(formData);
    }
    navigate('/roles');
  };

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/roles"
            className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl transition-all shadow-xs"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Shield className="w-6 h-6 text-[#E63946]" />
              <span>{isEditMode ? 'Edit Role Details' : 'Create Custom Role'}</span>
            </h2>
            <p className="text-xs font-semibold text-slate-500">
              {isEditMode ? `Editing Role #${id}` : 'Define custom administrative role title and responsibilities.'}
            </p>
          </div>
        </div>
      </div>

      {/* Form Card */}
      <div className="brand-card p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-5 text-sm font-medium">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Role Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Audit Manager, Regional Coordinator"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Role Scope Description *
            </label>
            <textarea
              rows={3}
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Summary of responsibilities and scope for this admin role..."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate('/roles')}
              className="px-5 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#E63946] hover:bg-[#d62839] text-white rounded-xl font-bold shadow-md shadow-[#E63946]/30 flex items-center gap-2 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{isEditMode ? 'Save Role Changes' : 'Create Role'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
