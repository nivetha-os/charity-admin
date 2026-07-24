import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';

export const RolesPermissionsPage = () => {
  const navigate = useNavigate();
  const { roles, deleteRole } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRoles = roles.filter((role) =>
    (role.name || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Roles & Permissions
          </h2>
          <p className="text-sm font-semibold text-slate-500">
            Define system roles and manage module access permissions.
          </p>
        </div>

        <button
          onClick={() => navigate('/roles/new')}
          className="px-4 py-2.5 bg-[#E63946] hover:bg-[#d62839] text-white rounded-xl font-bold text-sm shadow-md transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Role</span>
        </button>
      </div>

      {/* Search Bar & Total Roles Card */}
      <div className="brand-card p-4 flex items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:border-[#E63946] outline-none"
          />
        </div>

        <div className="text-sm font-extrabold text-slate-700 shrink-0">
          Total Roles: <span className="text-[#E63946]">{filteredRoles.length}</span>
        </div>
      </div>

      {/* Roles Table */}
      <div className="brand-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-3.5 px-6 rounded-l-xl w-24">S.NO</th>
                <th className="py-3.5 px-6">ROLE NAME</th>
                <th className="py-3.5 px-6 text-center">STATUS</th>
                <th className="py-3.5 px-6 text-right rounded-r-xl w-32">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm font-medium">
              {filteredRoles.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-500 font-semibold">
                    No roles found matching search filter.
                  </td>
                </tr>
              ) : (
                filteredRoles.map((role, idx) => (
                  <tr
                    key={role.id || idx}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="py-4 px-6 font-bold text-slate-600">{idx + 1}</td>
                    <td className="py-4 px-6 font-extrabold text-slate-900">
                      {role.name}
                    </td>
                    <td className="py-4 px-6 text-center">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold inline-block ${
                          role.status === 'Inactive'
                            ? 'bg-rose-100 text-rose-700 border border-rose-200'
                            : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                        }`}
                      >
                        {role.status || 'Active'}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button
                          onClick={() => navigate(`/roles/edit/${role.id}`)}
                          className="p-1.5 text-slate-600 hover:text-[#E63946] hover:bg-slate-100 rounded-lg transition-colors"
                          title="Edit Role & Permissions"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteRole(role.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Delete Role"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
