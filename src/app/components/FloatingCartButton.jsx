'use client';
import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { ShoppingOutlined } from '@ant-design/icons';
import { useCart } from '../context/CartContext';
import { Badge, Tooltip } from 'antd';
import { gsap } from 'gsap';

export default function FloatingCartButton() {
  const { items = [] } = useCart() || {}; 
  const [count, setCount] = useState(0);
  const buttonRef = useRef(null);
  const iconRef = useRef(null);

  // ✅ 1. Hitung Total Qty (Aman dari error)
  useEffect(() => {
    if (Array.isArray(items)) {
      const totalQty = items.reduce((acc, item) => acc + (item.qty || 0), 0);
      setCount(totalQty);
    }
  }, [items]);

  // ✅ 2. Animasi Bounce saat qty bertambah
  useEffect(() => {
    if (count > 0 && buttonRef.current) {
      // Animasi tombol membesar sedikit lalu kembali (Elastic)
      gsap.fromTo(
        buttonRef.current,
        { scale: 1.2 },
        { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)' }
      );
      
      // Animasi icon goyang sedikit
      gsap.fromTo(
        iconRef.current,
        { rotate: -15 },
        { rotate: 0, duration: 0.4, ease: 'back.out(1.7)' }
      );
    }
  }, [count]);

  // ✅ 3. Entrance Animation (Muncul dari bawah saat load)
  useEffect(() => {
    gsap.fromTo(
      buttonRef.current,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 1, ease: 'power3.out' }
    );
  }, []);

  return (
    <div
      ref={buttonRef}
      style={{
        position: 'fixed',
        bottom: '30px', // Jarak dari bawah
        right: '30px',  // Jarak dari kanan
        zIndex: 1000,
      }}
    >
      <Link href="/cart">
        <Tooltip title="Lihat Keranjang" placement="left" color="#d4af37">
          <div
            style={{
              position: 'relative',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              gsap.to(e.currentTarget, { scale: 1.1, duration: 0.3 });
            }}
            onMouseLeave={(e) => {
              gsap.to(e.currentTarget, { scale: 1, duration: 0.3 });
            }}
          >
            <Badge
              count={count}
              offset={[-5, 5]}
              style={{
                backgroundColor: '#ff4d4f', // Merah menyala untuk notif
                color: '#fff',
                boxShadow: '0 0 0 2px #0f0f0f', // Border hitam agar kontras
                fontWeight: 'bold',
                fontSize: '12px'
              }}
            >
              <div
                style={{
                  width: '60px',
                  height: '60px',
                  backgroundColor: 'rgba(20, 20, 20, 0.75)', // Semi transparan gelap
                  backdropFilter: 'blur(10px)', // Efek kaca (Glassmorphism)
                  border: '1px solid #d4af37', // Border emas
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)', // Shadow dalam
                }}
              >
                <div ref={iconRef}>
                  <ShoppingOutlined
                    style={{
                      fontSize: '28px',
                      color: '#d4af37', // Icon emas
                    }}
                  />
                </div>
              </div>
            </Badge>

            {/* Efek Pulse/Cahaya jika ada barang */}
            {count > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  borderRadius: '50%',
                  border: '2px solid #d4af37',
                  opacity: 0,
                  zIndex: -1,
                  animation: 'pulse-ring 2s infinite',
                }}
              />
            )}
          </div>
        </Tooltip>
      </Link>

      {/* Inject CSS Keyframes untuk animasi pulse */}
      <style jsx global>{`
        @keyframes pulse-ring {
          0% {
            transform: scale(0.8);
            opacity: 0.8;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}