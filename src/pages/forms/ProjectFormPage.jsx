import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, Save, FolderHeart, UploadCloud, X, Plus, FileText, File, Link as LinkIcon } from 'lucide-react';

export const ProjectFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, categories, addProject, editProject } = useApp();
  
  const coverFileInputRef = useRef(null);
  const docFileInputRef = useRef(null);

  const isEditMode = Boolean(id);
  const existingProj = isEditMode ? projects.find(p => p.id === id) : null;

  const [formData, setFormData] = useState({
    name: '',
    category: categories[0]?.name || 'Education',
    beneficiaryName: '',
    donationType: 'One time', // 'Yearly' | 'Monthly' | 'One time'
    goalAmount: '',
    raisedAmount: 0,
    endDate: '',
    coverImage: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb0?w=800&auto=format&fit=crop&q=80',
    attachedDocuments: [], // [{ name, size, date, status, url }]
    description: '',
    status: 'Active'
  });

  const [errors, setErrors] = useState({});
  const [useUrlInput, setUseUrlInput] = useState(false);

  useEffect(() => {
    if (isEditMode && existingProj) {
      setFormData({
        name: existingProj.name || '',
        category: existingProj.category || categories[0]?.name || 'Education',
        beneficiaryName: existingProj.beneficiaryName || '',
        donationType: existingProj.donationType || 'One time',
        goalAmount: String(existingProj.goalAmount || ''),
        raisedAmount: existingProj.raisedAmount || 0,
        endDate: existingProj.endDate || '',
        coverImage: existingProj.coverImage || '',
        attachedDocuments: existingProj.attachedDocuments || [],
        description: existingProj.description || '',
        status: existingProj.status || 'Active'
      });
    }
  }, [id, existingProj, isEditMode, categories]);

  // Handle Multi Documents Upload (PDF, PNG, JPEG)
  const handleDocumentUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const fileExt = file.name.split('.').pop()?.toUpperCase() || 'FILE';
        setFormData(prev => ({
          ...prev,
          attachedDocuments: [
            ...prev.attachedDocuments,
            {
              name: file.name,
              size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
              date: new Date().toISOString().split('T')[0],
              status: 'Verified',
              type: fileExt,
              url: reader.result
            }
          ]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeDocument = (indexToRemove) => {
    setFormData(prev => ({
      ...prev,
      attachedDocuments: prev.attachedDocuments.filter((_, idx) => idx !== indexToRemove)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Title is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.beneficiaryName.trim()) newErrors.beneficiaryName = 'Beneficiary Name is required';
    if (!String(formData.goalAmount).trim()) newErrors.goalAmount = 'Goal Amount (₹) is required';
    if (!formData.endDate) newErrors.endDate = 'End Date is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const goal = Number(formData.goalAmount) || 0;
    const raised = Number(formData.raisedAmount) || 0;
    const pct = goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;

    const payload = {
      ...formData,
      goalAmount: goal,
      raisedAmount: raised,
      remainingAmount: Math.max(0, goal - raised),
      progressPercentage: pct,
      donationTypeLabel: formData.donationType === 'Yearly' ? '📅 Yearly Sponsorship' : formData.donationType === 'Monthly' ? '🔄 Monthly Helping' : '⚡ 1-Time Help'
    };

    if (isEditMode && existingProj) {
      editProject({ ...existingProj, ...payload });
    } else {
      addProject(payload);
    }
    navigate('/projects');
  };

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Header */}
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
              <span>{isEditMode ? 'Edit Charity Project' : 'Create Charity Project'}</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Form Card */}
      <div className="brand-card p-6 sm:p-8 w-full">
        <form onSubmit={handleSubmit} noValidate className="space-y-6 text-sm font-medium">

          {/* 1. Title */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Title *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => {
                setFormData({ ...formData, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: null });
              }}
              placeholder="Enter Project Title"
              className={`w-full px-4 py-3 bg-slate-50 border ${errors.name ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none transition-colors`}
            />
            {errors.name && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.name}</p>}
          </div>

          {/* 2. Category */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => {
                setFormData({ ...formData, category: e.target.value });
                if (errors.category) setErrors({ ...errors, category: null });
              }}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800 transition-colors"
            >
              {categories.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* 3. Beneficiary Name */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Beneficiary Name *
            </label>
            <input
              type="text"
              value={formData.beneficiaryName}
              onChange={(e) => {
                setFormData({ ...formData, beneficiaryName: e.target.value });
                if (errors.beneficiaryName) setErrors({ ...errors, beneficiaryName: null });
              }}
              placeholder="Enter Beneficiary Name"
              className={`w-full px-4 py-3 bg-slate-50 border ${errors.beneficiaryName ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none transition-colors`}
            />
            {errors.beneficiaryName && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.beneficiaryName}</p>}
          </div>

          {/* 4. Donation Model */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Donation Model *
            </label>
            <select
              value={formData.donationType}
              onChange={(e) => setFormData({ ...formData, donationType: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none text-slate-800 transition-colors"
            >
              <option value="Yearly">Yearly</option>
              <option value="Monthly">Monthly</option>
              <option value="One time">One time</option>
            </select>
          </div>

          {/* 5. Goal Amount (₹) & 6. End Date */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Goal Amount (₹) *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-slate-500 font-bold">₹</span>
                <input
                  type="text"
                  value={formData.goalAmount}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^0-9]/g, '');
                    setFormData({ ...formData, goalAmount: val });
                    if (errors.goalAmount) setErrors({ ...errors, goalAmount: null });
                  }}
                  placeholder="Enter Goal Amount"
                  className={`w-full pl-9 pr-4 py-3 bg-slate-50 border ${errors.goalAmount ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none transition-colors`}
                />
              </div>
              {errors.goalAmount && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.goalAmount}</p>}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                End Date *
              </label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => {
                  setFormData({ ...formData, endDate: e.target.value });
                  if (errors.endDate) setErrors({ ...errors, endDate: null });
                }}
                className={`w-full px-4 py-3 bg-slate-50 border ${errors.endDate ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946]'} rounded-xl font-semibold outline-none text-slate-800 transition-colors`}
              />
              {errors.endDate && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.endDate}</p>}
            </div>
          </div>

          {/* 7. Photo Upload (Small size) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                Photo Upload
              </label>
              <button
                type="button"
                onClick={() => setUseUrlInput(!useUrlInput)}
                className="text-[11px] text-[#0F4C81] hover:underline font-bold flex items-center gap-1"
              >
             
              </button>
            </div>

            <div className="flex items-center gap-4 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
              {/* Small preview avatar (64x64) */}
              <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-slate-300 bg-white shrink-0 shadow-xs flex items-center justify-center">
                <img
                  src={formData.coverImage || 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb0?w=500&auto=format&fit=crop&q=60'}
                  alt="Project Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb0?w=500&auto=format&fit=crop&q=60';
                  }}
                />
              </div>

              <div className="flex-1">
                {useUrlInput ? (
                  <input
                    type="url"
                    value={formData.coverImage}
                    onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#E63946] outline-none"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => coverFileInputRef.current?.click()}
                    className="px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 rounded-xl text-xs font-bold shadow-xs flex items-center gap-2 transition-colors"
                  >
                    <UploadCloud className="w-4 h-4 text-[#E63946]" />
                    <span>Upload Image</span>
                  </button>
                )}
                <input
                  ref={coverFileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => setFormData({ ...formData, coverImage: reader.result });
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="hidden"
                />
              </div>
            </div>
          </div>

          {/* 8. Documents Upload - (Multiple PDF, PNG, JPEG) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                Documents Upload (Multiple PDF, PNG, JPEG)
              </label>
              <button
                type="button"
                onClick={() => docFileInputRef.current?.click()}
                className="text-xs text-[#E63946] hover:underline font-bold flex items-center gap-1"
              >
             
              </button>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
              {formData.attachedDocuments.length === 0 ? (
                <div
                  onClick={() => docFileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-300 hover:border-[#E63946] hover:bg-white rounded-xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2"
                >
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-[#E63946]">
                    <FileText className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold text-slate-700">Click to upload multiple project documents</p>
                  <p className="text-[11px] text-slate-400">Supports PDF, PNG, JPEG files</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {formData.attachedDocuments.map((doc, idx) => (
                    <div key={idx} className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between shadow-xs">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-red-50 text-[#E63946] flex items-center justify-center font-bold text-xs">
                          {doc.name.toLowerCase().endsWith('.pdf') ? 'PDF' : 'IMG'}
                        </div>
                        <div>
                          <p className="font-bold text-xs text-slate-900">{doc.name}</p>
                          <p className="text-[10px] text-slate-400">{doc.size || '1.2 MB'} • Verified</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeDocument(idx)}
                        className="p-1 text-slate-400 hover:text-red-600 rounded-lg hover:bg-slate-100"
                        title="Remove Document"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => docFileInputRef.current?.click()}
                    className="w-full py-2 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl text-slate-700 font-bold text-xs flex items-center justify-center gap-1 shadow-xs transition-colors"
                  >
                    <Plus className="w-4 h-4 text-[#E63946]" />
                    <span>Upload More Documents</span>
                  </button>
                </div>
              )}

              <input
                ref={docFileInputRef}
                type="file"
                multiple
                accept=".pdf, .png, .jpg, .jpeg, image/png, image/jpeg, application/pdf"
                onChange={handleDocumentUpload}
                className="hidden"
              />
            </div>
          </div>

          {/* Form Controls */}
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
