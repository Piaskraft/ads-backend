import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { me, logout as apiLogout } from './api';

import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AdDetails from './pages/AdDetails';
import NewAd from './pages/NewAd';



function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    me().then(setUser).catch(() => setUser(null));
  }, []);

const handleLogout = async () => {
  try { await apiLogout(); } catch {}
  setUser(null);                // natychmiast opróżnij stan
  window.location.assign('/');  // twardy powrót, czyści UI
};


  return (
    <BrowserRouter>
      <Header user={user} onLogout={handleLogout} />
      <div style={{ padding: 16 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onAuth={setUser} />} />
          <Route path="/register" element={<Register onAuth={setUser} />} />

          <Route path="/ad/:id" element={<AdDetails />} /> 
          <Route path="/new" element={<NewAd />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
export default App;

