import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser, me } from '../api';

export default function Register({ onAuth }) {
  const [form, setForm] = useState({ login: '', password: '' });
  const [avatar, setAvatar] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr(''); setLoading(true);
    try {
      await registerUser({ ...form, avatar });
      const user = await me();      // pobierz zalogowanego
      onAuth?.(user);
      nav('/');
    } catch {
      setErr('Rejestracja nie powiodła się');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1 className="h1">Sign up</h1>
      <form onSubmit={onSubmit} style={{ maxWidth: 480 }}>
        <div className="card" style={{ padding: 16, display: 'grid', gap: 12 }}>
          <label>
            Login
            <input
              className="input"
              value={form.login}
              onChange={(e) => setForm({ ...form, login: e.target.value })}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              className="input"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </label>

          <label>
            Avatar (opcjonalnie)
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setAvatar(e.target.files?.[0] || null)}
            />
          </label>

          {err && <div className="muted">{err}</div>}

          <button className="btn primary" disabled={loading}>
            {loading ? 'Rejestruję…' : 'Utwórz konto'}
          </button>
        </div>
      </form>
    </div>
  );
}
