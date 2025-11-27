'use client';
import React, { useState } from 'react';
import { Form, Input, Button, Card, Checkbox } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import Link from 'next/link';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);

  const onFinish = (values) => {
    setLoading(true);
    setTimeout(() => {
      login(values.email, values.password);
      setLoading(false);
    }, 800);
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#0f0f0f',
      padding: '20px',
      backgroundImage: 'radial-gradient(circle at center, #1a1a1a 0%, #000000 100%)',
    }}>
      {/* CSS HACK: Supaya Auto-fill browser warnanya Hitam, bukan Putih/Biru */}
      <style jsx global>{`
        input:-webkit-autofill,
        input:-webkit-autofill:hover, 
        input:-webkit-autofill:focus, 
        input:-webkit-autofill:active {
            -webkit-box-shadow: 0 0 0 30px #0a0a0a inset !important;
            -webkit-text-fill-color: #fff !important;
            transition: background-color 5000s ease-in-out 0s;
            caret-color: #fff;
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
        .ant-checkbox-inner {
            background-color: transparent;
            border-color: #d4af37;
        }
        .ant-checkbox-checked .ant-checkbox-inner {
            background-color: #d4af37;
            border-color: #d4af37;
        }
      `}</style>

      <Card
        variant="borderless"
        style={{
          width: '100%',
          maxWidth: '400px',
          backgroundColor: '#141414',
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
            Welcome Back
          </h1>
          <p style={{ color: '#888', fontSize: '0.95rem' }}>
            Enter your details to access your account.
          </p>
        </div>

        <Form
          name="login_form"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          layout="vertical"
          size="large"
        >
          <Form.Item
            name="email"
            rules={[{ required: true, message: 'Please input your Email!' }]}
          >
            <Input 
              prefix={<UserOutlined style={{ color: '#d4af37', marginRight: 8 }} />} 
              placeholder="Email Address" 
              style={{ 
                height: '50px', 
                borderRadius: '8px',
                color: '#fff'
              }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Please input your Password!' }]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: '#d4af37', marginRight: 8 }} />}
              placeholder="Password"
              style={{ 
                height: '50px', 
                borderRadius: '8px',
              }}
            />
          </Form.Item>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox style={{ color: '#aaa' }}>Remember me</Checkbox>
            </Form.Item>
            <a href="#" style={{ color: '#d4af37' }}>Forgot password?</a>
          </div>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              block
              style={{
                backgroundColor: '#d4af37',
                borderColor: '#d4af37',
                color: '#000',
                fontWeight: 'bold',
                height: '50px',
                borderRadius: '8px',
                fontSize: '16px',
                boxShadow: '0 4px 15px rgba(212, 175, 55, 0.3)'
              }}
            >
              Sign In
            </Button>
          </Form.Item>

          <div style={{ textAlign: 'center', color: '#aaa', marginTop: '20px' }}>
            New to Sora & Co? <Link href="/register" style={{ color: '#d4af37', fontWeight: 'bold' }}>Create Account</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
}