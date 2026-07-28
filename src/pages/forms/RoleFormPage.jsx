import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, Save, ShieldCheck } from 'lucide-react';

const modulesList = [
  { id: 'dashboard', name: 'Dashboard' },
  { id: 'roles', name: 'Roles & Permissions' },
  { id: 'admins', name: 'Admin Users' },
  { id: 'categories', name: 'Category Management' },
  { id: 'campaigns', name: 'Campaign Management' },
  { id: 'projects', name: 'Project Management' },
  { id: 'requests', name: 'Request Management' },
  { id: 'users', name: 'User Management' },
  { id: 'transactions', name: 'Transaction Management' },
  { id: 'reports', name: 'Reports & Analytics' }
];

export const RoleFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { roles, addRole, editRole, showToast } = useApp();

  const isEditMode = Boolean(id);
  const existingRole = isEditMode ? roles.find(r => r.id === id) : null;

  const [formData, setFormData] = useState({
    name: '',
    status: 'Active',
    permissions: modulesList.reduce((acc, mod) => {
      acc[mod.id] = { view: false, add: false, edit: false, delete: false };
      return acc;
    }, {})
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEditMode && existingRole) {
      const initialPerms = {};
      modulesList.forEach(m => {
        const existingPerm = existingRole.permissions?.[m.id];
        if (Array.isArray(existingPerm)) {
          initialPerms[m.id] = {
            view: existingPerm.includes('view'),
            add: existingPerm.includes('add') || existingPerm.includes('create'),
            edit: existingPerm.includes('edit') || existingPerm.includes('update'),
            delete: existingPerm.includes('delete') || existingPerm.includes('remove')
          };
        } else if (existingPerm && typeof existingPerm === 'object') {
          initialPerms[m.id] = {
            view: Boolean(existingPerm.view),
            add: Boolean(existingPerm.add),
            edit: Boolean(existingPerm.edit),
            delete: Boolean(existingPerm.delete)
          };
        } else {
          initialPerms[m.id] = { view: false, add: false, edit: false, delete: false };
        }
      });

      setFormData({
        name: existingRole.name || '',
        status: existingRole.status || 'Active',
        permissions: initialPerms
      });
    }
  }, [id, existingRole, isEditMode]);

  // Check if all modules have a specific action checked
  const isColumnAllSelected = (actionKey) => {
    return modulesList.every(mod => Boolean(formData.permissions[mod.id]?.[actionKey]));
  };

  // Toggle all modules for a specific action column
  const toggleColumnAll = (actionKey) => {
    const currentlyAllSelected = isColumnAllSelected(actionKey);
    const updatedPerms = { ...formData.permissions };
    modulesList.forEach(mod => {
      updatedPerms[mod.id] = {
        ...updatedPerms[mod.id],
        [actionKey]: !currentlyAllSelected
      };
    });
    setFormData({ ...formData, permissions: updatedPerms });
  };

  // Toggle single permission checkbox
  const togglePermission = (modId, actionKey) => {
    setFormData(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [modId]: {
          ...prev.permissions[modId],
          [actionKey]: !prev.permissions[modId]?.[actionKey]
        }
      }
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Validation msg: Role Name is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (isEditMode && existingRole) {
      editRole({
        ...existingRole,
        ...formData
      });
    } else {
      addRole(formData);
    }
    navigate('/roles');
  };

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          to="/roles"
          className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl transition-all shadow-xs"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-[#E63946]" />
          <span>{isEditMode ? 'Edit Role Details' : 'Add New Role'}</span>
        </h2>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Card 1: Role Name & Status */}
        <div className="brand-card p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Role Name <span className="text-[#E63946]">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: null });
                }}
                placeholder="Enter Role Name"
                className={`w-full px-4 py-3 bg-slate-50 border ${
                  errors.name ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'
                } rounded-xl font-semibold outline-none transition-colors`}
              />
              {errors.name && (
                <p className="text-xs font-semibold text-[#E63946] mt-1.5">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800 cursor-pointer transition-colors"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        {/* Card 2: Permissions Configuration Matrix */}
        <div className="brand-card p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="text-base font-black text-slate-900 tracking-tight">
              Permissions Configuration
            </h3>
           
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80">
                  <th className="py-4 px-4 font-extrabold text-slate-900 text-sm">
                    Module
                  </th>
                  {['View', 'Add', 'Edit', 'Delete'].map((actionLabel) => {
                    const actionKey = actionLabel.toLowerCase();
                    const allChecked = isColumnAllSelected(actionKey);
                    return (
                      <th key={actionLabel} className="py-4 px-4 text-center font-extrabold text-slate-800 text-sm">
                        <div className="flex flex-col items-center gap-2">
                          <span className="text-xs font-black uppercase tracking-wider text-slate-600">
                            {actionLabel}
                          </span>
                          <input
                            type="checkbox"
                            checked={allChecked}
                            onChange={() => toggleColumnAll(actionKey)}
                            title={`Select All ${actionLabel}`}
                            className="w-4 h-4 rounded border-slate-300 text-[#E63946] focus:ring-[#E63946] cursor-pointer accent-[#E63946]"
                          />
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm font-medium">
                {modulesList.map((mod) => (
                  <tr key={mod.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-4 font-extrabold text-slate-800">
                      {mod.name}
                    </td>
                    {['view', 'add', 'edit', 'delete'].map((actionKey) => (
                      <td key={actionKey} className="py-4 px-4 text-center">
                        <input
                          type="checkbox"
                          checked={Boolean(formData.permissions[mod.id]?.[actionKey])}
                          onChange={() => togglePermission(mod.id, actionKey)}
                          className="w-4 h-4 rounded border-slate-300 text-[#E63946] focus:ring-[#E63946] cursor-pointer accent-[#E63946]"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate('/roles')}
              className="px-5 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-colors text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#E63946] hover:bg-[#d62839] text-white rounded-xl font-bold text-sm shadow-md shadow-[#E63946]/30 flex items-center gap-2 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{isEditMode ? 'Save Role Changes' : 'Save Role'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
