import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Building2,
  Calendar,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  Shield,
  User,
  X,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import { api } from '../utils/api';

const TOKEN_STORAGE_KEY = 'ls_admin_token';

const formatDateTime = (iso) => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function AdminPreviewPage() {
  const [token, setToken] = useState(() => window.sessionStorage.getItem(TOKEN_STORAGE_KEY) || '');
  const [adminUser, setAdminUser] = useState(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [activeTab, setActiveTab] = useState('appointments');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const [appointments, setAppointments] = useState([]);
  const [contactEnquiries, setContactEnquiries] = useState([]);
  const [campEnquiries, setCampEnquiries] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);

  const handleLogout = useCallback(() => {
    window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken('');
    setAdminUser(null);
    setAppointments([]);
    setContactEnquiries([]);
    setCampEnquiries([]);
    setSelectedRecord(null);
  }, []);

  const loadDashboardData = useCallback(
    async (jwtToken) => {
      setRefreshing(true);
      try {
        const [meRes, apptsRes, contactRes, campRes] = await Promise.all([
          api.getAdminMe(jwtToken),
          api.getAdminAppointments(jwtToken),
          api.getAdminContactEnquiries(jwtToken),
          api.getAdminCampEnquiries(jwtToken),
        ]);
        setAdminUser(meRes.user || null);
        setAppointments(apptsRes.appointments || []);
        setContactEnquiries(contactRes.enquiries || []);
        setCampEnquiries(campRes.enquiries || []);
      } catch (err) {
        if (/401|expired|invalid|required/i.test(err.message || '')) {
          handleLogout();
        }
        throw err;
      } finally {
        setRefreshing(false);
      }
    },
    [handleLogout]
  );

  useEffect(() => {
    if (token) {
      loadDashboardData(token).catch(() => {});
    }
  }, [token, loadDashboardData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (!username.trim() || !password) {
      setAuthError('Please enter both username and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.adminLogin({ username: username.trim(), password });
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, res.token);
      setToken(res.token);
      setAdminUser(res.user || null);
      setPassword('');
      await loadDashboardData(res.token);
    } catch (err) {
      setAuthError(err.message || 'Unable to sign in. Please verify your username and password.');
    } finally {
      setLoading(false);
    }
  };

  const handleAppointmentStatus = async (id, nextStatus) => {
    await api.updateAppointmentStatus(token, id, nextStatus);
    setAppointments((prev) =>
      prev.map((item) => (item._id === id ? { ...item, status: nextStatus } : item))
    );
    if (selectedRecord?.data?._id === id) {
      setSelectedRecord((prev) => ({ ...prev, data: { ...prev.data, status: nextStatus } }));
    }
  };

  const handleContactStatus = async (id, nextStatus) => {
    await api.updateContactEnquiryStatus(token, id, nextStatus);
    setContactEnquiries((prev) =>
      prev.map((item) => (item._id === id ? { ...item, status: nextStatus } : item))
    );
    if (selectedRecord?.data?._id === id) {
      setSelectedRecord((prev) => ({ ...prev, data: { ...prev.data, status: nextStatus } }));
    }
  };

  const handleCampStatus = async (id, nextStatus) => {
    await api.updateCampEnquiryStatus(token, id, nextStatus);
    setCampEnquiries((prev) =>
      prev.map((item) => (item._id === id ? { ...item, status: nextStatus } : item))
    );
    if (selectedRecord?.data?._id === id) {
      setSelectedRecord((prev) => ({ ...prev, data: { ...prev.data, status: nextStatus } }));
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setStatusFilter('all');
    setSearchQuery('');
  };

  const filteredAppointments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return appointments.filter((item) => {
      const statusOk = statusFilter === 'all' || item.status === statusFilter;
      const searchOk =
        !q ||
        item.name?.toLowerCase().includes(q) ||
        item.phone?.toLowerCase().includes(q) ||
        item.serviceRequired?.toLowerCase().includes(q) ||
        item.message?.toLowerCase().includes(q);
      return statusOk && searchOk;
    });
  }, [appointments, searchQuery, statusFilter]);

  const filteredContacts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return contactEnquiries.filter((item) => {
      const statusOk = statusFilter === 'all' || item.status === statusFilter;
      const searchOk =
        !q ||
        item.name?.toLowerCase().includes(q) ||
        item.phone?.toLowerCase().includes(q) ||
        item.email?.toLowerCase().includes(q) ||
        item.subject?.toLowerCase().includes(q) ||
        item.message?.toLowerCase().includes(q);
      return statusOk && searchOk;
    });
  }, [contactEnquiries, searchQuery, statusFilter]);

  const filteredCamps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return campEnquiries.filter((item) => {
      const statusOk = statusFilter === 'all' || item.status === statusFilter;
      const searchOk =
        !q ||
        item.organisationName?.toLowerCase().includes(q) ||
        item.contactPerson?.toLowerCase().includes(q) ||
        item.phone?.toLowerCase().includes(q) ||
        item.location?.toLowerCase().includes(q) ||
        item.notes?.toLowerCase().includes(q);
      return statusOk && searchOk;
    });
  }, [campEnquiries, searchQuery, statusFilter]);

  const statusOptions =
    activeTab === 'appointments'
      ? ['pending', 'confirmed', 'completed', 'cancelled']
      : activeTab === 'contact'
      ? ['new', 'reviewed', 'resolved']
      : ['new', 'scheduled', 'completed', 'archived'];

  return (
    <>
      <SEO
        title="Admin Portal — Appointments & Enquiries"
        description="Restricted administrative console for viewing and managing patient appointments, general enquiries, and community eye-camp requests."
      />

      <section className="bg-surface-grey min-h-[78vh] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {!token ? (
            <div className="mx-auto max-w-md rounded-editorial border border-surface-muted bg-white p-8 sm:p-9 shadow-editorial">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy text-white">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h1 className="mt-5 font-display text-2xl font-bold text-navy">
                Admin Access Portal
              </h1>
              <p className="mt-2 text-sm text-ink-secondary leading-relaxed">
                Enter your administrator username and password to view patient appointment requests
                and enquiry details.
              </p>

              {authError && (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800"
                >
                  {authError}
                </div>
              )}

              <form onSubmit={handleLogin} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="admin-username"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    Username
                  </label>
                  <div className="relative">
                    <User
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                      aria-hidden="true"
                    />
                    <input
                      id="admin-username"
                      type="text"
                      autoComplete="username"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Enter admin username"
                      className="w-full rounded-xl border border-surface-muted bg-surface-grey/50 py-3 pl-10 pr-4 text-sm text-ink focus:bg-white focus:border-royal focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="admin-password"
                    className="block text-xs font-semibold text-navy mb-1.5"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                      aria-hidden="true"
                    />
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className="w-full rounded-xl border border-surface-muted bg-surface-grey/50 py-3 pl-10 pr-11 text-sm text-ink focus:bg-white focus:border-royal focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-navy"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-white hover:bg-royal transition disabled:opacity-60"
                >
                  {loading ? 'Verifying Credentials...' : 'Sign In to Admin Portal'}
                </button>
              </form>

              <div className="mt-6 rounded-xl bg-sky-tint/70 border border-sky-border p-4 text-xs text-ink-secondary">
                <span className="font-semibold text-navy flex items-center gap-1.5 mb-1">
                  <Shield className="h-3.5 w-3.5 text-royal" aria-hidden="true" />
                  Protected Clinic Route
                </span>
                Restricted to authorised clinic and optical store staff.
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-royal">
                    Signed in as {adminUser?.name || adminUser?.username || 'Administrator'}
                  </p>
                  <h1 className="font-display text-3xl font-extrabold text-navy">
                    Appointments &amp; Enquiries Console
                  </h1>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => loadDashboardData(token)}
                    disabled={refreshing}
                    className="inline-flex items-center gap-2 rounded-full border border-surface-muted bg-white px-4 py-2.5 text-xs font-semibold text-navy hover:bg-sky-tint transition disabled:opacity-60"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${refreshing ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-2 rounded-full border border-navy/20 bg-white px-5 py-2.5 text-xs font-semibold text-navy hover:bg-surface-grey"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Sign Out
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => handleTabChange('appointments')}
                  className={`text-left rounded-2xl border p-6 transition ${
                    activeTab === 'appointments'
                      ? 'border-royal bg-white shadow-card'
                      : 'border-surface-muted bg-white/80 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Calendar className="h-5 w-5 text-royal" aria-hidden="true" />
                    <span className="rounded-full bg-sky-tint px-2.5 py-0.5 text-[11px] font-semibold text-royal">
                      {appointments.filter((a) => a.status === 'pending').length} pending
                    </span>
                  </div>
                  <p className="mt-3 text-2xl font-display font-extrabold text-navy">
                    {appointments.length}
                  </p>
                  <p className="text-xs text-ink-secondary">Appointment Requests</p>
                </button>

                <button
                  type="button"
                  onClick={() => handleTabChange('contact')}
                  className={`text-left rounded-2xl border p-6 transition ${
                    activeTab === 'contact'
                      ? 'border-royal bg-white shadow-card'
                      : 'border-surface-muted bg-white/80 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <MessageSquare className="h-5 w-5 text-royal" aria-hidden="true" />
                    <span className="rounded-full bg-sky-tint px-2.5 py-0.5 text-[11px] font-semibold text-royal">
                      {contactEnquiries.filter((e) => e.status === 'new').length} new
                    </span>
                  </div>
                  <p className="mt-3 text-2xl font-display font-extrabold text-navy">
                    {contactEnquiries.length}
                  </p>
                  <p className="text-xs text-ink-secondary">General Contact Enquiries</p>
                </button>

                <button
                  type="button"
                  onClick={() => handleTabChange('camps')}
                  className={`text-left rounded-2xl border p-6 transition ${
                    activeTab === 'camps'
                      ? 'border-royal bg-white shadow-card'
                      : 'border-surface-muted bg-white/80 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Building2 className="h-5 w-5 text-royal" aria-hidden="true" />
                    <span className="rounded-full bg-sky-tint px-2.5 py-0.5 text-[11px] font-semibold text-royal">
                      {campEnquiries.filter((c) => c.status === 'new').length} new
                    </span>
                  </div>
                  <p className="mt-3 text-2xl font-display font-extrabold text-navy">
                    {campEnquiries.length}
                  </p>
                  <p className="text-xs text-ink-secondary">Eye-Camp Organisation Enquiries</p>
                </button>
              </div>

              <div className="rounded-editorial border border-surface-muted bg-white p-5 sm:p-6 space-y-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-surface-muted pb-4">
                  <div className="flex flex-wrap gap-2" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'appointments'}
                      onClick={() => handleTabChange('appointments')}
                      className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                        activeTab === 'appointments'
                          ? 'bg-navy text-white'
                          : 'bg-surface-grey text-ink-secondary hover:text-navy'
                      }`}
                    >
                      Appointments ({appointments.length})
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'contact'}
                      onClick={() => handleTabChange('contact')}
                      className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                        activeTab === 'contact'
                          ? 'bg-navy text-white'
                          : 'bg-surface-grey text-ink-secondary hover:text-navy'
                      }`}
                    >
                      General Enquiries ({contactEnquiries.length})
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === 'camps'}
                      onClick={() => handleTabChange('camps')}
                      className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                        activeTab === 'camps'
                          ? 'bg-navy text-white'
                          : 'bg-surface-grey text-ink-secondary hover:text-navy'
                      }`}
                    >
                      Eye-Camp Enquiries ({campEnquiries.length})
                    </button>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative">
                      <Search
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search name, phone, notes..."
                        className="w-full sm:w-64 rounded-full border border-surface-muted bg-surface-grey/60 py-2 pl-9 pr-4 text-xs sm:text-sm focus:bg-white focus:border-royal focus:outline-none"
                      />
                    </div>
                    <select
                      aria-label="Filter by status"
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="rounded-full border border-surface-muted bg-surface-grey/60 px-4 py-2 text-xs sm:text-sm font-medium text-navy focus:bg-white focus:border-royal focus:outline-none"
                    >
                      <option value="all">All Statuses</option>
                      {statusOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt.charAt(0).toUpperCase() + opt.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {activeTab === 'appointments' && (
                  <>
                    {filteredAppointments.length === 0 ? (
                      <p className="py-8 text-center text-sm text-ink-muted">
                        No matching appointment requests found.
                      </p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead className="border-b border-surface-muted text-xs uppercase text-ink-muted">
                            <tr>
                              <th className="py-3 pr-4">Patient</th>
                              <th className="py-3 pr-4">Phone</th>
                              <th className="py-3 pr-4">Preferred Date</th>
                              <th className="py-3 pr-4">Service</th>
                              <th className="py-3 pr-4">Message</th>
                              <th className="py-3 pr-4">Status</th>
                              <th className="py-3 text-right">Details</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-surface-muted">
                            {filteredAppointments.map((appt) => (
                              <tr key={appt._id} className="hover:bg-surface-grey/40">
                                <td className="py-3.5 pr-4 font-semibold text-navy">{appt.name}</td>
                                <td className="py-3.5 pr-4 whitespace-nowrap">
                                  <a
                                    href={`tel:${appt.phone}`}
                                    className="inline-flex items-center gap-1 text-royal hover:underline"
                                  >
                                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                                    {appt.phone}
                                  </a>
                                </td>
                                <td className="py-3.5 pr-4 whitespace-nowrap">
                                  {appt.preferredDate}
                                </td>
                                <td className="py-3.5 pr-4">{appt.serviceRequired}</td>
                                <td className="py-3.5 pr-4 max-w-[200px] truncate text-xs text-ink-secondary">
                                  {appt.message || '—'}
                                </td>
                                <td className="py-3.5 pr-4">
                                  <select
                                    value={appt.status}
                                    onChange={(e) =>
                                      handleAppointmentStatus(appt._id, e.target.value)
                                    }
                                    className="rounded-lg border border-surface-muted bg-surface-grey px-2.5 py-1 text-xs font-semibold text-navy"
                                  >
                                    <option value="pending">Pending</option>
                                    <option value="confirmed">Confirmed</option>
                                    <option value="completed">Completed</option>
                                    <option value="cancelled">Cancelled</option>
                                  </select>
                                </td>
                                <td className="py-3.5 text-right">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setSelectedRecord({ type: 'appointment', data: appt })
                                    }
                                    className="text-xs font-semibold text-royal hover:text-navy"
                                  >
                                    View
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </>
                )}

                {activeTab === 'contact' && (
                  <>
                    {filteredContacts.length === 0 ? (
                      <p className="py-8 text-center text-sm text-ink-muted">
                        No matching general enquiries found.
                      </p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead className="border-b border-surface-muted text-xs uppercase text-ink-muted">
                            <tr>
                              <th className="py-3 pr-4">Name</th>
                              <th className="py-3 pr-4">Phone</th>
                              <th className="py-3 pr-4">Subject</th>
                              <th className="py-3 pr-4">Message</th>
                              <th className="py-3 pr-4">Received</th>
                              <th className="py-3 pr-4">Status</th>
                              <th className="py-3 text-right">Details</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-surface-muted">
                            {filteredContacts.map((item) => (
                              <tr key={item._id} className="hover:bg-surface-grey/40">
                                <td className="py-3.5 pr-4 font-semibold text-navy">{item.name}</td>
                                <td className="py-3.5 pr-4 whitespace-nowrap">
                                  <a
                                    href={`tel:${item.phone}`}
                                    className="inline-flex items-center gap-1 text-royal hover:underline"
                                  >
                                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                                    {item.phone}
                                  </a>
                                </td>
                                <td className="py-3.5 pr-4">{item.subject || 'General Enquiry'}</td>
                                <td className="py-3.5 pr-4 max-w-[220px] truncate text-xs text-ink-secondary">
                                  {item.message}
                                </td>
                                <td className="py-3.5 pr-4 whitespace-nowrap text-xs text-ink-muted">
                                  {formatDateTime(item.createdAt)}
                                </td>
                                <td className="py-3.5 pr-4">
                                  <select
                                    value={item.status}
                                    onChange={(e) => handleContactStatus(item._id, e.target.value)}
                                    className="rounded-lg border border-surface-muted bg-surface-grey px-2.5 py-1 text-xs font-semibold text-navy"
                                  >
                                    <option value="new">New</option>
                                    <option value="reviewed">Reviewed</option>
                                    <option value="resolved">Resolved</option>
                                  </select>
                                </td>
                                <td className="py-3.5 text-right">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setSelectedRecord({ type: 'contact', data: item })
                                    }
                                    className="text-xs font-semibold text-royal hover:text-navy"
                                  >
                                    View
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </>
                )}

                {activeTab === 'camps' && (
                  <>
                    {filteredCamps.length === 0 ? (
                      <p className="py-8 text-center text-sm text-ink-muted">
                        No matching eye-camp enquiries found.
                      </p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                          <thead className="border-b border-surface-muted text-xs uppercase text-ink-muted">
                            <tr>
                              <th className="py-3 pr-4">Organisation</th>
                              <th className="py-3 pr-4">Contact Person</th>
                              <th className="py-3 pr-4">Phone</th>
                              <th className="py-3 pr-4">Location</th>
                              <th className="py-3 pr-4">Timeframe</th>
                              <th className="py-3 pr-4">Status</th>
                              <th className="py-3 text-right">Details</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-surface-muted">
                            {filteredCamps.map((item) => (
                              <tr key={item._id} className="hover:bg-surface-grey/40">
                                <td className="py-3.5 pr-4">
                                  <p className="font-semibold text-navy">{item.organisationName}</p>
                                  <p className="text-xs text-ink-muted">{item.organisationType}</p>
                                </td>
                                <td className="py-3.5 pr-4">{item.contactPerson}</td>
                                <td className="py-3.5 pr-4 whitespace-nowrap">
                                  <a
                                    href={`tel:${item.phone}`}
                                    className="inline-flex items-center gap-1 text-royal hover:underline"
                                  >
                                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                                    {item.phone}
                                  </a>
                                </td>
                                <td className="py-3.5 pr-4">{item.location}</td>
                                <td className="py-3.5 pr-4 text-xs text-ink-secondary">
                                  {item.preferredMonth || '—'}
                                </td>
                                <td className="py-3.5 pr-4">
                                  <select
                                    value={item.status}
                                    onChange={(e) => handleCampStatus(item._id, e.target.value)}
                                    className="rounded-lg border border-surface-muted bg-surface-grey px-2.5 py-1 text-xs font-semibold text-navy"
                                  >
                                    <option value="new">New</option>
                                    <option value="scheduled">Scheduled</option>
                                    <option value="completed">Completed</option>
                                    <option value="archived">Archived</option>
                                  </select>
                                </td>
                                <td className="py-3.5 text-right">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedRecord({ type: 'camp', data: item })}
                                    className="text-xs font-semibold text-royal hover:text-navy"
                                  >
                                    View
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {selectedRecord && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="record-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedRecord(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-editorial bg-white p-7 shadow-editorial space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedRecord(null)}
              aria-label="Close record details"
              className="absolute right-4 top-4 rounded-full border border-surface-muted p-1.5 text-navy hover:bg-surface-grey"
            >
              <X className="h-4 w-4" />
            </button>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-royal">
                {selectedRecord.type === 'appointment'
                  ? 'Appointment Request Details'
                  : selectedRecord.type === 'contact'
                  ? 'General Enquiry Details'
                  : 'Community Eye-Camp Enquiry Details'}
              </p>
              <h2 id="record-detail-title" className="mt-1 font-display text-2xl font-bold text-navy">
                {selectedRecord.type === 'camp'
                  ? selectedRecord.data.organisationName
                  : selectedRecord.data.name}
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                Submitted: {formatDateTime(selectedRecord.data.createdAt)}
              </p>
            </div>

            <dl className="grid grid-cols-1 gap-3 rounded-2xl bg-surface-grey p-4 text-sm sm:grid-cols-2">
              {selectedRecord.type === 'appointment' && (
                <>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">Phone</dt>
                    <dd className="font-medium text-navy">{selectedRecord.data.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">Preferred Date</dt>
                    <dd className="font-medium text-navy">{selectedRecord.data.preferredDate}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold text-ink-muted">Service Required</dt>
                    <dd className="font-medium text-navy">{selectedRecord.data.serviceRequired}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold text-ink-muted">Patient Message</dt>
                    <dd className="mt-0.5 text-ink-secondary">
                      {selectedRecord.data.message || 'No additional message provided.'}
                    </dd>
                  </div>
                </>
              )}

              {selectedRecord.type === 'contact' && (
                <>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">Phone</dt>
                    <dd className="font-medium text-navy">{selectedRecord.data.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">Email</dt>
                    <dd className="font-medium text-navy">
                      {selectedRecord.data.email || 'Not provided'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold text-ink-muted">Subject</dt>
                    <dd className="font-medium text-navy">{selectedRecord.data.subject}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold text-ink-muted">Message</dt>
                    <dd className="mt-0.5 text-ink-secondary whitespace-pre-wrap">
                      {selectedRecord.data.message}
                    </dd>
                  </div>
                </>
              )}

              {selectedRecord.type === 'camp' && (
                <>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">Contact Person</dt>
                    <dd className="font-medium text-navy">{selectedRecord.data.contactPerson}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">Phone</dt>
                    <dd className="font-medium text-navy">{selectedRecord.data.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">Organisation Type</dt>
                    <dd className="font-medium text-navy">{selectedRecord.data.organisationType}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">Location / City</dt>
                    <dd className="font-medium text-navy">{selectedRecord.data.location}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">Preferred Month</dt>
                    <dd className="font-medium text-navy">
                      {selectedRecord.data.preferredMonth || '—'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-ink-muted">Participants</dt>
                    <dd className="font-medium text-navy">
                      {selectedRecord.data.estimatedParticipants || '—'}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs font-semibold text-ink-muted">Notes</dt>
                    <dd className="mt-0.5 text-ink-secondary">
                      {selectedRecord.data.notes || 'No extra notes provided.'}
                    </dd>
                  </div>
                </>
              )}
            </dl>

            <div className="flex items-center justify-end gap-3 pt-2">
              <a
                href={`tel:${selectedRecord.data.phone}`}
                className="inline-flex items-center gap-2 rounded-full bg-royal px-5 py-2.5 text-xs font-semibold text-white hover:bg-royal-hover"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Call {selectedRecord.data.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
