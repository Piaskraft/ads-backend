import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, me } from '../api'; 

export default function Login({ onAuth }) {
  const [form, setForm] = useState({ login: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');
  const nav = useNavigate();

    const onSubmit = async e => {
    e.preventDefault();
    setErr(''); setLoading(true);
    try {
      await login(form);
      const user = await me();                // <- pobierz usera
      onAuth?.(user);                         // <- zapisz w App
      nav('/');
    } catch {
      setErr('Nieprawidłowe dane logowania');
    } finally { setLoading(false); }
  };

  return (
    <div className="container">
      <h1 className="h1">Sign in</h1>
      <form onSubmit={onSubmit} style={{maxWidth:420}}>
        <div className="card" style={{padding:16, display:'grid', gap:12}}>
          <label>
            Login
            <input
              value={form.login}
              onChange={e=>setForm({...form, login:e.target.value})}
              className="input" required />
          </label>
          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={e=>setForm({...form, password:e.target.value})}
              className="input" required />
          </label>
          {err && <div className="muted">{err}</div>}
          <button className="btn primary" disabled={loading}>
            {loading ? 'Loguję…' : 'Zaloguj'}
          </button>
        </div>
      </form>
    </div>
  );
}
