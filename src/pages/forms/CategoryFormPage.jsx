import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ImageUploader } from '../../components/common/ImageUploader';
import { ArrowLeft, Save, Tag } from 'lucide-react';

export const CategoryFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { categories, addCategory, editCategory } = useApp();

  const isEditMode = Boolean(id);
  const existingCat = isEditMode ? categories.find(c => c.id === id) : null;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=500&auto=format&fit=crop&q=60',
    status: 'Active'
  });

  useEffect(() => {
    if (isEditMode && existingCat) {
      setFormData({
        name: existingCat.name || '',
        description: existingCat.description || '',
        image: existingCat.image || '',
        status: existingCat.status || 'Active'
      });
    }
  }, [id, existingCat, isEditMode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;

    if (isEditMode && existingCat) {
      editCategory({ ...existingCat, ...formData });
    } else {
      addCategory(formData);
    }
    navigate('/categories');
  };

  return (
    <div className="w-full space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/categories"
            className="p-2 text-slate-500 hover:text-slate-900 bg-white border border-slate-200 rounded-xl transition-all shadow-xs"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <Tag className="w-6 h-6 text-[#E63946]" />
              <span>{isEditMode ? 'Edit Category' : 'Create New Category'}</span>
            </h2>
            <p className="text-xs font-semibold text-slate-500">
              {isEditMode ? `Editing Category #${id}` : 'Add a new cause category to group charity projects.'}
            </p>
          </div>
        </div>
      </div>

      {/* Form Card */}
      <div className="brand-card p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Category Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Health Care, Education Support, Flood Relief"
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:bg-white focus:border-[#E63946] outline-none transition-colors"
            />
          </div>


          <ImageUploader
            label="Category Cover Image"
            value={formData.image}
            onChange={(img) => setFormData({ ...formData, image: img })}
          />

          <div>
            <label className="block text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              Visibility Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold focus:border-[#E63946] outline-none transition-colors text-slate-800"
            >
              <option value="Active">Active (Visible on Mobile App)</option>
              <option value="Inactive">Inactive (Hidden from Mobile App)</option>
            </select>
          </div>

          {/* Form Controls */}
          <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate('/categories')}
              className="px-5 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-100 transition-colors text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#E63946] hover:bg-[#d62839] text-white rounded-xl font-bold text-sm shadow-md shadow-[#E63946]/30 flex items-center gap-2 transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{isEditMode ? 'Save Changes' : 'Create Category'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
