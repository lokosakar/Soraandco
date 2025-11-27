'use client';
import React, { useState, useLayoutEffect, useRef } from 'react';
import { Card, Avatar, Button, Divider, Form, Input, message, Row, Col, Tag, Statistic } from 'antd';
import { 
    UserOutlined, 
    LogoutOutlined, 
    SaveOutlined, 
    LockOutlined, 
    MailOutlined, 
    CrownFilled,
    SafetyCertificateOutlined,
    ShoppingOutlined,
    HeartOutlined
} from '@ant-design/icons';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/navigation';
import { gsap } from 'gsap';

// --- STYLING CONSTANTS ---
const GOLD_ACCENT = '#d4af37';
const DARK_BG = '#0f0f0f';
const GLASS_BG = 'rgba(255, 255, 255, 0.03)';

export default function ProfilePage() {
    const { user, logout } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [form] = Form.useForm();
    const containerRef = useRef(null);

    // Proteksi Halaman
    if (!user) {
        if (typeof window !== 'undefined') router.push('/login');
        return null;
    }

    // ANIMASI GSAP
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.anim-card', 
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: 'power3.out' }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const handleUpdateProfile = (values) => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            message.success({
                content: 'Profile successfully updated! ✨',
                style: { marginTop: '10vh', backgroundColor: GOLD_ACCENT, color: '#000', fontWeight: 'bold' },
                duration: 2
            });
        }, 1500);
    };

    return (
        <div 
            ref={containerRef}
            style={{ 
                minHeight: '100vh', 
                backgroundColor: DARK_BG, 
                padding: '120px 20px', 
                backgroundImage: `radial-gradient(circle at top center, #1a1a1a 0%, ${DARK_BG} 80%)`,
                fontFamily: "'Poppins', sans-serif",
                color: '#fff'
            }}
        >
            {/* --- CSS FIX FOR DOUBLE BOX BUG & STYLING --- */}
            <style jsx global>{`
                /* 1. FIX BUG DOUBLE BOX */
                /* Kita style wrapper luarnya (yang membungkus icon + input) */
                .ant-input-affix-wrapper, .ant-input-password {
                    background-color: #141414 !important;
                    border: 1px solid #333 !important;
                    border-radius: 12px !important;
                    padding: 12px 15px !important;
                    transition: all 0.3s ease !important;
                }
                
                /* Input di dalamnya dibuat transparan agar tidak terlihat double */
                .ant-input-affix-wrapper > input.ant-input {
                    background-color: transparent !important;
                    border: none !important;
                    color: #fff !important;
                    box-shadow: none !important;
                }
                
                /* Input biasa tanpa icon */
                .ant-input:not(.ant-input-affix-wrapper > input) {
                    background-color: #141414 !important;
                    border: 1px solid #333 !important;
                    color: #fff !important;
                    border-radius: 12px !important;
                    padding: 12px 15px !important;
                }

                /* Focus Effect (Gold Glow) */
                .ant-input-affix-wrapper:focus-within, 
                .ant-input:focus,
                .ant-input-password:focus-within {
                    border-color: ${GOLD_ACCENT} !important;
                    box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.15) !important;
                }

                /* Label Styling */
                .ant-form-item-label > label {
                    color: #aaa !important;
                    font-weight: 500;
                    font-size: 14px;
                }
                
                /* Statistic Value Color */
                .ant-statistic-content-value {
                    color: #fff !important;
                    font-family: 'Cinzel', serif;
                }
                .ant-statistic-title {
                    color: #666 !important;
                }
            `}</style>
            
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                
                {/* HEADER */}
                <div className="anim-card" style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h1 style={{ color: GOLD_ACCENT, fontFamily: "'Cinzel', serif", fontSize: '3rem', margin: 0, textShadow: '0 0 20px rgba(212,175,55,0.3)' }}>
                        My Account
                    </h1>
                    <p style={{ color: '#666' }}>Manage your profile and preferences</p>
                </div>

                <Row gutter={[40, 40]} justify="center">
                    
                    {/* --- KOLOM KIRI: PROFILE CARD (ULTIMATE) --- */}
                    <Col xs={24} md={9}>
                        <Card
                            className="anim-card"
                            variant="borderless"
                            style={{
                                backgroundColor: 'rgba(20, 20, 20, 0.8)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid #333',
                                borderRadius: '20px',
                                textAlign: 'center',
                                position: 'relative',
                                overflow: 'hidden'
                            }}
                        >
                            {/* Decorative Glow */}
                            <div style={{ position: 'absolute', top: '-50px', left: '0', right: '0', height: '150px', background: `radial-gradient(circle, ${GOLD_ACCENT}22 0%, transparent 70%)` }} />

                            <div style={{ position: 'relative', zIndex: 2 }}>
                                <Avatar 
                                    size={130} 
                                    src={user.avatar} 
                                    icon={<UserOutlined />} 
                                    style={{ 
                                        backgroundColor: '#222',
                                        border: `3px solid ${GOLD_ACCENT}`,
                                        marginBottom: '20px',
                                        boxShadow: `0 0 30px ${GOLD_ACCENT}44`
                                    }} 
                                />
                                
                                <h2 style={{ color: '#fff', fontFamily: "'Cinzel', serif", margin: '0 0 5px 0', fontSize: '1.6rem' }}>
                                    {user.name}
                                </h2>
                                <p style={{ color: '#888', fontSize: '0.9rem' }}>{user.email}</p>

                                <div style={{ margin: '20px 0' }}>
                                    <Tag color="#d4af37" style={{ color: '#000', fontWeight: 'bold', padding: '5px 15px', borderRadius: '20px', border: 'none', fontSize: '12px' }}>
                                        <CrownFilled style={{ marginRight: '5px' }} /> VIP MEMBER
                                    </Tag>
                                </div>

                                <Divider style={{ borderColor: '#333' }} />

                                {/* Mini Stats Row */}
                                <Row gutter={16} style={{ marginBottom: '20px' }}>
                                    <Col span={12}>
                                        <Statistic title="Orders" value={12} prefix={<ShoppingOutlined />} valueStyle={{ fontSize: '1.2rem' }} />
                                    </Col>
                                    <Col span={12}>
                                        <Statistic title="Wishlist" value={5} prefix={<HeartOutlined />} valueStyle={{ fontSize: '1.2rem' }} />
                                    </Col>
                                </Row>

                                <Button 
                                    block
                                    icon={<LogoutOutlined />} 
                                    onClick={logout}
                                    style={{ 
                                        height: '50px', 
                                        background: 'rgba(255, 77, 79, 0.1)', 
                                        borderColor: '#ff4d4f', 
                                        color: '#ff4d4f',
                                        fontWeight: 'bold',
                                        borderRadius: '12px'
                                    }}
                                >
                                    Sign Out
                                </Button>
                            </div>
                        </Card>
                    </Col>

                    {/* --- KOLOM KANAN: SETTINGS FORM (CLEAN & FIXED) --- */}
                    <Col xs={24} md={15}>
                        <Card 
                            className="anim-card"
                            title={<span style={{ color: '#fff', fontFamily: "'Cinzel', serif", fontSize: '1.3rem' }}>Edit Profile</span>}
                            variant="borderless"
                            style={{ 
                                backgroundColor: '#141414', 
                                border: '1px solid #333',
                                borderRadius: '20px',
                                height: '100%'
                            }}
                            styles={{
                                header: { borderBottom: '1px solid #333', padding: '0 30px' },
                                body: { padding: '30px' }
                            }}
                        >
                            <Form 
                                form={form}
                                layout="vertical" 
                                initialValues={{ name: user.name, email: user.email }}
                                onFinish={handleUpdateProfile}
                            >
                                <Row gutter={20}>
                                    <Col xs={24}>
                                        <Form.Item label="Display Name" name="name" rules={[{ required: true, message: 'Name is required' }]}>
                                            <Input 
                                                size="large" 
                                                prefix={<UserOutlined style={{ color: GOLD_ACCENT }} />} 
                                            />
                                        </Form.Item>
                                    </Col>
                                    
                                    <Col xs={24}>
                                        <Form.Item label="Email Address" name="email">
                                            <Input 
                                                size="large" 
                                                prefix={<MailOutlined style={{ color: '#666' }} />} 
                                                disabled 
                                                style={{ cursor: 'not-allowed', opacity: 0.7 }} 
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>

                                <Divider orientation="left" style={{ borderColor: '#333', color: '#666', fontSize: '0.9rem' }}>
                                    <SafetyCertificateOutlined /> Security
                                </Divider>

                                <Row gutter={20}>
                                    <Col xs={24} md={12}>
                                        <Form.Item label="New Password" name="password">
                                            <Input.Password 
                                                size="large" 
                                                placeholder="••••••••"
                                                prefix={<LockOutlined style={{ color: GOLD_ACCENT }} />} 
                                            />
                                        </Form.Item>
                                    </Col>
                                    <Col xs={24} md={12}>
                                        <Form.Item label="Confirm Password" name="confirmPassword">
                                            <Input.Password 
                                                size="large" 
                                                placeholder="••••••••"
                                                prefix={<LockOutlined style={{ color: GOLD_ACCENT }} />} 
                                            />
                                        </Form.Item>
                                    </Col>
                                </Row>

                                <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'flex-end' }}>
                                    <Button 
                                        type="primary"
                                        htmlType="submit"
                                        loading={loading}
                                        icon={<SaveOutlined />}
                                        size="large"
                                        style={{ 
                                            backgroundColor: GOLD_ACCENT, 
                                            borderColor: GOLD_ACCENT, 
                                            color: '#000',
                                            fontWeight: 'bold',
                                            padding: '0 40px',
                                            height: '50px',
                                            borderRadius: '12px',
                                            boxShadow: `0 5px 20px ${GOLD_ACCENT}44`
                                        }}
                                    >
                                        Save Changes
                                    </Button>
                                </div>
                            </Form>
                        </Card>
                    </Col>
                    
                </Row>
            </div>
        </div>
    );
}