import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { formatDateDMY, formatDateTime12h } from '../utils/dateFormatter';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  UserPlus,
  Users,
  X,
  UserX,
  UserCheck,
  Lock,
  Unlock,
  CheckCircle2
} from 'lucide-react';

export const RolesPermissionsPage = () => {
  const navigate = useNavigate();
  const { roles, admins, deleteRole, toggleUserStatus, toggleAdminStatus, editUser, editAdmin } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  // Selected Role Modal for viewing assigned users
  const [selectedRoleForUsers, setSelectedRoleForUsers] = useState(null);

  const filteredRoles = roles.filter((role) =>
    (role.name || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleUsers = (role) => {
    if (!admins || !Array.isArray(admins)) return [];
    return admins.filter(a => a.role === role.name || a.roleId === role.id);
  };

  const getUserCount = (role) => {
    const list = getRoleUsers(role);
    return list.length > 0 ? list.length : (role.userCount || 0);
  };

  const handleToggleAdminStatus = (admin) => {
    if (toggleAdminStatus) {
      toggleAdminStatus(admin.id);
    } else if (toggleUserStatus) {
      toggleUserStatus(admin.id);
    } else if (editAdmin) {
      editAdmin({
        ...admin,
        status: admin.status === 'Active' ? 'Disabled' : 'Active'
      });
    }
  };

  return (
    <div className="space-y-6 pb-12 w-full">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Roles & Permissions
          </h2>
        </div>
      </div>

      {/* Search Bar & Total Roles Card */}
      <div className="brand-card p-4 flex items-center justify-between gap-4 w-full">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Search roles..."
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
      <div className="brand-card p-0 overflow-hidden w-full">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse table-fixed min-w-[650px]">
            <thead>
              <tr className="bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider">
                <th className="py-3.5 px-6 rounded-l-xl text-center w-[15%] align-middle whitespace-nowrap">S.NO</th>
                <th className="py-3.5 px-6 text-left w-[35%] align-middle whitespace-nowrap">ROLE NAME</th>
                <th className="py-3.5 px-6 text-center w-[25%] align-middle whitespace-nowrap">NO OF USERS</th>
                <th className="py-3.5 px-6 text-center rounded-r-xl w-[25%] align-middle whitespace-nowrap">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm font-medium">
              {filteredRoles.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-slate-500 font-semibold align-middle">
                    No roles found matching search filter.
                  </td>
                </tr>
              ) : (
                filteredRoles.map((role, idx) => {
                  const userCount = getUserCount(role);

                  return (
                    <tr
                      key={role.id || idx}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-4 px-6 text-center align-middle font-mono font-bold text-slate-500">
                        {idx + 1}
                      </td>
                      <td className="py-4 px-6 text-left align-middle font-extrabold text-slate-900">
                        {role.name}
                      </td>

                      {/* NO OF USERS as an interactive button */}
                      <td className="py-4 px-6 text-center align-middle">
                        <button
                          type="button"
                          onClick={() => setSelectedRoleForUsers(role)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-100 hover:bg-[#0F4C81] hover:text-white text-slate-800 font-black rounded-xl text-xs border border-slate-200 shadow-xs transition-all cursor-pointer"
                          title="Click to view assigned users"
                        >
                          <Users className="w-3.5 h-3.5" />
                          <span>{userCount}</span>
                        </button>
                      </td>

                      {/* ACTION Column - Perfectly Centered */}
                      <td className="py-4 px-6 text-center align-middle">
                        <div className="flex items-center justify-center gap-3">
                          <button
                            onClick={() => navigate('/roles/admins/new')}
                            className="p-2 text-slate-600 hover:text-[#0F4C81] hover:bg-slate-100 rounded-lg transition-colors"
                            title="Add Admin User"
                          >
                            <UserPlus className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => navigate(`/roles/edit/${role.id}`)}
                            className="p-2 text-slate-600 hover:text-[#E63946] hover:bg-slate-100 rounded-lg transition-colors"
                            title="Edit Role"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteRole(role.id)}
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                            title="Delete Role"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Role Users Modal Popup */}
      {selectedRoleForUsers && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden space-y-4 p-6">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-[#E63946] flex items-center justify-center font-bold">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 tracking-tight">
                    Users List — {selectedRoleForUsers.name}
                  </h3>
                 
                </div>
              </div>

              <button
                onClick={() => setSelectedRoleForUsers(null)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Users List Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-200 max-h-80 overflow-y-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white text-xs font-bold uppercase tracking-wider">
                    <th className="py-3 px-4 text-center w-14 rounded-l-xl">S.NO</th>
                    <th className="py-3 px-4">USER NAME</th>
                    <th className="py-3 px-4">EMAIL / MOBILE</th>
                    <th className="py-3 px-4 text-center">LAST LOGIN</th>
                    <th className="py-3 px-4 text-center">STATUS</th>
                    <th className="py-3 px-4 text-right rounded-r-xl">ACTION</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-semibold">
                  {getRoleUsers(selectedRoleForUsers).length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-400 font-medium">
                        No admin accounts currently assigned to this role.
                      </td>
                    </tr>
                  ) : (
                    getRoleUsers(selectedRoleForUsers).map((admin, idx) => (
                      <tr key={admin.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4 text-center font-mono font-bold text-slate-500">
                          {idx + 1}
                        </td>
                        <td className="py-3 px-4 font-bold text-slate-900">
                          {admin.name || admin.fullName}
                        </td>
                        <td className="py-3 px-4 text-slate-600">
                          <p className="font-semibold text-slate-800">{admin.email}</p>
                          <p className="text-[11px] text-slate-500 font-mono font-bold mt-0.5">{admin.mobileNumber || admin.mobile || admin.phone || 'N/A'}</p>
                        </td>
                        <td className="py-3 px-4 text-center text-[11px] text-slate-600 font-semibold whitespace-nowrap">
                          {formatDateTime12h(admin.lastLogin) || formatDateDMY(admin.assignedDate)}
                        </td>
                        <td className="py-3 px-4 text-center">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            admin.status === 'Disabled' || admin.status === 'Inactive'
                              ? 'bg-rose-100 text-rose-700 border border-rose-200'
                              : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                          }`}>
                            {admin.status || 'Active'}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleToggleAdminStatus(admin)}
                            className={`p-2 rounded-xl text-xs font-extrabold shadow-xs transition-all inline-flex items-center justify-center border ${
                              admin.status === 'Disabled' || admin.status === 'Inactive'
                                ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600'
                                : 'bg-rose-50 hover:bg-rose-100 text-rose-600 border-rose-200'
                            }`}
                            title={admin.status === 'Disabled' || admin.status === 'Inactive' ? 'Click to Enable User' : 'Click to Lock & Disable User'}
                          >
                            {admin.status === 'Disabled' || admin.status === 'Inactive' ? (
                              <Unlock className="w-4 h-4 text-white" />
                            ) : (
                              <Lock className="w-4 h-4 text-rose-600" />
                            )}
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end pt-2">
              <button
                type="button"
                onClick={() => setSelectedRoleForUsers(null)}
                className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-bold text-xs shadow-md transition-colors"
              >
                Close List
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};
