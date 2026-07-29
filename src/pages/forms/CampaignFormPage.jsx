import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ArrowLeft, Save, Megaphone, UploadCloud, X, Plus, Link as LinkIcon } from 'lucide-react';

export const CampaignFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { campaigns, categories, addCampaign, editCampaign } = useApp();
  const coverFileInputRef = useRef(null);
  const multiFileInputRef = useRef(null);

  const isEditMode = Boolean(id);
  const existingCamp = isEditMode ? campaigns.find(c => c.id === id) : null;

  const [formData, setFormData] = useState({
    eventName: '',
    description: '',
    organizer: '',
    contactPerson: '',
    contactNumber: '',
    location: '',
    mapLink: '',
    startDateTime: '2026-08-01T09:00',
    endDateTime: '2026-08-15T18:00',
    status: 'Active',
    banner: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop&q=80',
    gallery: [],
    volunteers: [],
    participants: []
  });

  const [errors, setErrors] = useState({});
  const [useUrlInput, setUseUrlInput] = useState(false);

  useEffect(() => {
    if (isEditMode && existingCamp) {
      setFormData({
        eventName: existingCamp.eventName || existingCamp.name || '',
        description: existingCamp.description || '',
        organizer: existingCamp.organizer || '',
        contactPerson: existingCamp.contactPerson || '',
        contactNumber: existingCamp.contactNumber || '',
        location: existingCamp.location || '',
        mapLink: existingCamp.mapLink || '',
        startDateTime: existingCamp.startDateTime || (existingCamp.startDate ? `${existingCamp.startDate}T09:00` : '2026-08-01T09:00'),
        endDateTime: existingCamp.endDateTime || (existingCamp.endDate ? `${existingCamp.endDate}T18:00` : '2026-08-15T18:00'),
        status: existingCamp.status || 'Active',
        banner: existingCamp.banner || '',
        gallery: existingCamp.gallery || [],
        volunteers: existingCamp.volunteers || [],
        participants: existingCamp.participants || []
      });
    }
  }, [id, existingCamp, isEditMode]);

  // Handle Multi Photo Upload
  const handleMultiFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          gallery: [...prev.gallery, reader.result]
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeGalleryPhoto = (indexToRemove) => {
    setFormData(prev => ({
      ...prev,
      gallery: prev.gallery.filter((_, idx) => idx !== indexToRemove)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!formData.eventName.trim()) newErrors.eventName = 'Event Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.organizer.trim()) newErrors.organizer = 'Organizer Name is required';
    if (!formData.contactPerson.trim()) newErrors.contactPerson = 'Contact Person is required';
    if (!formData.contactNumber.trim()) newErrors.contactNumber = 'Contact Number is required';
    if (!formData.location.trim()) newErrors.location = 'Location is required';
    if (!formData.startDateTime) newErrors.startDateTime = 'Start Date & Time is required';
    if (!formData.endDateTime) newErrors.endDateTime = 'End Date & Time is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const startDate = formData.startDateTime ? formData.startDateTime.split('T')[0] : '';
    const endDate = formData.endDateTime ? formData.endDateTime.split('T')[0] : '';

    const payload = {
      ...formData,
      name: formData.eventName,
      startDate,
      endDate
    };

    if (isEditMode && existingCamp) {
      editCampaign({ ...existingCamp, ...payload });
    } else {
      addCampaign(payload);
    }
    navigate('/campaigns');
  };

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/campaigns"
            className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl transition-all shadow-xs"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Megaphone className="w-6 h-6 text-[#E63946]" />
              <span>{isEditMode ? 'Edit Campaign' : 'Add Campaign'}</span>
            </h2>
          </div>
        </div>
      </div>

      {/* Form Card */}
      <div className="brand-card p-6 sm:p-8 w-full">
        <form onSubmit={handleSubmit} noValidate className="space-y-6 text-sm font-medium">

          {/* 1. Event Title */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Event Title *
            </label>
            <input
              type="text"
              value={formData.eventName}
              onChange={(e) => {
                setFormData({ ...formData, eventName: e.target.value });
                if (errors.eventName) setErrors({ ...errors, eventName: null });
              }}
              placeholder="Enter Event Title"
              className={`w-full px-4 py-3 bg-slate-50 border ${errors.eventName ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none transition-colors`}
            />
            {errors.eventName && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.eventName}</p>}
          </div>

          {/* 2. Description */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Description *
            </label>
            <textarea
              rows={6}
              value={formData.description}
              onChange={(e) => {
                setFormData({ ...formData, description: e.target.value });
                if (errors.description) setErrors({ ...errors, description: null });
              }}
              placeholder="Enter Description"
              className={`w-full px-4 py-3 bg-slate-50 border ${errors.description ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none transition-colors leading-relaxed`}
            />
            {errors.description && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.description}</p>}
          </div>

          {/* 3. Organizer, 4. Contact Person, 5. Contact Number */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Organizer *
              </label>
              <input
                type="text"
                value={formData.organizer}
                onChange={(e) => {
                  setFormData({ ...formData, organizer: e.target.value });
                  if (errors.organizer) setErrors({ ...errors, organizer: null });
                }}
                placeholder="Enter Organizer Name"
                className={`w-full px-4 py-3 bg-slate-50 border ${errors.organizer ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none transition-colors`}
              />
              {errors.organizer && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.organizer}</p>}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Contact Person *
              </label>
              <input
                type="text"
                value={formData.contactPerson}
                onChange={(e) => {
                  setFormData({ ...formData, contactPerson: e.target.value });
                  if (errors.contactPerson) setErrors({ ...errors, contactPerson: null });
                }}
                placeholder="Enter Contact Person"
                className={`w-full px-4 py-3 bg-slate-50 border ${errors.contactPerson ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none transition-colors`}
              />
              {errors.contactPerson && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.contactPerson}</p>}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Contact Number *
              </label>
              <input
                type="text"
                value={formData.contactNumber}
                onChange={(e) => {
                  setFormData({ ...formData, contactNumber: e.target.value });
                  if (errors.contactNumber) setErrors({ ...errors, contactNumber: null });
                }}
                placeholder="Enter Contact Number"
                className={`w-full px-4 py-3 bg-slate-50 border ${errors.contactNumber ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none transition-colors`}
              />
              {errors.contactNumber && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.contactNumber}</p>}
            </div>
          </div>

          {/* 6. Location & 7. Map */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Location *
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => {
                  setFormData({ ...formData, location: e.target.value });
                  if (errors.location) setErrors({ ...errors, location: null });
                }}
                placeholder="Enter Location"
                className={`w-full px-4 py-3 bg-slate-50 border ${errors.location ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946] focus:bg-white'} rounded-xl font-semibold outline-none transition-colors`}
              />
              {errors.location && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.location}</p>}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Map 
              </label>
              <input
                type="url"
                value={formData.mapLink}
                onChange={(e) => setFormData({ ...formData, mapLink: e.target.value })}
                placeholder="Enter Map Link"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:bg-white focus:border-[#E63946] outline-none transition-colors"
              />
            </div>
          </div>

          {/* 8. Start Date & Time, 9. End Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                Start Date & Time *
              </label>
              <input
                type="datetime-local"
                value={formData.startDateTime}
                onChange={(e) => {
                  setFormData({ ...formData, startDateTime: e.target.value });
                  if (errors.startDateTime) setErrors({ ...errors, startDateTime: null });
                }}
                className={`w-full px-4 py-3 bg-slate-50 border ${errors.startDateTime ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946]'} rounded-xl font-semibold outline-none text-slate-800 transition-colors`}
              />
              {errors.startDateTime && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.startDateTime}</p>}
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                End Date & Time *
              </label>
              <input
                type="datetime-local"
                value={formData.endDateTime}
                onChange={(e) => {
                  setFormData({ ...formData, endDateTime: e.target.value });
                  if (errors.endDateTime) setErrors({ ...errors, endDateTime: null });
                }}
                className={`w-full px-4 py-3 bg-slate-50 border ${errors.endDateTime ? 'border-red-500 bg-red-50/20' : 'border-slate-200 focus:border-[#E63946]'} rounded-xl font-semibold outline-none text-slate-800 transition-colors`}
              />
              {errors.endDateTime && <p className="text-xs font-semibold text-[#E63946] mt-1">{errors.endDateTime}</p>}
            </div>
          </div>

          {/* 10. Status */}
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold focus:border-[#E63946] outline-none transition-colors text-slate-800"
            >
              <option value="Active">Active</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          {/* 11. Cover Image (Small size) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                Cover Image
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
                  src={formData.banner || 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=500&auto=format&fit=crop&q=60'}
                  alt="Cover Preview"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=500&auto=format&fit=crop&q=60';
                  }}
                />
              </div>

              {/* Upload Controls / Input */}
              <div className="flex-1">
                {useUrlInput ? (
                  <input
                    type="url"
                    value={formData.banner}
                    onChange={(e) => setFormData({ ...formData, banner: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold focus:border-[#E63946] outline-none"
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => coverFileInputRef.current?.click()}
                      className="px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 rounded-xl text-xs font-bold shadow-xs flex items-center gap-2 transition-colors"
                    >
                      <UploadCloud className="w-4 h-4 text-[#E63946]" />
                      <span>Upload Image</span>
                    </button>
                  </div>
                )}
                <input
                  ref={coverFileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => setFormData({ ...formData, banner: reader.result });
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="hidden"
                />
              </div>
            </div>
          </div>

          {/* 12. Photo upload (Multi Photo) */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                Photo Upload 
              </label>
              <button
                type="button"
                onClick={() => multiFileInputRef.current?.click()}
                className="text-xs text-[#E63946] hover:underline font-bold flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                <span>Add Photos</span>
              </button>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
              {formData.gallery.length === 0 ? (
                <div
                  onClick={() => multiFileInputRef.current?.click()}
                  className="border-2 border-dashed border-slate-300 hover:border-[#E63946] hover:bg-white rounded-xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2"
                >
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-[#E63946]">
                    <UploadCloud className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold text-slate-700">Click to upload multiple campaign event photos</p>
                  <p className="text-[11px] text-slate-400 font-medium">Select multiple image files at once</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {formData.gallery.map((photo, idx) => (
                    <div key={idx} className="relative group w-full h-24 rounded-xl overflow-hidden border border-slate-300 bg-white">
                      <img src={photo} alt={`Event ${idx + 1}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeGalleryPhoto(idx)}
                        className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-lg opacity-90 hover:opacity-100 transition-opacity shadow-sm"
                        title="Remove photo"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}

                  <button
                    type="button"
                    onClick={() => multiFileInputRef.current?.click()}
                    className="w-full h-24 rounded-xl border-2 border-dashed border-slate-300 hover:border-[#E63946] hover:bg-white flex flex-col items-center justify-center gap-1 text-slate-500 hover:text-[#E63946] transition-all"
                  >
                    <Plus className="w-5 h-5" />
                    <span className="text-[11px] font-bold">Add More</span>
                  </button>
                </div>
              )}

              <input
                ref={multiFileInputRef}
                type="file"
                multiple
                accept="image/*"
                onChange={handleMultiFileUpload}
                className="hidden"
              />
            </div>
          </div>

          {/* Form Controls */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate('/campaigns')}
              className="px-5 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#E63946] hover:bg-[#d62839] text-white rounded-xl font-bold shadow-md shadow-[#E63946]/30 flex items-center gap-2 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{isEditMode ? 'Save Changes' : 'Publish Campaign'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
