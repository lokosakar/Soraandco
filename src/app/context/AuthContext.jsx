'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { message } from 'antd';
import { LockOutlined, UserOutlined } from '@ant-design/icons';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); 
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // 1. Cek Session saat Load (Biar kalau refresh gak logout)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedSession = localStorage.getItem('sora_current_session');
      if (storedSession) {
        setUser(JSON.parse(storedSession));
      }
      setLoading(false);
    }
  }, []);

  // ==========================================
  // AUTH ACTIONS (SEKARANG PAKE API MONGODB)
  // ==========================================
  
  // LOGIN
  const login = async (email, password) => {
    try {
      // Nelfon ke Backend (API Login)
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        // Kalau Gagal (Password salah / User gak ada)
        message.error({
            content: <span style={{ fontFamily: 'Poppins' }}>{data.message}</span>,
            style: { marginTop: '10vh' }
        });
        return false;
      }

      // Kalau Sukses
      setUser(data.user);
      localStorage.setItem('sora_current_session', JSON.stringify(data.user));
      
      message.success({
        content: <span style={{ fontFamily: 'Poppins' }}>
                   <UserOutlined style={{ color: '#d4af37', marginRight: 8 }} /> Welcome back, {data.user.name}!
                 </span>,
        style: { marginTop: '10vh', color: '#000', backgroundColor: '#d4af37' }
      });
      
      router.push('/'); 
      return true;

    } catch (error) {
      message.error("Terjadi kesalahan sistem. Coba lagi nanti.");
      return false;
    }
  };

  // REGISTER
  const register = async (name, email, password, onSuccess) => {
    try {
        // Nelfon ke Backend (API Register)
        const res = await fetch('/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password }),
        });

        const data = await res.json();

        if (!res.ok) {
            // Kalau Email udah ada
            message.warning(data.message);
            return false;
        }

        // Kalau Sukses Daftar
        message.success("Registrasi Berhasil! Silakan Login.");
        
        if (onSuccess) onSuccess();
        return true;

    } catch (error) {
        message.error("Gagal mendaftar. Cek koneksi internet.");
        return false;
    }
  };

  // LOGOUT
  const logout = () => {
    setUser(null);
    localStorage.removeItem('sora_current_session');
    message.info("Anda telah logout.");
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);