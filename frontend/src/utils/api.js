const rawBase = (import.meta.env.VITE_API_BASE_URL || '/api').trim().replace(/\/+$/, '');
const API_BASE =
  rawBase.startsWith('http') && !rawBase.endsWith('/api') ? `${rawBase}/api` : rawBase;

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }
  return data;
}

export const api = {
  getHealth: () => request('/health'),
  getProducts: (params = {}) => {
    const query = new URLSearchParams();
    if (params.category && params.category !== 'All') query.set('category', params.category);
    if (params.search) query.set('search', params.search);
    if (params.featured) query.set('featured', 'true');
    const qs = query.toString();
    return request(`/products${qs ? `?${qs}` : ''}`);
  },
  submitAppointment: (payload) =>
    request('/appointments', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  submitContactEnquiry: (payload) =>
    request('/enquiries/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  submitCampEnquiry: (payload) =>
    request('/enquiries/camps', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  adminLogin: (credentials) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
  getAdminMe: (token) =>
    request('/auth/me', {
      headers: { Authorization: `Bearer ${token}` },
    }),
  getAdminAppointments: (token) =>
    request('/appointments', {
      headers: { Authorization: `Bearer ${token}` },
    }),
  updateAppointmentStatus: (token, id, status) =>
    request(`/appointments/${id}/status`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    }),
  getAdminContactEnquiries: (token) =>
    request('/enquiries/contact', {
      headers: { Authorization: `Bearer ${token}` },
    }),
  updateContactEnquiryStatus: (token, id, status) =>
    request(`/enquiries/contact/${id}/status`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    }),
  getAdminCampEnquiries: (token) =>
    request('/enquiries/camps', {
      headers: { Authorization: `Bearer ${token}` },
    }),
  updateCampEnquiryStatus: (token, id, status) =>
    request(`/enquiries/camps/${id}/status`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    }),
};
