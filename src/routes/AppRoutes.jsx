import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
import { PublicRoute } from './PublicRoute';
import { AdminLayout } from '../components/layout/AdminLayout';

// Main Pages
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { CategoryPage } from '../pages/CategoryPage';
import { CampaignPage } from '../pages/CampaignPage';
import { ProjectPage } from '../pages/ProjectPage';
import { RequestPage } from '../pages/RequestPage';
import { UserPage } from '../pages/UserPage';
import { TransactionPage } from '../pages/TransactionPage';
import { ReportsPage } from '../pages/ReportsPage';
import { RolesPermissionsPage } from '../pages/RolesPermissionsPage';
import { NotFoundPage } from '../pages/NotFoundPage';

// Standalone Form Pages
import { CategoryFormPage } from '../pages/forms/CategoryFormPage';
import { CampaignFormPage } from '../pages/forms/CampaignFormPage';
import { ProjectFormPage } from '../pages/forms/ProjectFormPage';
import { RequestFormPage } from '../pages/forms/RequestFormPage';
import { UserFormPage } from '../pages/forms/UserFormPage';
import { AdminUserFormPage } from '../pages/forms/AdminUserFormPage';
import { RoleFormPage } from '../pages/forms/RoleFormPage';

// Standalone Detail Pages
import { CampaignDetailPage } from '../pages/details/CampaignDetailPage';
import { ProjectDetailPage } from '../pages/details/ProjectDetailPage';
import { RequestDetailPage } from '../pages/details/RequestDetailPage';
import { UserProfilePage } from '../pages/details/UserProfilePage';
import { TransactionReceiptPage } from '../pages/details/TransactionReceiptPage';

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        {/* Protected Admin Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            {/* Dashboard */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />

            {/* Category Module & Form Routes */}
            <Route path="/categories" element={<CategoryPage />} />
            <Route path="/categories/new" element={<CategoryFormPage />} />
            <Route path="/categories/edit/:id" element={<CategoryFormPage />} />

            {/* Campaign Module, Form & Detail Routes */}
            <Route path="/campaigns" element={<CampaignPage />} />
            <Route path="/campaigns/new" element={<CampaignFormPage />} />
            <Route path="/campaigns/edit/:id" element={<CampaignFormPage />} />
            <Route path="/campaigns/:id" element={<CampaignDetailPage />} />

            {/* Project Module, Form & Detail Routes */}
            <Route path="/projects" element={<ProjectPage />} />
            <Route path="/projects/new" element={<ProjectFormPage />} />
            <Route path="/projects/edit/:id" element={<ProjectFormPage />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />

            {/* Request Module, Form & Detail Routes */}
            <Route path="/requests" element={<RequestPage />} />
            <Route path="/requests/new" element={<RequestFormPage />} />
            <Route path="/requests/edit/:id" element={<RequestFormPage />} />
            <Route path="/requests/:id" element={<RequestDetailPage />} />

            {/* User Module, Form & Detail Routes */}
            <Route path="/users" element={<UserPage />} />
            <Route path="/users/new" element={<UserFormPage />} />
            <Route path="/users/edit/:id" element={<UserFormPage />} />
            <Route path="/users/:id" element={<UserProfilePage />} />

            {/* Transaction Module & Detail/Receipt Route */}
            <Route path="/transactions" element={<TransactionPage />} />
            <Route path="/transactions/:id" element={<TransactionReceiptPage />} />

            {/* Reports Module */}
            <Route path="/reports" element={<ReportsPage />} />

            {/* Roles & Permissions Module & Form Routes */}
            <Route path="/roles" element={<RolesPermissionsPage />} />
            <Route path="/roles/admins/new" element={<AdminUserFormPage />} />
            <Route path="/roles/admins/edit/:id" element={<AdminUserFormPage />} />
            <Route path="/roles/new" element={<RoleFormPage />} />
            <Route path="/roles/edit/:id" element={<RoleFormPage />} />

            {/* 404 Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
