import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, Save, Inbox } from 'lucide-react';

export const RequestFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { requests, categories, addRequest, updateRequest, showToast } = useApp();

  const isEditMode = Boolean(id);
  const existingRequest = isEditMode ? requests.find(r => r.id === id) : null;

  const [formData, setFormData] = useState({
    requestTitle: '',
    category: categories[0]?.name || 'Medical Emergency',
    requiredAmount: '',
    lastDate: '',
    description: '',
    applicantName: '',
    mobileNumber: '',
    address: '',
    area: '',
    city: 'Chennai',
    state: 'Tamil Nadu',
    country: 'India',
    pincode: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isEditMode && existingRequest) {
      setFormData({
        requestTitle: existingRequest.requestTitle || existingRequest.title || '',
        category: existingRequest.category || categories[0]?.name || 'Medical Emergency',
        requiredAmount: existingRequest.requiredAmount || existingRequest.amount || '',
        lastDate: existingRequest.lastDate || existingRequest.endDate || '',
        description: existingRequest.description || '',
        applicantName: existingRequest.applicantName || existingRequest.userName || '',
        mobileNumber: existingRequest.mobileNumber || '',
        address: existingRequest.address || '',
        area: existingRequest.area || 'Locality',
        city: existingRequest.city || 'Chennai',
        state: existingRequest.state || 'Tamil Nadu',
        country: existingRequest.country || 'India',
        pincode: existingRequest.pincode || '600001'
      });
    }
  }, [id, existingRequest, isEditMode, categories]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.requestTitle.trim()) newErrors.requestTitle = 'Validation msg: Title is required';
    if (!formData.category) newErrors.category = 'Validation msg: Category is required';
    if (!String(formData.requiredAmount).trim()) newErrors.requiredAmount = 'Validation msg: Total Donation Required is required';
    if (!formData.description.trim()) newErrors.description = 'Validation msg: Usage Plan is required';
    if (!formData.applicantName.trim()) newErrors.applicantName = 'Validation msg: Applicant Name is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (isEditMode && existingRequest) {
      if (updateRequest) {
        updateRequest({ ...existingRequest, ...formData, requiredAmount: Number(formData.requiredAmount) || 0 });
      } else if (showToast) {
        showToast(`Request "${formData.requestTitle}" updated!`, "success");
      }
    } else {
      if (addRequest) {
        addRequest(formData);
      } else if (showToast) {
        showToast(`Request "${formData.requestTitle}" created successfully!`, "success");
      }
    }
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
              <span>{isEditMode ? 'Edit Assistance Request' : 'Submit Manual Assistance Request'}</span>
            </h2>
            <p className="text-xs font-semibold text-slate-500">
              {isEditMode ? 'Modify assistance request details and requirements.' : 'Submit an assistance application on behalf of an offline beneficiary.'}
            </p>
          </div>
        </div>
      </div>

      {/* Form Card */}
      <div className="brand-card p-6 sm:p-8 w-full">
        <form onSubmit={handleSubmit} noValidate className="space-y-6 text-sm font-medium">
          
          {/* SECTION 1: REQUEST OVERVIEW */}
          <div>
            <h3 className="text-sm font-extrabold text-[#E63946] uppercase tracking-wider mb-4 pb-2 border-b border-slate-100">
              1. REQUEST OVERVIEW
            </h3>
            
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                  Title <span className="text-[#E63946]">*</span>
                </label>
                <input
                  type="text"
                  value={formData.requestTitle}
                  onChange={(e) => {
                    setFormData({ ...formData, requestTitle: e.target.value });
                    if (errors.requestTitle) setErrors({ ...errors, requestTitle: null });
                  }}
                  placeholder="Enter Title"
                  className={`w-full px-4 py-3 bg-slate-50 border ${errors.requestTitle ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none transition-all`}
                />
                {errors.requestTitle && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.requestTitle}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                    Category <span className="text-[#E63946]">*</span>
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800 transition-all cursor-pointer"
                  >
                    {categories.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                    Total Donation Required <span className="text-[#E63946]">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-3.5 text-slate-500 font-bold text-base">₹</span>
                    <input
                      type="text"
                      value={formData.requiredAmount}
                      onChange={(e) => {
                        const val = e.target.value.replace(/[^0-9]/g, '');
                        setFormData({ ...formData, requiredAmount: val });
                        if (errors.requiredAmount) setErrors({ ...errors, requiredAmount: null });
                      }}
                      placeholder="e.g. 5000"
                      className={`w-full pl-9 pr-4 py-3 bg-slate-50 border ${errors.requiredAmount ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none transition-all`}
                    />
                  </div>
                  {errors.requiredAmount && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.requiredAmount}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                  Choose Donation Last Date
                </label>
                <input
                  type="date"
                  value={formData.lastDate}
                  onChange={(e) => setFormData({ ...formData, lastDate: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-[#E63946] rounded-xl font-semibold outline-none text-slate-800 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                  Usage Plan <span className="text-[#E63946]">*</span>
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => {
                    setFormData({ ...formData, description: e.target.value });
                    if (errors.description) setErrors({ ...errors, description: null });
                  }}
                  placeholder="Describe usage plan"
                  className={`w-full px-4 py-3 bg-slate-50 border ${errors.description ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none transition-all`}
                />
                {errors.description && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.description}</p>}
              </div>
            </div>
          </div>

          {/* SECTION 2: APPLICANT DETAILS */}
          <div>
            <h3 className="text-sm font-extrabold text-[#E63946] uppercase tracking-wider mb-4 pb-2 border-b border-slate-100">
              2. APPLICANT DETAILS
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                  Applicant Name <span className="text-[#E63946]">*</span>
                </label>
                <input
                  type="text"
                  value={formData.applicantName}
                  onChange={(e) => {
                    setFormData({ ...formData, applicantName: e.target.value });
                    if (errors.applicantName) setErrors({ ...errors, applicantName: null });
                  }}
                  placeholder="Enter full name"
                  className={`w-full px-4 py-3 bg-slate-50 border ${errors.applicantName ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none transition-all`}
                />
                {errors.applicantName && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.applicantName}</p>}
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                  Contact Phone
                </label>
                <input
                  type="text"
                  maxLength={10}
                  value={formData.mobileNumber}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^0-9]/g, '');
                    setFormData({ ...formData, mobileNumber: val });
                  }}
                  placeholder="10-digit mobile"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-[#E63946] focus:bg-white rounded-xl font-semibold outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: ADDRESS & LOCATION */}
          <div>
            <h3 className="text-sm font-extrabold text-[#E63946] uppercase tracking-wider mb-4 pb-2 border-b border-slate-100">
              3. ADDRESS & LOCATION
            </h3>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                  Address
                </label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Enter full address"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-[#E63946] focus:bg-white rounded-xl font-semibold outline-none transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                    City
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800 cursor-pointer transition-all"
                  >
                    <option value="Chennai">Chennai</option>
                    <option value="Madurai">Madurai</option>
                    <option value="Coimbatore">Coimbatore</option>
                    <option value="Trichy">Trichy</option>
                    <option value="Salem">Salem</option>
                    <option value="Tirunelveli">Tirunelveli</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                    State
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800 cursor-pointer transition-all"
                  >
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>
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
              <span>{isEditMode ? 'Save Request Changes' : 'Submit Request'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
