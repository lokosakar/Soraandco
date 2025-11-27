'use client';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { Form, Input, Button, Row, Col, message, Card, Divider } from 'antd';
import { 
    SendOutlined, 
    EnvironmentOutlined, 
    PhoneOutlined, 
    MailOutlined,
    InstagramOutlined,
    TwitterOutlined,
    LinkedinFilled,
    UsergroupAddOutlined // Icon untuk CTA
} from '@ant-design/icons';
import { gsap } from 'gsap';

// --- STYLING CONSTANTS & GRADIENT ---
const GOLD_ACCENT = '#d4af37';
const DARK_BG = '#0f0f0f';
const LIGHT_CARD_BG = '#141414';

const goldGradientText = {
    background: 'linear-gradient(45deg, #BF953F, #FCF6BA, #AA771C)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: '700',
    fontFamily: "'Cinzel', serif",
};

export default function ContactPage() {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const containerRef = useRef(null);

    // ============================
    // ANIMATION
    // ============================
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            // Stagger animation untuk semua elemen dengan class .anim-item
            gsap.fromTo(
                '.anim-item',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    // ============================
    // HANDLER
    // ============================
    const onFinish = (values) => {
        setLoading(true);
        
        // Simulasi API call
        setTimeout(() => {
            console.log('Success:', values);
            setLoading(false);
            message.success({
                content: 'Pesan berhasil dikirim! Tim kami akan menghubungi Anda segera.',
                style: { marginTop: '10vh', backgroundColor: GOLD_ACCENT, color: '#000', fontWeight: 600 },
                duration: 3
            });
            form.resetFields();
        }, 1500);
    };

    // Komponen Info Kontak yang Ditingkatkan
    const ContactItem = ({ icon: Icon, title, content }) => (
        <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
            <Icon style={{ fontSize: '28px', color: GOLD_ACCENT, marginTop: '5px', flexShrink: 0 }} />
            <div>
                <h4 style={{ color: '#fff', margin: 0, fontSize: '1.2rem', fontFamily: "'Cinzel', serif" }}>
                    {title}
                </h4>
                {content.map((text, i) => (
                    <p key={i} style={{ color: '#aaa', lineHeight: '1.6', margin: 0 }}>
                        {text}
                    </p>
                ))}
            </div>
        </div>
    );

    return (
        <div
            ref={containerRef}
            style={{
                backgroundColor: DARK_BG,
                color: '#fff',
                minHeight: '100vh',
                padding: '120px 20px 60px',
                overflowX: 'hidden',
                fontFamily: 'Poppins, sans-serif'
            }}
        >
            {/* CSS Override untuk Ant Design di Dark Mode */}
            <style jsx global>{`
                .custom-input input, .custom-input textarea {
                    background-color: ${LIGHT_CARD_BG} !important;
                    border: 1px solid #333 !important;
                    color: #fff !important;
                    border-radius: 10px !important; /* Lebih bulat */
                }
                .custom-input input::placeholder, .custom-input textarea::placeholder {
                    color: #555 !important;
                }
                /* Focus state dengan Glow Emas yang Kuat */
                .custom-input input:focus, .custom-input textarea:focus {
                    border-color: ${GOLD_ACCENT} !important;
                    box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.3) !important; /* Glow lebih kuat */
                }
                .ant-form-item-label > label {
                    color: ${GOLD_ACCENT} !important;
                    font-family: 'Cinzel', serif;
                    font-weight: 600;
                }
                .contact-card {
                    background: ${LIGHT_CARD_BG};
                    border: 1px solid ${GOLD_ACCENT}33; /* Border emas semi-transparan */
                    border-radius: 16px;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.5);
                }
                .social-btn {
                    transition: all 0.3s ease;
                }
                .social-btn:hover {
                    color: ${GOLD_ACCENT} !important;
                    border-color: ${GOLD_ACCENT} !important;
                    transform: scale(1.1);
                }
            `}</style>

            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                
                {/* HEADER */}
                <div className="anim-item" style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <h1 style={{ fontSize: '4rem', marginBottom: '10px', ...goldGradientText }}>
                        Get in Touch
                    </h1>
                    <p style={{ fontSize: '1.2rem', opacity: 0.8, maxWidth: '700px', margin: '0 auto', color: '#ccc' }}>
                        Punya pertanyaan tentang koleksi kami, ingin melakukan pemesanan khusus, atau mencari peluang kolaborasi?
                        Kami siap membantu Anda.
                    </p>
                    <div style={{ width: '80px', height: '3px', background: GOLD_ACCENT, margin: '20px auto' }}></div>
                </div>

                <Row gutter={[64, 48]}> {/* Gutter diperlebar */}
                    
                    {/* LEFT COLUMN: INFO DITINGKATKAN */}
                    <Col xs={24} lg={10} className="anim-item">
                        <Card 
                            className="contact-card" 
                            variant="borderless"
                            // ✅ FIX: Menggunakan styles.body untuk mengganti bodyStyle
                            styles={{ body: { 
                                padding: '40px', 
                                background: `linear-gradient(135deg, #141414, #0a0a0a)` 
                            }}}
                        >
                            <h2 style={{ color: GOLD_ACCENT, fontSize: '2rem', marginBottom: '40px', fontFamily: "'Cinzel', serif", borderBottom: '1px solid #333', paddingBottom: '10px' }}>
                                Hubungi SORA & CO.
                            </h2>
                            
                            <ContactItem
                                icon={EnvironmentOutlined}
                                title="Kunjungi Atelier Kami"
                                content={[
                                    'Jl. Senopati No. 88, Kebayoran Baru',
                                    'Jakarta Selatan, 12190, Indonesia'
                                ]}
                            />

                            <ContactItem
                                icon={MailOutlined}
                                title="Kirim Email"
                                content={[
                                    'hello@soraandco.id (Pemesanan & Umum)',
                                    'support@soraandco.id (Bantuan Teknis)'
                                ]}
                            />

                            <ContactItem
                                icon={PhoneOutlined}
                                title="Telepon Kami"
                                content={[
                                    '+62 21 555 0199',
                                    'Mon - Fri, 09:00 - 18:00 WIB'
                                ]}
                            />
                            
                            {/* CTA Tambahan */}
                            <Divider style={{ borderColor: '#333' }} />
                            <div style={{ textAlign: 'center' }}>
                                <Button 
                                    type="link" 
                                    icon={<UsergroupAddOutlined />}
                                    style={{ color: GOLD_ACCENT, fontWeight: 'bold' }}
                                >
                                    Peluang Kolaborasi & Karir
                                </Button>
                            </div>
                            
                        </Card>
                        
                        {/* Social Media Link di luar Card */}
                         <div style={{ display: 'flex', gap: '20px', marginTop: '30px', justifyContent: 'center' }}>
                            {[<InstagramOutlined />, <TwitterOutlined />, <LinkedinFilled />].map((icon, i) => (
                                <Button 
                                    key={i} 
                                    shape="circle" 
                                    size="large"
                                    icon={icon} 
                                    className="social-btn"
                                    style={{ 
                                        background: 'transparent', 
                                        borderColor: '#555', 
                                        color: '#aaa' 
                                    }} 
                                />
                            ))}
                        </div>
                    </Col>

                    {/* RIGHT COLUMN: FORM */}
                    <Col xs={24} lg={14} className="anim-item">
                        <Card 
                            className="contact-card" 
                            variant="borderless"
                            // ✅ FIX: Menggunakan styles.body untuk mengganti bodyStyle
                            styles={{ body: { padding: '40px' } }} 
                        >
                            <Form
                                form={form}
                                layout="vertical"
                                onFinish={onFinish}
                                requiredMark={false}
                            >
                                <Row gutter={20}>
                                    <Col xs={24} md={12}>
                                        <Form.Item
                                            label="Nama Lengkap"
                                            name="name"
                                            rules={[{ required: true, message: 'Mohon masukkan nama Anda!' }]}
                                        >
                                            <Input className="custom-input" placeholder="John Doe" size="large" />
                                        </Form.Item>
                                    </Col>
                                    <Col xs={24} md={12}>
                                        <Form.Item
                                            label="Email Anda"
                                            name="email"
                                            rules={[
                                                { required: true, message: 'Mohon masukkan email Anda!' },
                                                { type: 'email', message: 'Format email tidak valid.' }
                                            ]}
                                        >
                                            <Input className="custom-input" placeholder="john@example.com" size="large" />
                                        </Form.Item>
                                    </Col>
                                </Row>

                                <Form.Item
                                    label="Perihal / Subject"
                                    name="subject"
                                    rules={[{ required: true, message: 'Mohon masukkan perihal pesan Anda!' }]}
                                >
                                    <Input className="custom-input" placeholder="Kolaborasi / Pertanyaan Pesanan" size="large" />
                                </Form.Item>

                                <Form.Item
                                    label="Pesan Anda"
                                    name="message"
                                    rules={[{ required: true, message: 'Mohon tulis pesan Anda!' }]}
                                >
                                    <Input.TextArea 
                                        className="custom-input" 
                                        rows={7} 
                                        placeholder="Jelaskan detail pertanyaan atau penawaran Anda di sini..." 
                                    />
                                </Form.Item>

                                <Form.Item style={{ marginBottom: 0, marginTop: '30px' }}>
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        size="large"
                                        loading={loading}
                                        icon={<SendOutlined />}
                                        block
                                        style={{
                                            backgroundColor: GOLD_ACCENT,
                                            borderColor: GOLD_ACCENT,
                                            color: '#000',
                                            fontWeight: 'bold',
                                            height: '55px',
                                            borderRadius: '10px',
                                            fontSize: '1.1rem',
                                            boxShadow: `0 8px 15px rgba(212, 175, 55, 0.4)`
                                        }}
                                    >
                                        Kirim Pesan Eksklusif
                                    </Button>
                                </Form.Item>
                            </Form>
                        </Card>
                    </Col>

                </Row>
            </div>
        </div>
    );
}