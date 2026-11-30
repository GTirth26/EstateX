import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CurrencyProvider } from './contexts/CurrencyContext';
import { WishlistProvider } from './contexts/WishlistContext';

import { MainLayout } from './layouts/MainLayout';
import { DashboardLayout } from './layouts/DashboardLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AIChatWidget } from './components/AIChatWidget';
import { CookieConsent } from './components/CookieConsent';

import { Home } from './pages/Home';
import { Properties } from './pages/Properties';
import { PropertyDetails } from './pages/PropertyDetails';
import { SellProperty } from './pages/SellProperty';
import { Agents } from './pages/Agents';
import { AgentDetails } from './pages/AgentDetails';
import { AIAssistantPage } from './pages/AIAssistantPage';
import { Compare } from './pages/Compare';
import { Mortgage } from './pages/Mortgage';
import { PropertyValuation } from './pages/PropertyValuation';
import { Locations } from './pages/Locations';
import { LocationDetails } from './pages/LocationDetails';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { FAQ } from './pages/FAQ';
import { Reports } from './pages/Reports';
import { Help } from './pages/Help';
import { Pricing } from './pages/Pricing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Buy } from './pages/Buy';
import { Rent } from './pages/Rent';
import { Blog } from './pages/Blog';
import { ForgotPassword } from './pages/ForgotPassword';
import { ResetPassword } from './pages/ResetPassword';
import { VerifyEmail } from './pages/VerifyEmail';
import { Terms } from './pages/Terms';
import { Privacy } from './pages/Privacy';
import { NotFound } from './pages/NotFound';
import { SearchResults } from './pages/SearchResults';

import { UserDashboard } from './pages/UserDashboard';
import { SellerDashboard } from './pages/SellerDashboard';
import { AdminDashboard } from './pages/AdminDashboard';

export function App() {
  const routerBasename = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

  return (
    <AuthProvider>
      <CurrencyProvider>
        <WishlistProvider>
          <Router basename={routerBasename}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="buy" element={<Buy />} />
                <Route path="rent" element={<Rent />} />
                <Route path="properties" element={<Properties />} />
                <Route path="property/:id" element={<PropertyDetails />} />
                <Route path="sell" element={<SellProperty />} />
                <Route path="agents" element={<Agents />} />
                <Route path="agent/:id" element={<AgentDetails />} />
                <Route path="ai-assistant" element={<AIAssistantPage />} />
                <Route path="compare" element={<Compare />} />
                <Route path="mortgage" element={<Mortgage />} />
                <Route path="valuation" element={<PropertyValuation />} />
                <Route path="locations" element={<Locations />} />
                <Route path="locations/:city" element={<LocationDetails />} />
                <Route path="about" element={<About />} />
                <Route path="blog" element={<Blog />} />
                <Route path="contact" element={<Contact />} />
                <Route path="faq" element={<FAQ />} />
                <Route path="reports" element={<Reports />} />
                <Route path="help" element={<Help />} />
                <Route path="pricing" element={<Pricing />} />
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route path="forgot-password" element={<ForgotPassword />} />
                <Route path="reset-password" element={<ResetPassword />} />
                <Route path="verify-email" element={<VerifyEmail />} />
                <Route path="terms" element={<Terms />} />
                <Route path="privacy" element={<Privacy />} />
                <Route path="search" element={<SearchResults />} />
                <Route path="404" element={<NotFound />} />
                <Route path="*" element={<NotFound />} />
              </Route>

              {/* Direct Admin Route Shortcut */}
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

              {/* Protected User Dashboard */}
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<UserDashboard />} />
                <Route path="buyer" element={<UserDashboard />} />
                <Route path="seller" element={<SellerDashboard />} />
              </Route>

              {/* Protected Admin Dashboard */}
              <Route 
                path="/admin/dashboard" 
                element={
                  <ProtectedRoute>
                    <DashboardLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<AdminDashboard />} />
              </Route>
            </Routes>

            {/* Floating Persistent Widgets */}
            <AIChatWidget />
            <CookieConsent />
          </Router>
        </WishlistProvider>
      </CurrencyProvider>
    </AuthProvider>
  );
}

export default App;
