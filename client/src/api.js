// client/src/api.js
import { API_URL } from './config';

/** Uniwersalny wrapper na fetch z JSON + cookies */
async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    credentials: 'include',
    ...options,
  });

  if (!res.ok) {
    let msg = 'Request failed';
    try {
      const data = await res.json();
      msg = data?.message || msg;
    } catch { /* brak JSON */ }
    throw new Error(msg);
  }

  const ct = res.headers.get('content-type') || '';
  return ct.includes('application/json') ? res.json() : res.text();
}

/* ===================== AUTH ===================== */

export async function me() {
  try {
    const data = await request('/auth/user');
    return data?.user ?? null;
  } catch {
    return null; // gdy 401/brak sesji
  }
}

export function login(payload) {
  return request('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export function logout() {
  // backend zwraca 204 – nie parsujemy JSON
  return fetch(`${API_URL}/auth/logout`, {
    method: 'DELETE',
    credentials: 'include',
  });
}

export function registerUser({ login, password, avatar }) {
  const fd = new FormData();
  fd.append('login', login);
  fd.append('password', password);
  if (avatar) fd.append('avatar', avatar);

  return request('/auth/register', {
    method: 'POST',
    body: fd,
  });
}

/* ====================== ADS ====================== */

export function getAds() {
  return request('/api/ads');
}

export function getAd(id) {
  return request(`/api/ads/${encodeURIComponent(id)}`);
}

export function createAd({ title, price, location, content, image }) {
  const fd = new FormData();
  if (title) fd.append('title', title);
  if (price != null) fd.append('price', price);
  if (location) fd.append('location', location);
  if (content) fd.append('content', content);
  if (image) fd.append('image', image); // nazwa pola pliku jak w backendzie

  return request('/api/ads', { method: 'POST', body: fd });
}

export function updateAd(id, payload = {}) {
  const fd = new FormData();
  Object.entries(payload).forEach(([k, v]) => {
    if (v !== undefined && v !== null) fd.append(k, v);
  });

  return request(`/api/ads/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: fd,
  });
}

export function deleteAd(id) {
  return request(`/api/ads/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
