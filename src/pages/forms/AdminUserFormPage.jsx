import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, Save, UserCheck, Shield } from 'lucide-react';

export const AdminUserFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { admins, roles, addAdmin, editAdmin } = useApp();

  const isEditMode = Boolean(id);
  const existingAdmin = isEditMode ? admins.find(a => a.id === id) : null;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobileNumber: '',
    role: roles[0]?.name || 'Super Admin',
    status: 'Active'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEditMode && existingAdmin) {
      setFormData({
        name: existingAdmin.name || '',
        email: existingAdmin.email || '',
        mobileNumber: existingAdmin.mobileNumber || '',
        role: existingAdmin.role || roles[0]?.name || 'Super Admin',
        status: existingAdmin.status || 'Active'
      });
    }
  }, [id, existingAdmin, isEditMode, roles]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Validation msg: Admin Full Name is required';
    if (!formData.email.trim()) newErrors.email = 'Validation msg: Official Email Address is required';
    if (!formData.mobileNumber.trim()) newErrors.mobileNumber = 'Validation msg: Mobile Phone Number is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (isEditMode && existingAdmin) {
      editAdmin({ ...existingAdmin, ...formData });
    } else {
      addAdmin({
        ...formData,
        avatar: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'><rect width='200' height='200' rx='100' fill='%230F4C81'/><circle cx='100' cy='80' r='35' fill='%23FFFFFF'/><path d='M40 170 C40 120 160 120 160 170 Z' fill='%23FDB515'/></svg>"
      });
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
              <UserCheck className="w-6 h-6 text-[#E63946]" />
              <span>{isEditMode ? 'Edit Admin Account' : 'Register New Admin Account'}</span>
            </h2>
           
          </div>
        </div>
      </div>

      {/* Form Card */}
      <div className="brand-card p-6 sm:p-8">
        <form onSubmit={handleSubmit} noValidate className="space-y-5 text-sm font-medium">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Admin Full Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => {
                  setFormData({ ...formData, name: e.target.value });
                  if (errors.name) setErrors({ ...errors, name: null });
                }}
                placeholder="Enter Admin Full Name"
                className={`w-full px-4 py-3 bg-slate-50 border ${errors.name ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none`}
              />
              {errors.name && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Official Email Address *
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: null });
                }}
                placeholder="Enter Email Address"
                className={`w-full px-4 py-3 bg-slate-50 border ${errors.email ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none`}
              />
              {errors.email && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.email}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Mobile Phone Number *
              </label>
              <input
                type="tel"
                value={formData.mobileNumber}
                onChange={(e) => {
                  setFormData({ ...formData, mobileNumber: e.target.value });
                  if (errors.mobileNumber) setErrors({ ...errors, mobileNumber: null });
                }}
                placeholder="Enter Mobile Number"
                className={`w-full px-4 py-3 bg-slate-50 border ${errors.mobileNumber ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none`}
              />
              {errors.mobileNumber && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.mobileNumber}</p>}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Assigned Role *
              </label>
              <select
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800"
              >
                {roles.map(r => (
                  <option key={r.id} value={r.name}>{r.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Account Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800"
            >
              <option value="Active">Active </option>
              <option value="Inactive">Inactive </option>
            </select>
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
              <span>{isEditMode ? 'Save Admin Changes' : 'Register Admin Account'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
