'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Badge, Button, Drawer, Dropdown, Avatar, Space } from 'antd';
import { 
  ShoppingOutlined, 
  MenuOutlined, 
  UserOutlined, 
  LogoutOutlined, 
  SettingOutlined 
} from '@ant-design/icons';

// 👇 Perhatikan titik dua (..) artinya mundur ke src/app/ lalu masuk context
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext'; 

export default function Navbar() {
  const { totalItems } = useCart();
  
  // ✅ Tambahkan Safety Check di sini
  const auth = useAuth();
  const { user, logout } = auth || {}; // Kalau auth undefined, jangan crash, kasih object kosong dulu

  const [openMenu, setOpenMenu] = useState(false);

  // Menu Dropdown User
  const userMenu = [
    {
      key: 'profile',
      label: <Link href="/profile">Profile Settings</Link>,
      icon: <SettingOutlined />,
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      label: <span onClick={logout} style={{ color: '#ff4d4f' }}>Logout</span>,
      icon: <LogoutOutlined style={{ color: '#ff4d4f' }} />,
    },
  ];

  return (
    <>
      <nav
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '20px 40px',
          backgroundColor: '#0f0f0f',
          borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
          position: 'sticky',
          top: 0,
          zIndex: 1000,
        }}
      >
        {/* LOGO */}
        <Link href="/" style={{ textDecoration: 'none' }}>
          <h1 style={{ 
            margin: 0, 
            color: '#d4af37', 
            fontFamily: "'Cinzel', serif", 
            fontSize: '24px', 
            fontWeight: 'bold',
            letterSpacing: '2px'
          }}>
            SORA & CO.
          </h1>
        </Link>

        {/* DESKTOP MENU */}
        <div className="desktop-menu" style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
          <Link href="/" style={{ color: '#fff', fontWeight: 500 }}>Home</Link>
          <Link href="/about" style={{ color: '#fff', fontWeight: 500 }}>About</Link>
          <Link href="/products" style={{ color: '#fff', fontWeight: 500 }}>Products</Link>
          <Link href="/contact" style={{ color: '#fff', fontWeight: 500 }}>Contact</Link>
          
          {/* CART ICON */}
          <Link href="/cart">
            <Badge 
              count={totalItems} 
              showZero 
              style={{ backgroundColor: '#d4af37', color: '#000' }}
              offset={[0, 5]}
            >
              <ShoppingOutlined style={{ fontSize: '24px', color: '#fff', cursor: 'pointer' }} />
            </Badge>
          </Link>

          {/* LOGIC LOGIN/USER - BAGIAN PENTING */}
          {user ? (
            // Kalau Login: Tampilkan Avatar & Nama
            <Dropdown menu={{ items: userMenu }} placement="bottomRight" arrow>
              <div style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>
                 <Avatar 
                    src={user.avatar} 
                    icon={<UserOutlined />} 
                    style={{ backgroundColor: '#d4af37', verticalAlign: 'middle' }} 
                 />
                 <span style={{ color: '#d4af37', fontWeight: 'bold', textTransform: 'capitalize' }}>
                    {user.name}
                 </span>
              </div>
            </Dropdown>
          ) : (
            // Kalau Belum Login: Tombol Sign In
            <Link href="/login">
              <Button type="primary" style={{ 
                backgroundColor: '#d4af37', 
                color: '#000', 
                fontWeight: 'bold', 
                border: 'none',
                borderRadius: '6px'
              }}>
                Sign In
              </Button>
            </Link>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <Button 
          className="mobile-btn" 
          type="text" 
          icon={<MenuOutlined style={{ color: '#d4af37', fontSize: '20px' }} />} 
          onClick={() => setOpenMenu(true)}
          style={{ display: 'none' }} 
        />
      </nav>

      {/* MOBILE DRAWER */}
      <Drawer
        title={<span style={{ color: '#d4af37' }}>Menu</span>}
        placement="right"
        onClose={() => setOpenMenu(false)}
        open={openMenu}
        styles={{ body: { backgroundColor: '#141414' }, header: { backgroundColor: '#141414', borderBottom: '1px solid #333' } }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {user && (
             <div style={{ marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid #333' }}>
                <Avatar src={user.avatar} size="large" style={{ marginBottom: '10px' }} />
                <h3 style={{ color: '#d4af37', margin: 0 }}>Halo, {user.name}</h3>
             </div>
          )}
          
          <Link href="/" style={{ color: '#fff', fontSize: '16px' }}>Home</Link>
          <Link href="/products" style={{ color: '#fff', fontSize: '16px' }}>Collection</Link>
          <Link href="/cart" style={{ color: '#fff', fontSize: '16px' }}>My Cart ({totalItems})</Link>
          
          {user ? (
            <>
              <Link href="/profile" style={{ color: '#d4af37', fontSize: '16px' }}>Settings</Link>
              <span onClick={logout} style={{ color: '#ff4d4f', fontSize: '16px', cursor: 'pointer' }}>Logout</span>
            </>
          ) : (
             <Link href="/login">
               <Button block style={{ backgroundColor: '#d4af37', color: '#000', fontWeight: 'bold' }}>Sign In</Button>
             </Link>
          )}
        </div>
      </Drawer>

      <style jsx global>{`
        @media (max-width: 768px) {
          .desktop-menu { display: none !important; }
          .mobile-btn { display: block !important; }
        }
      `}</style>
    </>
  );
}