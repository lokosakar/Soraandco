'use client';

import React, { useState } from 'react';
import { Button, Card, Modal, message, Tooltip } from 'antd';
import { ShoppingOutlined, EyeOutlined, CheckCircleOutlined, LockOutlined, LoginOutlined } from '@ant-design/icons';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useAuth(); 
  const router = useRouter();
  
  // State untuk modal detail produk
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  // State BARU: Untuk modal peringatan login
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  
  const [loading, setLoading] = useState(false);

  // Handler Add to Cart dengan SATPAM MODAL
  const handleAddToCart = (e) => {
    e.stopPropagation(); 
    
    // 🔒 SECURITY CHECK
    if (!user) {
      // Buka Modal Peringatan Login
      setIsLoginModalOpen(true);
      return; // 🛑 STOP! Jangan lanjut
    }

    // Kalau sudah login, lanjut proses
    setLoading(true);
    setTimeout(() => {
      addToCart(product);
      setLoading(false);
      
      message.success({
        content: (
          <span style={{ fontFamily: "'Poppins', sans-serif" }}>
            <span style={{ fontWeight: 'bold', color: '#d4af37' }}>{product.name}</span> added to cart!
          </span>
        ),
        icon: <CheckCircleOutlined style={{ color: '#d4af37' }} />,
        style: { marginTop: '10vh' },
      });
    }, 600);
  };

  return (
    <>
      <style jsx global>{`
        .luxury-card {
          background: #1a1a1a !important;
          border: 1px solid #333 !important;
          border-radius: 16px !important;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) !important;
        }
        .luxury-card:hover {
          transform: translateY(-10px);
          border-color: #d4af37 !important;
          box-shadow: 0 15px 40px rgba(212, 175, 55, 0.2) !important;
        }
        .luxury-btn {
          background: transparent;
          border: 1px solid #d4af37 !important;
          color: #d4af37 !important;
          font-weight: 600 !important;
          transition: all 0.3s ease !important;
        }
        .luxury-btn:hover:not(:disabled) {
          background: #d4af37 !important;
          color: #000 !important;
          box-shadow: 0 0 15px rgba(212, 175, 55, 0.5);
        }
        .quick-view-btn {
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.3s ease;
        }
        .luxury-card:hover .quick-view-btn {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <Card
        hoverable
        className="luxury-card"
        variant="borderless"
        cover={
          <div style={{ position: 'relative', height: '320px', overflow: 'hidden' }}>
            <img
              src={product.img}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            />
            <Tooltip title="Quick View">
              <Button
                shape="circle"
                icon={<EyeOutlined />}
                className="quick-view-btn"
                onClick={() => setIsQuickViewOpen(true)}
                style={{
                  position: 'absolute', bottom: '15px', right: '15px',
                  backgroundColor: 'rgba(20, 20, 20, 0.85)',
                  backdropFilter: 'blur(5px)',
                  border: '1px solid #d4af37', color: '#d4af37',
                  zIndex: 10
                }}
              />
            </Tooltip>
          </div>
        }
        bodyStyle={{ padding: '24px', textAlign: 'center' }}
      >
        <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '8px', fontFamily: "'Cinzel', serif" }}>
          {product.name}
        </h3>
        <p style={{ color: '#d4af37', marginBottom: '20px', fontSize: '1.1rem', fontWeight: 'bold' }}>
          Rp {product.price.toLocaleString()}
        </p>

        <Button
          block
          size="large"
          loading={loading}
          disabled={product.stock === 0}
          icon={!loading && <ShoppingOutlined />}
          onClick={handleAddToCart}
          className="luxury-btn"
          style={{ height: '45px', borderRadius: '8px' }}
        >
          {loading ? "Adding..." : (product.stock === 0 ? "Out of Stock" : "Add to Cart")}
        </Button>
      </Card>

      {/* === MODAL 1: PERINGATAN LOGIN === */}
      <Modal
        title={<span style={{ color: '#d4af37', fontSize: '1.2rem' }}><LockOutlined /> Akses Terbatas</span>}
        open={isLoginModalOpen}
        onCancel={() => setIsLoginModalOpen(false)}
        footer={[
          <Button key="back" onClick={() => setIsLoginModalOpen(false)} style={{ color: '#aaa', borderColor: '#333', background: 'transparent' }}>
            Nanti Saja
          </Button>,
          <Button 
            key="login" 
            type="primary" 
            icon={<LoginOutlined />}
            onClick={() => router.push('/login')} // Redirect ke Login
            style={{ backgroundColor: '#d4af37', color: '#000', fontWeight: 'bold', border: 'none' }}
          >
            Login Sekarang
          </Button>
        ]}
        centered
        styles={{ 
            content: { backgroundColor: '#141414', border: '1px solid #d4af37' },
            header: { backgroundColor: 'transparent', borderBottom: '1px solid #333' }
        }}
      >
        <div style={{ textAlign: 'center', padding: '20px 0' }}>
          <p style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '10px' }}>
            Maaf, Anda harus login terlebih dahulu.
          </p>
          <p style={{ color: '#888' }}>
            Silakan masuk ke akun Anda untuk mulai berbelanja dan menyimpan item ke keranjang.
          </p>
        </div>
      </Modal>

      {/* === MODAL 2: QUICK VIEW (Detail Produk) === */}
      <Modal
        open={isQuickViewOpen}
        onCancel={() => setIsQuickViewOpen(false)}
        footer={null}
        centered
        width={700}
        styles={{
          content: { backgroundColor: '#141414', border: '1px solid #333', padding: 0, borderRadius: '16px', overflow: 'hidden' },
          mask: { backdropFilter: 'blur(8px)' }
        }}
        closeIcon={<span style={{ color: '#fff', fontSize: '20px' }}>×</span>}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ width: '100%', height: '400px', overflow: 'hidden' }}>
            <img src={product.img} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ padding: '30px', textAlign: 'center' }}>
            <h2 style={{ color: '#d4af37', fontFamily: "'Cinzel', serif", fontSize: '2rem', marginBottom: '10px' }}>{product.name}</h2>
            <h3 style={{ color: '#fff', fontSize: '1.5rem', marginBottom: '25px' }}>Rp {product.price.toLocaleString()}</h3>
            <Button
              type="primary"
              size="large"
              loading={loading}
              disabled={product.stock === 0}
              icon={<ShoppingOutlined />}
              onClick={handleAddToCart}
              style={{
                backgroundColor: '#d4af37',
                color: '#000',
                border: 'none',
                height: '50px',
                padding: '0 40px',
                fontWeight: 'bold',
                fontSize: '16px',
                borderRadius: '8px'
              }}
            >
              {product.stock === 0 ? "Out of Stock" : "Add to Collection"}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}