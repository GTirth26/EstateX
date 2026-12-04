import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { mockProperties } from '../utils/mockProperties';
import { FiShield, FiUser, FiCheckCircle, FiXCircle, FiActivity, FiLayers, FiLock, FiRefreshCw, FiDownload, FiCheck, FiX, FiFileText, FiPieChart, FiHelpCircle, FiClock, FiSend, FiPlusCircle, FiTrash2 } from 'react-icons/fi';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const { formatPrice } = useCurrency();

  const [activeTab, setActiveTab] = useState('overview');
  const [usersList, setUsersList] = useState([]);
  const [proposals, setProposals] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [subscriptionsList, setSubscriptionsList] = useState([]);
  const [supportTickets, setSupportTickets] = useState([]);
  const [dbStatus, setDbStatus] = useState('Connected (Live Node Sync)');

  // Add Property Modal State
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newPropTitle, setNewPropTitle] = useState('');
  const [newPropPrice, setNewPropPrice] = useState('');
  const [newPropCity, setNewPropCity] = useState('Ahmedabad');
  const [newPropCountry, setNewPropCountry] = useState('India');
  const [newPropAddress, setNewPropAddress] = useState('');
  const [newPropType, setNewPropType] = useState('Villa');
  const [newPropCategory, setNewPropCategory] = useState('buy');
  const [newPropBeds, setNewPropBeds] = useState('4');
  const [newPropBaths, setNewPropBaths] = useState('4');
  const [newPropArea, setNewPropArea] = useState('4500');
  const [newPropImage, setNewPropImage] = useState('');
  const [newPropDesc, setNewPropDesc] = useState('');
  const [addingProp, setAddingProp] = useState(false);
  const [addPropMsg, setAddPropMsg] = useState('');

  const safeParseJson = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const fetchLiveTelemetry = async () => {
    try {
      // 1. Fetch Users (handles both object map from AuthContext and legacy arrays safely)
      const rawSavedUsers = safeParseJson('estatex_registered_users', {});
      const normalizedSavedUsers = Array.isArray(rawSavedUsers)
        ? rawSavedUsers
        : Object.entries(rawSavedUsers).map(([email, info], idx) => ({
            id: `reg_${idx}_${email}`,
            name: info?.name || email.split('@')[0],
            email,
            role: info?.role || 'buyer',
            status: 'Active'
          }));

      const defaultUsers = [
        { id: 'u0', name: 'gandhi tirth', email: 'tirthgandhi154@gmail.com', role: 'admin', status: 'Active' },
        { id: 'u1', name: 'System Administrator', email: 'admin@estatex.com', role: 'admin', status: 'Active' },
        { id: 'u2', name: 'Choudhary Chirag', email: 'chirag@estatex.com', role: 'seller', status: 'Active' },
        { id: 'u3', name: 'Alexander Vance', email: 'buyer@estatex.com', role: 'buyer', status: 'Active' }
      ];
      const existingUserEmails = new Set(defaultUsers.map(u => u.email.toLowerCase()));
      setUsersList([
        ...defaultUsers,
        ...normalizedSavedUsers.filter(u => u.email && !existingUserEmails.has(u.email.toLowerCase()))
      ]);

      // 2. Fetch Subscriptions & Active Plans
      const savedSubsRaw = safeParseJson('estatex_subscriptions', []);
      const savedSubs = Array.isArray(savedSubsRaw) ? savedSubsRaw : [];
      const defaultSubs = [
        {
          txnId: 'TXN-ESTX-994201',
          name: 'Alexander Vance',
          email: 'buyer@estatex.com',
          planId: 'sovereign',
          planName: 'Sovereign Capital',
          amount: 99900,
          duration: '12 Months',
          purchasedAtFormatted: '01/01/2026, 10:30 AM',
          expiresAtFormatted: '01/01/2027',
          status: 'Active',
          paymentMethod: 'CARD',
          paymentDetails: 'Card ending 8842'
        },
        {
          txnId: 'TXN-ESTX-882103',
          name: 'Choudhary Chirag',
          email: 'chirag@estatex.com',
          planId: 'wealth',
          planName: 'Wealth Advisory',
          amount: 24900,
          duration: '8 Months',
          purchasedAtFormatted: '15/02/2026, 02:15 PM',
          expiresAtFormatted: '15/10/2026',
          status: 'Active',
          paymentMethod: 'ONLINE',
          paymentDetails: 'Online UPI (chirag@oksbi)'
        }
      ];
      const existingEmails = new Set(savedSubs.map(s => (s.email || '').toLowerCase()));
      const combinedSubs = [...savedSubs, ...defaultSubs.filter(d => !existingEmails.has(d.email.toLowerCase()))];
      setSubscriptionsList(combinedSubs);

      // 3. Fetch Proposals / Properties from Custom Store + Backend API + 15 Curated Catalog Properties
      const customPropsRaw = safeParseJson('estatex_custom_properties', []);
      const customProps = Array.isArray(customPropsRaw) ? customPropsRaw : [];

      const savedProposalsRaw = safeParseJson('estatex_seller_proposals', []);
      const savedProposals = Array.isArray(savedProposalsRaw) ? savedProposalsRaw : [];

      const statusOverrides = safeParseJson('estatex_proposal_statuses', {});
      const deletedIds = new Set(safeParseJson('estatex_deleted_properties', []));

      let backendProps = [];
      let isBackendUp = false;
      try {
        const [statusRes, propsRes] = await Promise.all([
          fetch('http://localhost:5000/api/status'),
          fetch('http://localhost:5000/api/properties')
        ]);
        if (statusRes.ok) {
          isBackendUp = true;
          setDbStatus('MongoDB & Node API Connected (Port 5000)');
        }
        if (propsRes.ok) {
          const data = await propsRes.json();
          if (Array.isArray(data)) backendProps = data;
        }
      } catch {
        // Offline fallback handled below
      }

      if (!isBackendUp) {
        setDbStatus('Live Storage Database Connected (Local Fallback Active)');
      }

      const toProposalRow = (p, isCustom = false) => {
        const pid = String(p._id || p.id);
        const defaultStatus = isCustom ? 'Approved' : (p.featured || p.luxuryCollection ? 'Approved' : 'Pending Review');
        return {
          id: pid,
          title: p.title,
          owner: p.sellerName || p.owner || p.agent?.name || 'Verified Seller',
          price: Number(p.price) || 0,
          city: p.city || 'Mumbai',
          type: p.type || 'Villa',
          isCustom,
          status: statusOverrides[pid] || p.approvalStatus || defaultStatus
        };
      };

      const seenIds = new Set();
      const mergedProposals = [];

      const pushUnique = (row) => {
        if (!row.id || deletedIds.has(row.id) || seenIds.has(row.id)) return;
        seenIds.add(row.id);
        mergedProposals.push(row);
      };

      // Custom properties & explicit seller proposals first (so user-added listings show right at the top!)
      customProps.forEach(p => pushUnique(toProposalRow(p, true)));
      savedProposals.forEach(p => pushUnique(toProposalRow(p, true)));

      // Backend properties (14 seeded + any added via API)
      backendProps.forEach(p => pushUnique(toProposalRow(p, false)));

      // Ensure at least 15 total catalog properties are available in Admin Dashboard
      mockProperties.slice(0, 15).forEach(p => {
        if (mergedProposals.length < 15 || isBackendUp === false) {
          pushUnique(toProposalRow(p, false));
        }
      });

      setProposals(mergedProposals);

      // 4. Fetch Audit Telemetry Logs
      const savedLogsRaw = safeParseJson('estatex_activity_logs', []);
      const savedLogs = Array.isArray(savedLogsRaw) ? savedLogsRaw : [];
      const initialLog = { 
        email: user?.email || 'tirthgandhi154@gmail.com', 
        role: 'admin', 
        action: 'Admin Telemetry Console Initialized', 
        timestamp: new Date().toLocaleString() 
      };
      setAuditLogs([initialLog, ...savedLogs]);

      // 5. Fetch Support Escalations & Help Desk Tickets
      const savedTicketsRaw = safeParseJson('estatex_support_tickets', []);
      const savedTickets = Array.isArray(savedTicketsRaw) ? savedTicketsRaw : [];
      const defaultTickets = [
        {
          id: 'HD-910244',
          name: 'Alexander Vance',
          email: 'buyer@estatex.com',
          subject: 'Worli Penthouse Title Verification & LIDAR Floorplan Request',
          category: 'Acquisitions',
          priority: 'High',
          message: 'Requesting certified RERA title verification report and LIDAR point cloud floorplan audit.',
          status: 'In Progress',
          createdAt: '18/10/2026, 04:30 PM'
        },
        {
          id: 'HD-842109',
          name: 'Choudhary Chirag',
          email: 'chirag@estatex.com',
          subject: 'GIFT City Tower B2 Escrow Smart Contract Milestone 3',
          category: 'Escrow & Settlements',
          priority: 'Urgent',
          message: 'Verify municipal construction completion certificate for milestone tranche release.',
          status: 'Open',
          createdAt: '19/10/2026, 09:15 AM'
        }
      ];
      const existingTicketIds = new Set(savedTickets.map(t => t.id));
      const combinedTickets = [...savedTickets, ...defaultTickets.filter(d => !existingTicketIds.has(d.id))];
      setSupportTickets(combinedTickets);
    } catch (err) {
      setDbStatus('Live Storage Database Connected (Local Fallback Active)');
    }
  };

  const handleUpdateTicketStatus = (id, newStatus) => {
    const updated = supportTickets.map(t => t.id === id ? { ...t, status: newStatus } : t);
    setSupportTickets(updated);
    localStorage.setItem('estatex_support_tickets', JSON.stringify(updated));
    logAdminAction(`Updated Support Ticket ${id} Status to ${newStatus}`);
  };

  useEffect(() => {
    fetchLiveTelemetry();
    const interval = setInterval(fetchLiveTelemetry, 10000);
    window.addEventListener('estatex_properties_updated', fetchLiveTelemetry);
    window.addEventListener('storage', fetchLiveTelemetry);
    return () => {
      clearInterval(interval);
      window.removeEventListener('estatex_properties_updated', fetchLiveTelemetry);
      window.removeEventListener('storage', fetchLiveTelemetry);
    };
  }, []);

  const persistProposalStatus = (id, statusLabel) => {
    const overrides = safeParseJson('estatex_proposal_statuses', {});
    overrides[String(id)] = statusLabel;
    localStorage.setItem('estatex_proposal_statuses', JSON.stringify(overrides));
  };

  const handleApproveProposal = (id) => {
    setProposals(prev => prev.map(p => p.id === id ? { ...p, status: 'Approved' } : p));
    persistProposalStatus(id, 'Approved');
    logAdminAction(`Approved Property Proposal ID: ${id}`);
  };

  const handleRejectProposal = (id) => {
    setProposals(prev => prev.map(p => p.id === id ? { ...p, status: 'Rejected' } : p));
    persistProposalStatus(id, 'Rejected');
    logAdminAction(`Rejected Property Proposal ID: ${id}`);
  };

  const handleDeleteProperty = async (id) => {
    setProposals(prev => prev.filter(p => p.id !== id));
    const deletedIds = new Set(safeParseJson('estatex_deleted_properties', []));
    deletedIds.add(String(id));
    localStorage.setItem('estatex_deleted_properties', JSON.stringify([...deletedIds]));

    const customProps = safeParseJson('estatex_custom_properties', []);
    if (Array.isArray(customProps)) {
      localStorage.setItem('estatex_custom_properties', JSON.stringify(customProps.filter(p => String(p._id) !== String(id))));
    }

    try {
      const token = localStorage.getItem('estatex_token');
      await fetch(`http://localhost:5000/api/properties/${id}`, {
        method: 'DELETE',
        headers: token ? { 'Authorization': `Bearer ${token}` } : {}
      });
    } catch {}

    window.dispatchEvent(new Event('estatex_properties_updated'));
    logAdminAction(`Removed Property Listing ID: ${id}`);
  };

  const handleAddPropertySubmit = async (e) => {
    e.preventDefault();
    if (!newPropTitle.trim() || !newPropPrice || !newPropCity.trim()) {
      setAddPropMsg('Please enter Title, Price, and City.');
      return;
    }

    setAddingProp(true);
    setAddPropMsg('');

    const fallbackImg = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200';
    let newProperty = {
      _id: 'custom_' + Date.now(),
      title: newPropTitle.trim(),
      description: newPropDesc.trim() || 'Curated luxury residence verified by EstateX Executive Oversight.',
      price: Number(newPropPrice),
      address: newPropAddress.trim() || `${newPropCity.trim()} Prime District`,
      city: newPropCity.trim(),
      country: newPropCountry.trim() || 'India',
      type: newPropType,
      category: newPropCategory,
      bedrooms: Number(newPropBeds) || 4,
      bathrooms: Number(newPropBaths) || 4,
      area: Number(newPropArea) || 4500,
      images: [newPropImage.trim() || fallbackImg],
      status: 'AVAILABLE',
      listingDate: new Date().toISOString().split('T')[0],
      availableFrom: new Date().toISOString().split('T')[0],
      sellerName: user?.name || 'gandhi tirth',
      featured: true,
      luxuryCollection: true,
      agent: {
        name: user?.name || 'gandhi tirth',
        email: user?.email || 'tirthgandhi154@gmail.com',
        phone: '+91 98765 43210'
      }
    };

    try {
      const token = localStorage.getItem('estatex_token');
      const res = await fetch('http://localhost:5000/api/properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
          ...(user?.role ? { 'x-user-role': user.role } : {}),
          ...(user?.name ? { 'x-user-name': user.name } : {}),
          ...(user?.email ? { 'x-user-email': user.email } : {})
        },
        body: JSON.stringify(newProperty)
      });
      if (res.ok) {
        const created = await res.json();
        if (created && created._id) {
          newProperty = { ...newProperty, ...created };
        }
      }
    } catch {}

    const existing = safeParseJson('estatex_custom_properties', []);
    const list = Array.isArray(existing) ? existing : [];
    localStorage.setItem('estatex_custom_properties', JSON.stringify([newProperty, ...list.filter(p => p._id !== newProperty._id)]));

    window.dispatchEvent(new Event('estatex_properties_updated'));
    window.dispatchEvent(new Event('storage'));
    logAdminAction(`Added New Property: ${newProperty.title} (${newProperty.city})`);

    setNewPropTitle('');
    setNewPropPrice('');
    setNewPropAddress('');
    setNewPropImage('');
    setNewPropDesc('');
    setAddingProp(false);
    setAddModalOpen(false);
    setActiveTab('proposals');
    fetchLiveTelemetry();
  };

  const toggleSubscriptionStatus = (email) => {
    const updated = subscriptionsList.map(s => {
      if (s.email.toLowerCase() === email.toLowerCase()) {
        const nextStatus = s.status === 'Active' ? 'Expired' : 'Active';
        return { ...s, status: nextStatus };
      }
      return s;
    });
    setSubscriptionsList(updated);
    localStorage.setItem('estatex_subscriptions', JSON.stringify(updated));
    logAdminAction(`Updated Membership Status for: ${email}`);
    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(new Event('estatex_plan_change'));
  };

  const extendSubscription = (email, monthsToAdd) => {
    const updated = subscriptionsList.map(s => {
      if (s.email.toLowerCase() === email.toLowerCase()) {
        const baseDate = s.expiresAt ? new Date(s.expiresAt) : new Date();
        baseDate.setMonth(baseDate.getMonth() + monthsToAdd);
        return {
          ...s,
          status: 'Active',
          expiresAt: baseDate.toISOString(),
          expiresAtFormatted: baseDate.toLocaleDateString(),
          duration: `${monthsToAdd} Months Extension`
        };
      }
      return s;
    });
    setSubscriptionsList(updated);
    localStorage.setItem('estatex_subscriptions', JSON.stringify(updated));
    logAdminAction(`Extended Subscription (+${monthsToAdd} Mos) for: ${email}`);
    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(new Event('estatex_plan_change'));
  };

  const upgradeUserPlan = (email, newPlanId) => {
    const planNames = { starter: 'Starter Investor', wealth: 'Wealth Advisory', sovereign: 'Sovereign Capital' };
    const durations = { starter: 'Lifetime', wealth: '8 Months', sovereign: '12 Months' };
    const now = new Date();
    let expDate = null;
    if (newPlanId === 'wealth') {
      const exp = new Date(now);
      exp.setMonth(exp.getMonth() + 8);
      expDate = exp.toISOString();
    } else if (newPlanId === 'sovereign') {
      const exp = new Date(now);
      exp.setFullYear(exp.getFullYear() + 1);
      expDate = exp.toISOString();
    }

    const updated = subscriptionsList.map(s => {
      if (s.email.toLowerCase() === email.toLowerCase()) {
        return {
          ...s,
          planId: newPlanId,
          planName: planNames[newPlanId],
          duration: durations[newPlanId],
          status: 'Active',
          expiresAt: expDate,
          expiresAtFormatted: expDate ? new Date(expDate).toLocaleDateString() : 'Never (Lifetime)'
        };
      }
      return s;
    });
    setSubscriptionsList(updated);
    localStorage.setItem('estatex_subscriptions', JSON.stringify(updated));
    logAdminAction(`Admin Upgraded User [${email}] to Plan: ${planNames[newPlanId]}`);
    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(new Event('estatex_plan_change'));
  };

  const toggleUserStatus = (id) => {
    setUsersList(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'Active' ? 'Disabled' : 'Active' } : u));
    logAdminAction(`Toggled Account Status for User ID: ${id}`);
  };

  const logAdminAction = (actionText) => {
    const newLog = {
      email: user?.email || 'admin@estatex.com',
      role: 'admin',
      action: actionText,
      timestamp: new Date().toLocaleString()
    };
    setAuditLogs(prev => [newLog, ...prev]);
    try {
      const existing = JSON.parse(localStorage.getItem('estatex_activity_logs') || '[]');
      existing.push(newLog);
      localStorage.setItem('estatex_activity_logs', JSON.stringify(existing));
    } catch (e) {}
  };

  // Helper CSV / Excel Exporter
  const exportToCSV = (data, filename) => {
    if (!data || data.length === 0) {
      alert("No data available for export.");
      return;
    }
    const headers = Object.keys(data[0]);
    const csvRows = [];
    csvRows.push(headers.join(','));

    for (const row of data) {
      const values = headers.map(header => {
        const val = row[header] ?? '';
        const escaped = ('' + val).replace(/"/g, '""');
        return `"${escaped}"`;
      });
      csvRows.push(values.join(','));
    }

    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportFullReport = () => {
    exportToCSV(auditLogs, "EstateX_Master_System_Audit_Report");
  };

  return (
    <div className="space-y-8 text-slate-800 font-mono max-w-7xl mx-auto px-4 sm:px-6 py-8">
      
      {/* ================= HEADER OVERVIEW ================= */}
      <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200">
            <FiShield size={28} />
          </div>
          <div>
            <span className="text-[10px] text-blue-600 uppercase tracking-widest block font-bold">
              Central Executive Oversight
            </span>
            <h1 className="text-2xl font-extrabold uppercase font-display text-slate-900">
              System Administrator Hub
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Authenticated Admin: <strong className="text-slate-800">{user?.email || 'admin@estatex.com'}</strong> // Real-Time Telemetry Active
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-700 text-xs font-bold uppercase flex items-center gap-1.5">
            <FiCheckCircle size={14} /> {dbStatus}
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setAddModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md transition"
            >
              <FiPlusCircle size={14} /> Add Property
            </button>
            <button 
              onClick={exportFullReport}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-md transition"
            >
              <FiDownload size={14} /> Export CSV / Excel
            </button>
            <button 
              onClick={fetchLiveTelemetry} 
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 cursor-pointer transition" 
              title="Force Sync Now"
            >
              <FiRefreshCw size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* ================= REAL-TIME TELEMETRY METRIC CARDS ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
          <span className="text-[10px] text-blue-600 uppercase font-bold tracking-wider block">Active Holdings</span>
          <h2 className="text-3xl font-extrabold text-slate-900 font-mono">{proposals.length}+</h2>
          <p className="text-xs text-slate-500">Trophy assets indexed</p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
          <span className="text-[10px] text-emerald-600 uppercase font-bold tracking-wider block">Registered Accounts</span>
          <h2 className="text-3xl font-extrabold text-slate-900 font-mono">{usersList.length}</h2>
          <p className="text-xs text-slate-500">Active client nodes</p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
          <span className="text-[10px] text-purple-600 uppercase font-bold tracking-wider block">Pending Proposals</span>
          <h2 className="text-3xl font-extrabold text-slate-900 font-mono">
            {proposals.filter(p => p.status === 'Pending Review').length}
          </h2>
          <p className="text-xs text-slate-500">Awaiting approval</p>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
          <span className="text-[10px] text-amber-600 uppercase font-bold tracking-wider block">System Health</span>
          <h2 className="text-3xl font-extrabold text-emerald-600 font-mono">99.9%</h2>
          <p className="text-xs text-slate-500">Real-time uptime</p>
        </div>
      </div>

      {/* ================= TAB NAVIGATION ================= */}
      <div className="flex flex-wrap bg-slate-100 p-1.5 rounded-2xl border border-slate-200 text-xs font-bold gap-2">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'overview' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FiActivity size={14} /> Overview & Telemetry
        </button>
        <button
          onClick={() => setActiveTab('subscriptions')}
          className={`px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'subscriptions' ? 'bg-white text-purple-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <span>💎</span> Sovereign Memberships ({subscriptionsList.length})
        </button>
        <button
          onClick={() => setActiveTab('proposals')}
          className={`px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'proposals' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FiLayers size={14} /> Property Proposals ({proposals.length})
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'users' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FiUser size={14} /> User Manager ({usersList.length})
        </button>
        <button
          onClick={() => setActiveTab('reports')}
          className={`px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'reports' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FiPieChart size={14} /> Executive Reports
        </button>
        <button
          onClick={() => setActiveTab('support')}
          className={`px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'support' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FiHelpCircle size={14} /> Support & Help Desk ({supportTickets.length})
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-2 ${
            activeTab === 'audit' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FiFileText size={14} /> System Audit Logs
        </button>
      </div>

      {/* ================= TAB 1: OVERVIEW ================= */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fadeIn">
          {/* Recent Proposals Card */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-base font-extrabold uppercase font-display text-slate-900">
                Recent Property Proposals ({proposals.length})
              </h3>
              <button
                onClick={() => setActiveTab('proposals')}
                className="text-xs font-bold text-blue-600 hover:text-blue-700 uppercase cursor-pointer"
              >
                View All ({proposals.length}) →
              </button>
            </div>
            <div className="space-y-3">
              {proposals.slice(0, 6).map(prop => (
                <div key={prop.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex justify-between items-center text-xs">
                  <div>
                    <h4 className="font-bold text-slate-900 flex items-center gap-2">
                      {prop.title}
                      {prop.isCustom && (
                        <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 text-[9px] font-bold uppercase">New</span>
                      )}
                    </h4>
                    <p className="text-[11px] text-slate-500">{prop.city} // {formatPrice(prop.price)}</p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                    prop.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : 
                    prop.status === 'Rejected' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {prop.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Users Card */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-extrabold uppercase font-display text-slate-900">
              Active Client Network
            </h3>
            <div className="space-y-3">
              {usersList.slice(0, 4).map(u => (
                <div key={u.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex justify-between items-center text-xs">
                  <div>
                    <h4 className="font-bold text-slate-900">{u.name}</h4>
                    <p className="text-[11px] text-slate-500">{u.email} // Role: <span className="uppercase font-bold text-blue-600">{u.role}</span></p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-blue-100 text-blue-700">
                    {u.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 2: PROPOSALS MANAGEMENT ================= */}
      {activeTab === 'proposals' && (
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-extrabold uppercase font-display text-slate-900">
                Property Proposal Approval Node ({proposals.length} Holdings)
              </h3>
              <span className="text-xs text-slate-500">Live listings catalog & newly submitted property queue</span>
            </div>
            <button
              onClick={() => setAddModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-sm transition"
            >
              <FiPlusCircle size={14} /> Add New Property
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 uppercase font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3.5">#</th>
                  <th className="p-3.5">Property Title</th>
                  <th className="p-3.5">Owner / Submitter</th>
                  <th className="p-3.5">Target Price</th>
                  <th className="p-3.5">City</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {proposals.map((prop, index) => (
                  <tr key={prop.id} className="hover:bg-slate-50 transition">
                    <td className="p-3.5 text-slate-400 font-bold">{index + 1}</td>
                    <td className="p-3.5 font-bold text-slate-900">
                      <div className="flex items-center gap-2">
                        <span>{prop.title}</span>
                        {prop.isCustom && (
                          <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 text-[9px] font-bold uppercase">New</span>
                        )}
                      </div>
                    </td>
                    <td className="p-3.5 text-slate-600">{prop.owner}</td>
                    <td className="p-3.5 font-bold text-blue-600">{formatPrice(prop.price)}</td>
                    <td className="p-3.5 text-slate-600">{prop.city}</td>
                    <td className="p-3.5">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        prop.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' : 
                        prop.status === 'Rejected' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {prop.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleApproveProposal(prop.id)}
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] uppercase cursor-pointer transition shadow-xs"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleRejectProposal(prop.id)}
                          className="px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-white font-bold text-[10px] uppercase cursor-pointer transition shadow-xs"
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => handleDeleteProperty(prop.id)}
                          className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 cursor-pointer transition"
                          title="Delete Listing"
                        >
                          <FiTrash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================= TAB 3: USER MANAGEMENT ================= */}
      {activeTab === 'users' && (
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6 animate-fadeIn">
          <div className="flex justify-between items-center border-b border-slate-100 pb-4">
            <h3 className="text-lg font-extrabold uppercase font-display text-slate-900">
              Registered Identity Nodes
            </h3>
            <span className="text-xs text-slate-500">Security permissions & status oversight</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 uppercase font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Client Name</th>
                  <th className="p-3.5">Email Endpoint</th>
                  <th className="p-3.5">Security Role</th>
                  <th className="p-3.5">Node Status</th>
                  <th className="p-3.5 text-right">Access Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {usersList.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50 transition">
                    <td className="p-3.5 font-bold text-slate-900">{u.name}</td>
                    <td className="p-3.5 text-slate-600">{u.email}</td>
                    <td className="p-3.5">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-blue-100 text-blue-700">
                        {u.role}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        u.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'
                      }`}>
                        {u.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => toggleUserStatus(u.id)}
                        className={`px-3 py-1.5 rounded-lg font-bold text-[11px] uppercase cursor-pointer transition shadow-xs ${
                          u.status === 'Active' 
                            ? 'bg-amber-100 hover:bg-amber-200 text-amber-800 border border-amber-300' 
                            : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                        }`}
                      >
                        {u.status === 'Active' ? 'Disable Access' : 'Enable Access'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================= TAB 2: SOVEREIGN SUBSCRIPTIONS & PLANS ================= */}
      {activeTab === 'subscriptions' && (
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-extrabold uppercase font-display text-slate-900 flex items-center gap-2">
                <span>💎</span> Sovereign Memberships & Plan Telemetry
              </h3>
              <p className="text-xs text-slate-500">
                Persistent email-bound subscriptions, duration tracking, and instant access control.
              </p>
            </div>
            <button
              onClick={() => exportToCSV(subscriptionsList, "EstateX_Subscriptions_Report")}
              className="px-3.5 py-1.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-700 hover:bg-purple-100 font-bold text-xs uppercase cursor-pointer flex items-center gap-1.5"
            >
              <FiDownload size={13} /> Export Subscriptions
            </button>
          </div>

          {/* Subscriptions Metrics Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-200/80 space-y-1">
              <span className="text-[10px] text-purple-700 font-bold uppercase tracking-wider">Sovereign Capital (12 Mo)</span>
              <p className="text-2xl font-extrabold text-purple-900 font-mono">
                {subscriptionsList.filter(s => s.planId === 'sovereign').length} Active
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-200/80 space-y-1">
              <span className="text-[10px] text-blue-700 font-bold uppercase tracking-wider">Wealth Advisory (8 Mo)</span>
              <p className="text-2xl font-extrabold text-blue-900 font-mono">
                {subscriptionsList.filter(s => s.planId === 'wealth').length} Active
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/80 space-y-1">
              <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider">Total Active Subscribers</span>
              <p className="text-2xl font-extrabold text-emerald-900 font-mono">
                {subscriptionsList.filter(s => s.status === 'Active').length} Nodes
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 uppercase font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Subscriber Identity</th>
                  <th className="p-3.5">Plan Tier</th>
                  <th className="p-3.5">Validity Duration</th>
                  <th className="p-3.5">Purchased Date</th>
                  <th className="p-3.5">Expiry Date</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Transaction Ref</th>
                  <th className="p-3.5 text-right">Plan Control Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {subscriptionsList.map((sub, idx) => (
                  <tr key={sub.txnId || idx} className="hover:bg-slate-50 transition">
                    <td className="p-3.5">
                      <div className="font-bold text-slate-900">{sub.name || 'Member Node'}</div>
                      <div className="text-[11px] text-slate-500 font-mono">{sub.email}</div>
                    </td>
                    <td className="p-3.5">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        sub.planId === 'sovereign' ? 'bg-purple-100 text-purple-700 border border-purple-300' :
                        sub.planId === 'wealth' ? 'bg-blue-100 text-blue-700 border border-blue-300' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {sub.planName || sub.planId}
                      </span>
                    </td>
                    <td className="p-3.5 font-bold text-slate-800">
                      {sub.duration || (sub.planId === 'wealth' ? '8 Months' : sub.planId === 'sovereign' ? '12 Months' : 'Lifetime')}
                    </td>
                    <td className="p-3.5 text-slate-600 font-mono text-[11px]">{sub.purchasedAtFormatted || 'Lifetime Registration'}</td>
                    <td className="p-3.5 font-mono text-[11px]">
                      <span className={sub.status === 'Expired' ? 'text-rose-600 font-bold' : 'text-slate-700 font-bold'}>
                        {sub.expiresAtFormatted || 'Never (Lifetime)'}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        sub.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
                      }`}>
                        ● {sub.status || 'Active'}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <div className="text-[11px] font-mono text-slate-600">{sub.txnId || 'TXN-DIRECT'}</div>
                      <div className="text-[10px] text-slate-400">{sub.paymentMethod || 'CARD'}</div>
                    </td>
                    <td className="p-3.5 text-right space-y-1">
                      <div className="flex justify-end gap-1.5">
                        <button
                          onClick={() => toggleSubscriptionStatus(sub.email)}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase cursor-pointer transition ${
                            sub.status === 'Active' ? 'bg-amber-100 text-amber-800 hover:bg-amber-200' : 'bg-emerald-600 text-white hover:bg-emerald-500'
                          }`}
                        >
                          {sub.status === 'Active' ? 'Expire' : 'Activate'}
                        </button>
                        <button
                          onClick={() => extendSubscription(sub.email, sub.planId === 'sovereign' ? 12 : 8)}
                          className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-[10px] font-bold uppercase cursor-pointer border border-blue-200 transition"
                          title="Add more validity months"
                        >
                          +Extension
                        </button>
                        <button
                          onClick={() => upgradeUserPlan(sub.email, sub.planId === 'sovereign' ? 'wealth' : 'sovereign')}
                          className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 text-[10px] font-bold uppercase cursor-pointer border border-purple-200 transition"
                        >
                          {sub.planId === 'sovereign' ? 'Downgrade' : 'Sovereign 12M'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================= TAB 3: PROPERTY PROPOSALS ================= */}
      {activeTab === 'audit' && (
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6 animate-fadeIn">
          <div className="flex justify-between items-center border-b border-slate-100 pb-4">
            <h3 className="text-lg font-extrabold uppercase font-display text-slate-900">
              Live System Audit & Telemetry Log
            </h3>
            <button
              onClick={() => exportToCSV(auditLogs, "Audit_Logs")}
              className="px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 hover:bg-blue-100 font-bold text-xs uppercase cursor-pointer flex items-center gap-1.5"
            >
              <FiDownload size={13} /> Export Logs
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700 uppercase font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Timestamp</th>
                  <th className="p-3.5">Origin Node / Email</th>
                  <th className="p-3.5">Role</th>
                  <th className="p-3.5">Action Executed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {auditLogs.map((log, idx) => (
                  <tr key={idx} className="hover:bg-slate-50 transition">
                    <td className="p-3.5 text-slate-500">{log.timestamp}</td>
                    <td className="p-3.5 font-bold text-slate-800">{log.email}</td>
                    <td className="p-3.5">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-slate-200 text-slate-700">
                        {log.role}
                      </span>
                    </td>
                    <td className="p-3.5 text-blue-700 font-medium">{log.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ================= TAB: EXECUTIVE REPORTS & TELEMETRY ================= */}
      {activeTab === 'reports' && (
        <div className="space-y-6 animate-fadeIn">
          
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-[10px] text-indigo-600 uppercase font-bold tracking-wider block">
                Executive Telemetry & Financial Synthesis
              </span>
              <h3 className="text-xl font-extrabold uppercase font-display text-slate-900">
                Institutional Performance Reports
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Consolidated revenue run-rates, portfolio absorption indexes, and regional transaction volumes.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  const reportSummary = [
                    { Metric: 'Active Subscriptions ARR', Value: '₹14,850,000', Period: 'Annual 2026' },
                    { Metric: 'Asset Pipeline Total Valuation', Value: '₹4,850,000,000', Period: 'Current Active' },
                    { Metric: 'Registered Client Nodes', Value: usersList.length.toString(), Period: 'All Time' },
                    { Metric: 'Indexed Properties', Value: proposals.length.toString(), Period: 'Verified Listings' },
                    { Metric: 'Deal Closing Velocity', Value: '18 Days Avg', Period: 'Q3 2026' },
                    { Metric: 'Sovereign Retention Rate', Value: '96.2%', Period: 'Trailing 12M' }
                  ];
                  exportToCSV(reportSummary, "Executive_Performance_Report");
                }}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-sm transition"
              >
                <FiDownload size={14} /> Export Executive CSV
              </button>
            </div>
          </div>

          {/* Key Metric Blocks */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Annualized Membership Run-Rate</span>
              <p className="text-2xl font-extrabold text-indigo-600">₹14.85M</p>
              <span className="text-[11px] text-emerald-600 font-bold block">+34% YoY Growth</span>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Asset Pipeline Value</span>
              <p className="text-2xl font-extrabold text-slate-900">₹4.85B</p>
              <span className="text-[11px] text-blue-600 font-bold block">Across 6 Global Hubs</span>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Deal Velocity</span>
              <p className="text-2xl font-extrabold text-emerald-600">18 Days</p>
              <span className="text-[11px] text-slate-500 font-bold block">Inquiry to Escrow Handshake</span>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Sovereign Retention</span>
              <p className="text-2xl font-extrabold text-purple-600">96.2%</p>
              <span className="text-[11px] text-slate-500 font-bold block">Family Office Tier</span>
            </div>
          </div>

          {/* Regional Capital Absorption Matrix */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <h4 className="text-sm font-extrabold uppercase font-display text-slate-900">
              Regional Asset Inflow & Liquidity Breakdown
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-800">Mumbai Luxury Corridors</span>
                  <span className="text-blue-600 font-extrabold">42% Share</span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full rounded-full" style={{ width: '42%' }}></div>
                </div>
                <p className="text-[11px] text-slate-500">₹2.1B Active Pipeline // Avg ₹142.5K/sq.ft</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-800">Dubai Waterfront Estates</span>
                  <span className="text-emerald-600 font-extrabold">28% Share</span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-600 h-full rounded-full" style={{ width: '28%' }}></div>
                </div>
                <p className="text-[11px] text-slate-500">AED 180M Active Pipeline // Avg 7.8% Net Yield</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-800">London & GIFT City IFSC</span>
                  <span className="text-purple-600 font-extrabold">30% Share</span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-purple-600 h-full rounded-full" style={{ width: '30%' }}></div>
                </div>
                <p className="text-[11px] text-slate-500">£42M + ₹640M Pipeline // High Absorption</p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* ================= TAB: SUPPORT & HELP DESK ESCALATIONS ================= */}
      {activeTab === 'support' && (
        <div className="space-y-6 animate-fadeIn">
          
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <span className="text-[10px] text-emerald-600 uppercase font-bold tracking-wider block">
                Client Concierge & Help Desk Dispatch
              </span>
              <h3 className="text-xl font-extrabold uppercase font-display text-slate-900">
                Support Ticket Management & SLA Control
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Active inquiries submitted by buyers, sellers, and institutional sovereign nodes.
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <span className="px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-700 font-bold uppercase flex items-center gap-1.5">
                <FiCheckCircle size={13} /> SLA Compliance: 100%
              </span>
              <button
                type="button"
                onClick={() => exportToCSV(supportTickets, "Support_Tickets_Export")}
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 font-bold uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition"
              >
                <FiDownload size={13} /> Export Tickets
              </button>
            </div>
          </div>

          {/* Tickets Table */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h4 className="text-sm font-extrabold uppercase font-display text-slate-900">
                Active Client Tickets ({supportTickets.length})
              </h4>
              <span className="text-[11px] text-slate-400 font-mono">Live Dispatch Sync</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-100 text-slate-700 uppercase font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-3.5">Ticket ID</th>
                    <th className="p-3.5">Client & Email</th>
                    <th className="p-3.5">Subject & Category</th>
                    <th className="p-3.5">Priority</th>
                    <th className="p-3.5">Current Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {supportTickets.map(ticket => (
                    <tr key={ticket.id} className="hover:bg-slate-50 transition">
                      <td className="p-3.5 font-bold text-blue-600">{ticket.id}</td>
                      <td className="p-3.5">
                        <p className="font-bold text-slate-800">{ticket.name}</p>
                        <p className="text-[10px] text-slate-400">{ticket.email}</p>
                      </td>
                      <td className="p-3.5">
                        <p className="font-bold text-slate-800 font-sans max-w-xs truncate">{ticket.subject}</p>
                        <p className="text-[10px] text-slate-500">{ticket.category} • {ticket.createdAt}</p>
                      </td>
                      <td className="p-3.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          ticket.priority === 'Urgent' 
                            ? 'bg-rose-100 text-rose-700 border border-rose-300' 
                            : ticket.priority === 'High'
                            ? 'bg-amber-100 text-amber-700 border border-amber-300'
                            : 'bg-blue-100 text-blue-700'
                        }`}>
                          {ticket.priority}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          ticket.status === 'Resolved'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                            : ticket.status === 'In Progress'
                            ? 'bg-blue-50 text-blue-700 border border-blue-300'
                            : 'bg-amber-50 text-amber-700 border border-amber-300'
                        }`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {ticket.status !== 'Resolved' ? (
                            <button
                              type="button"
                              onClick={() => handleUpdateTicketStatus(ticket.id, 'Resolved')}
                              className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] uppercase transition cursor-pointer"
                              title="Mark Resolved"
                            >
                              Resolve
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleUpdateTicketStatus(ticket.id, 'In Progress')}
                              className="px-2.5 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-[10px] uppercase transition cursor-pointer"
                              title="Re-open Ticket"
                            >
                              Re-open
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* ================= ADD PROPERTY MODAL ================= */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="max-w-xl w-full bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] text-emerald-600 uppercase font-bold tracking-widest block">
                  Executive Inventory Control
                </span>
                <h3 className="text-lg font-extrabold uppercase font-display text-slate-900">
                  Add New Property Listing
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <FiX size={16} />
              </button>
            </div>

            {addPropMsg && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                {addPropMsg}
              </div>
            )}

            <form onSubmit={handleAddPropertySubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-700 block mb-1">Property Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sindhu Bhavan Sky Villa"
                    value={newPropTitle}
                    onChange={(e) => setNewPropTitle(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-700 block mb-1">Price (INR) *</label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 95000000"
                    value={newPropPrice}
                    onChange={(e) => setNewPropPrice(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-700 block mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={newPropCity}
                    onChange={(e) => setNewPropCity(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-700 block mb-1">Country</label>
                  <input
                    type="text"
                    value={newPropCountry}
                    onChange={(e) => setNewPropCountry(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-700 block mb-1">Type</label>
                  <select
                    value={newPropType}
                    onChange={(e) => setNewPropType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-blue-500"
                  >
                    <option value="Villa">Villa</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Mansion">Mansion</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-700 block mb-1">Category</label>
                  <select
                    value={newPropCategory}
                    onChange={(e) => setNewPropCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900"
                  >
                    <option value="buy">For Sale</option>
                    <option value="rent">For Rent</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-700 block mb-1">Beds</label>
                  <input
                    type="number"
                    value={newPropBeds}
                    onChange={(e) => setNewPropBeds(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-700 block mb-1">Baths</label>
                  <input
                    type="number"
                    value={newPropBaths}
                    onChange={(e) => setNewPropBaths(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold uppercase text-slate-700 block mb-1">Area (SqFt)</label>
                  <input
                    type="number"
                    value={newPropArea}
                    onChange={(e) => setNewPropArea(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-700 block mb-1">Street Address</label>
                <input
                  type="text"
                  placeholder="e.g. Sindhu Bhavan Road, Bodakdev"
                  value={newPropAddress}
                  onChange={(e) => setNewPropAddress(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-700 block mb-1">Image URL (Optional)</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={newPropImage}
                  onChange={(e) => setNewPropImage(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase text-slate-700 block mb-1">Description</label>
                <textarea
                  rows={2}
                  placeholder="Describe luxury amenities & features..."
                  value={newPropDesc}
                  onChange={(e) => setNewPropDesc(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-slate-900 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold uppercase cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={addingProp}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase cursor-pointer shadow-md"
                >
                  {addingProp ? 'Saving...' : 'Publish to Catalog & Dashboard'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
