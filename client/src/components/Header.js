// client/src/components/Header.js
import { NavLink, Link } from 'react-router-dom';

export default function Header({ user, onLogout }) {
  const cls = ({ isActive }) => `nav-link${isActive ? ' active' : ''}`;
  const userLabel = user?.login || user?.name || user?.username || user?.email || '';

  return (
    <header className="site-header">
      <div className="container nav">
        <div className="brand">Ads</div>

        <nav className="nav-links">
          {/* Home zawsze widoczny */}
          <NavLink to="/" className={cls} end>Home</NavLink>

          {/* Link do dodawania tylko dla zalogowanego */}
          {user && <Link to="/new" className="nav-link" style={{ marginLeft: 16 }}>Dodaj ogłoszenie</Link>}

          {/* Gdy NIE zalogowany → Sign in / Sign up */}
          {!user && (
            <>
              <NavLink to="/login" className={cls}>Sign in</NavLink>
              <NavLink to="/register" className={cls}>Sign up</NavLink>
            </>
          )}

          {/* Gdy zalogowany → Hi + Sign out */}
          {user && (
            <>
              <span className="nav-link">Hi, <b>{userLabel}</b></span>
              <button type="button" className="btn pill" onClick={onLogout}>Sign out</button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

