'use client';
import React, { useState } from 'react';
import { Form, Input, Button, Card, message } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined, CheckCircleOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext'; 

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const onFinish = (values) => {
    setLoading(true);
    
    // 💡 FUNGSI CALLBACK: Dipanggil HANYA setelah AuthContext selesai menyimpan user ke LocalStorage.
    const handleSuccess = () => {
      // 1. Tampilkan notifikasi sukses
      message.success({
          content: <span style={{ fontFamily: 'Poppins' }}>
                     <CheckCircleOutlined style={{ marginRight: 8 }} /> Akun berhasil dibuat! Silakan login.
                   </span>,
          style: { marginTop: '10vh' }
      });
      
      // 2. Beri sedikit delay untuk notifikasi terlihat, lalu redirect
      setTimeout(() => {
        setLoading(false);
        router.push('/login'); // ✅ REDIRECT KE LOGIN
      }, 500); 
    };

    // Panggil register dengan onSuccess callback
    const success = register(values.name, values.email, values.password, handleSuccess);

    // Jika registrasi gagal (misal email sudah ada), hentikan loading tanpa redirect
    if (!success) {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#0f0f0f',
      padding: '20px',
      // ✅ DESAIN KEMBALI MEWAH
      backgroundImage: 'radial-gradient(circle at center, #1a1a1a 0%, #000000 100%)',
    }}>
      {/* ✅ CSS Global Fix untuk Autofill & Input Style (Wajib ada di Login/Register Page) */}
      <style jsx global>{`
        input:-webkit-autofill,
        input:-webkit-autofill:hover, 
        input:-webkit-autofill:focus, 
        input:-webkit-autofill:active {
            -webkit-box-shadow: 0 0 0 30px #0a0a0a inset !important;
            -webkit-text-fill-color: #fff !important;
            transition: background-color 5000s ease-in-out 0s;
        }
        .ant-input-affix-wrapper {
            background-color: #0a0a0a !important;
            border-color: #333 !important;
        }
        .ant-input-affix-wrapper:hover, .ant-input-affix-wrapper:focus-within {
            border-color: #d4af37 !important;
        }
        .ant-input {
            background-color: transparent !important;
            color: #fff !important;
        }
        .ant-form-item-label > label {
           color: #aaa !important; /* Warna label form agar terlihat */
        }
      `}</style>

      <Card
        variant="borderless"
        style={{
          width: '100%',
          maxWidth: '450px',
          backgroundColor: '#141414',
          // ✅ BORDER DAN SHADOW MEWAH
          border: '1px solid #d4af37',
          borderRadius: '16px',
          boxShadow: '0 0 40px rgba(212, 175, 55, 0.1)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h1 style={{ 
            fontFamily: "'Cinzel', serif", 
            color: '#d4af37', 
            fontSize: '2.2rem', 
            marginBottom: '5px',
            fontWeight: 700
          }}>
            Join The Legacy
          </h1>
          <p style={{ color: '#888', fontSize: '0.95rem' }}>
            Create an account to start your journey.
          </p>
        </div>

        <Form
          name="register_form"
          onFinish={onFinish}
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="name"
            rules={[{ required: true, message: 'Please input your Full Name!' }]}
          >
            <Input 
              prefix={<UserOutlined style={{ color: '#d4af37', marginRight: 8 }} />} 
              placeholder="Full Name" 
              style={{ height: '50px', borderRadius: '8px' }}
            />
          </Form.Item>

          <Form.Item
            name="email"
            rules={[
              { required: true, message: 'Please input your Email!' },
              { type: 'email', message: 'Invalid email format!' }
            ]}
          >
            <Input 
              prefix={<MailOutlined style={{ color: '#d4af37', marginRight: 8 }} />} 
              placeholder="Email Address" 
              style={{ height: '50px', borderRadius: '8px' }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Please create a Password!' }]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: '#d4af37', marginRight: 8 }} />}
              placeholder="Password"
              style={{ height: '50px', borderRadius: '8px' }}
            />
          </Form.Item>

          <Form.Item style={{ marginTop: '30px' }}>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              block
              style={{
                backgroundColor: '#fff', 
                color: '#000',
                fontWeight: 'bold',
                height: '50px',
                border: 'none',
                borderRadius: '8px',
                fontSize: '16px',
                boxShadow: '0 4px 15px rgba(255, 255, 255, 0.1)'
              }}
            >
              Create Account
            </Button>
          </Form.Item>

          <div style={{ textAlign: 'center', color: '#aaa', marginTop: '20px' }}>
            Already have an account? <Link href="/login" style={{ color: '#d4af37', fontWeight: 'bold' }}>Sign In</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
}