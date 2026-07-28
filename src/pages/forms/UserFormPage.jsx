import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, Save, User, Upload, Image as ImageIcon } from 'lucide-react';
import { handleImageError } from '../../utils/imageFallback';

export const UserFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users, editUser, showToast } = useApp();

  const isEditMode = Boolean(id);
  const existingUser = isEditMode ? users.find(u => u.id === id) : null;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobileNumber: '',
    address: '',
    donationModel: 'One time Help',
    registrationDate: new Date().toISOString().split('T')[0],
    status: 'Active',
    totalAmountDonated: 0,
    profilePhoto: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEditMode && existingUser) {
      setFormData({
        fullName: existingUser.fullName || '',
        email: existingUser.email || '',
        mobileNumber: existingUser.mobileNumber || '',
        address: existingUser.address || '',
        donationModel: existingUser.donationModel || 'One time Help',
        registrationDate: existingUser.registrationDate || new Date().toISOString().split('T')[0],
        status: existingUser.status || 'Active',
        totalAmountDonated: existingUser.totalAmountDonated || 0,
        profilePhoto: existingUser.profilePhoto || ''
      });
    }
  }, [id, existingUser, isEditMode]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, profilePhoto: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!formData.mobileNumber.trim()) newErrors.mobileNumber = 'Mobile Number is required';
    if (!formData.address.trim()) newErrors.address = 'Location / Address is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const payload = {
      ...formData,
      totalAmountDonated: Number(formData.totalAmountDonated) || 0
    };

    if (isEditMode && existingUser) {
      editUser({ ...existingUser, ...payload });
      if (showToast) showToast(`User "${formData.fullName}" profile updated!`, "success");
    } else {
      if (showToast) showToast(`User "${formData.fullName}" registered successfully!`, "success");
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
          </div>
        </div>
      </div>

      {/* Form Card */}
      <div className="brand-card p-6 sm:p-8 w-full">
        <form onSubmit={handleSubmit} noValidate className="space-y-6 text-sm font-medium">

          {/* Profile Photo Uploader */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center gap-5">
            <div className="relative">
              <img
                src={formData.profilePhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                alt="Profile Preview"
                className="w-20 h-20 rounded-2xl object-cover border-2 border-white shadow-md bg-slate-200"
                onError={(e) => handleImageError(e, 'avatar')}
              />
            </div>

            <div className="space-y-1.5 text-center sm:text-left">
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                Profile Image Upload
              </label>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1">
                <label className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl cursor-pointer transition-all flex items-center gap-2 shadow-sm">
                  <Upload className="w-3.5 h-3.5 text-[#FDB515]" />
                  <span>Choose Profile Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Name & Mobile Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Name <span className="text-[#E63946]">*</span>
              </label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) => {
                  setFormData({ ...formData, fullName: e.target.value });
                  if (errors.fullName) setErrors({ ...errors, fullName: null });
                }}
                placeholder="Enter Full Name"
                className={`w-full px-4 py-3 bg-slate-50 border ${errors.fullName ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none`}
              />
              {errors.fullName && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.fullName}</p>}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Mobile Number <span className="text-[#E63946]">*</span>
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
          </div>

          {/* Email & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter Email Address"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-[#E63946] focus:bg-white rounded-xl font-semibold outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Location <span className="text-[#E63946]">*</span>
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => {
                  setFormData({ ...formData, address: e.target.value });
                  if (errors.address) setErrors({ ...errors, address: null });
                }}
                placeholder="Enter Location"
                className={`w-full px-4 py-3 bg-slate-50 border ${errors.address ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none`}
              />
              {errors.address && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.address}</p>}
            </div>
          </div>

          {/* Donation Model & Total Donation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Donation Model
              </label>
              <select
                value={formData.donationModel}
                onChange={(e) => setFormData({ ...formData, donationModel: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800"
              >
                <option value="One time Help">One time Help</option>
                <option value="Monthly">Monthly</option>
                <option value="Yearly">Yearly</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Total Donation (₹)
              </label>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                value={formData.totalAmountDonated}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^0-9]/g, '');
                  setFormData({ ...formData, totalAmountDonated: val });
                }}
                placeholder="Enter Total Donation Amount"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-[#E63946] focus:bg-white rounded-xl font-semibold outline-none text-slate-800"
              />
            </div>
          </div>

          {/* Joining Date & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Joining Date
              </label>
              <input
                type="date"
                value={formData.registrationDate}
                onChange={(e) => setFormData({ ...formData, registrationDate: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-[#E63946] focus:bg-white rounded-xl font-semibold outline-none text-slate-800"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800"
              >
                <option value="Active">Active</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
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
              <span>{isEditMode ? 'Save Profile Changes' : 'Register User'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
