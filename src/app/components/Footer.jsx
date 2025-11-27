'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Row, Col, Divider, Button } from 'antd'; // Import AntD components
import { gsap } from 'gsap';
import { Instagram, Facebook, Linkedin, Mail, Phone } from 'lucide-react'; 
import { ArrowRightOutlined } from '@ant-design/icons'; // Icon untuk link

// --- STYLING CONSTANTS ---
const GOLD_ACCENT = '#d4af37';
const DARK_BG = '#0a0a0a';
const LIGHT_BG = '#141414';

// Styling Gradient Emas untuk Header
const goldGradientText = {
    background: 'linear-gradient(45deg, #BF953F, #FCF6BA, #AA771C)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: '700',
    fontFamily: "'Cinzel', serif",
};

// --- DATA LINKS ---
const QUICK_LINKS = [
    { name: 'Our Story', href: '/about' },
    { name: 'Full Collection', href: '/products' },
    { name: 'Customer Support', href: '/contact' },
    { name: 'Privacy Policy', href: '#' },
];

const CORPORATE_LINKS = [
    { name: 'Careers', href: '#' },
    { name: 'Affiliate Program', href: '#' },
    { name: 'Security & Terms', href: '#' },
    { name: 'Press & Media', href: '#' },
];

export default function Footer() {
    const footerRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        // Animasi muncul dari bawah (untuk seluruh kolom)
        gsap.fromTo(
            '.footer-col',
            { opacity: 0, y: 40 },
            { 
                opacity: 1, 
                y: 0, 
                duration: 1.0, 
                stagger: 0.15, // Stagger diperhalus
                ease: 'power4.out', 
                delay: 0.2 
            }
        );
        
        // Animasi Shimmer pada footer-col terakhir (Newsletter)
        gsap.fromTo('.newsletter-input', 
            { boxShadow: `0 0 0px rgba(212, 175, 55, 0)` },
            { 
                boxShadow: `0 0 15px rgba(212, 175, 55, 0.5)`, 
                repeat: -1, 
                yoyo: true, 
                duration: 2, 
                delay: 2 
            }
        );

    }, []);

    // Style helper untuk link navigasi
    const linkStyle = {
        color: '#b8b8b8',
        transition: 'color 0.3s ease, transform 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        marginBottom: '12px', // Spasi lebih lega
        textDecoration: 'none',
        fontSize: '15px', // Font diperbesar sedikit
    };
    
    // Handler untuk efek hover pada link
    const handleLinkHover = (e, color) => {
        e.currentTarget.style.color = color;
        e.currentTarget.style.transform = 'translateX(5px)';
        e.currentTarget.querySelector('svg').style.opacity = 1;
    };
    const handleLinkLeave = (e) => {
        e.currentTarget.style.color = '#b8b8b8';
        e.currentTarget.style.transform = 'translateX(0px)';
        e.currentTarget.querySelector('svg').style.opacity = 0.5;
    };


    return (
        <footer
            ref={footerRef}
            style={{
                backgroundColor: DARK_BG,
                padding: '100px 5% 40px', // Padding lebih besar
                borderTop: `2px solid rgba(212, 175, 55, 0.3)`, // Border lebih tebal
                color: '#b8b8b8',
                position: 'relative',
                overflow: 'hidden',
                fontFamily: "'Poppins', sans-serif",
            }}
        >
            {/* Glow background mewah */}
            <div
                style={{
                    position: 'absolute',
                    top: '0',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '800px', // Lebih lebar
                    height: '300px',
                    background: `radial-gradient(circle, rgba(212,175,55,0.25), transparent 70%)`,
                    pointerEvents: 'none',
                    zIndex: 0,
                    opacity: 0.5,
                }}
            />
            
            <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
                <Row gutter={[60, 40]}> {/* Gutter diperlebar */}
                    
                    {/* Column 1: Brand Info & Contact */}
                    <Col xs={24} md={12} lg={8} className="footer-col">
                        <h1 
                            style={{ 
                                fontSize: '40px', // Lebih besar
                                letterSpacing: '4px',
                                ...goldGradientText // Gradient Emas
                            }}
                        >
                            SORA & CO.
                        </h1>
                        <p style={{ fontSize: '15px', marginTop: '15px', marginBottom: '25px', lineHeight: '1.6', maxWidth: '350px' }}>
                            We craft the finest apparel where modern vision meets timeless artistry. Elevate your expression.
                        </p>
                        
                        {/* Detail Kontak */}
                        <div style={{ marginTop: '30px', borderLeft: `2px solid ${GOLD_ACCENT}`, paddingLeft: '15px' }}>
                            <p style={{ margin: '5px 0', display: 'flex', alignItems: 'center', color: '#fff', fontWeight: 600 }}>
                                <Phone size={16} style={{ marginRight: '10px', color: GOLD_ACCENT }} /> +62 812-XXXX-9000
                            </p>
                            <p style={{ margin: '5px 0', display: 'flex', alignItems: 'center', color: '#fff', fontWeight: 600 }}>
                                <Mail size={16} style={{ marginRight: '10px', color: GOLD_ACCENT }} /> contact@soraco.com
                            </p>
                        </div>

                        {/* Social Icons with Hover Effect */}
                        <div style={{ display: 'flex', gap: '30px', marginTop: '40px' }}>
                            {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                                <Link key={i} href="#" style={{ color: GOLD_ACCENT, transition: 'transform 0.3s ease' }} title={Icon.name}>
                                    <Icon size={28} // Icon lebih besar
                                        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.3) translateY(-3px)')}
                                        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                                    />
                                </Link>
                            ))}
                        </div>
                    </Col>

                    {/* Column 2: Quick Links */}
                    <Col xs={12} md={6} lg={4} className="footer-col">
                        <h3 style={{ fontSize: '20px', marginBottom: '30px', ...goldGradientText }}>Quick Links</h3>
                        {QUICK_LINKS.map((link) => (
                            <Link 
                                key={link.name} 
                                href={link.href} 
                                style={linkStyle} 
                                onMouseEnter={(e) => handleLinkHover(e, GOLD_ACCENT)} 
                                onMouseLeave={handleLinkLeave}
                            >
                                <ArrowRightOutlined style={{ fontSize: '14px', opacity: 0.5, transition: 'opacity 0.3s' }} /> {link.name}
                            </Link>
                        ))}
                    </Col>

                    {/* Column 3: Corporate Info */}
                    <Col xs={12} md={6} lg={4} className="footer-col">
                        <h3 style={{ fontSize: '20px', marginBottom: '30px', ...goldGradientText }}>Corporate</h3>
                        {CORPORATE_LINKS.map((link) => (
                            <Link 
                                key={link.name} 
                                href={link.href} 
                                style={linkStyle} 
                                onMouseEnter={(e) => handleLinkHover(e, GOLD_ACCENT)} 
                                onMouseLeave={handleLinkLeave}
                            >
                                <ArrowRightOutlined style={{ fontSize: '14px', opacity: 0.5, transition: 'opacity 0.3s' }} /> {link.name}
                            </Link>
                        ))}
                    </Col>
                    
                    {/* Column 4: Newsletter Subscription (Slicker Design) */}
                    <Col xs={24} md={12} lg={8} className="footer-col">
                        <h3 style={{ fontSize: '20px', marginBottom: '25px', ...goldGradientText }}>Exclusive Access</h3>
                        <p style={{ fontSize: '15px', color: '#b8b8b8', marginBottom: '20px' }}>
                            Join our private list for the latest collection drops and VIP offers.
                        </p>
                        
                        <form style={{ display: 'flex', gap: '0px' }} onSubmit={(e) => e.preventDefault()}>
                            <input 
                                ref={inputRef}
                                type="email" 
                                placeholder="Email Address" 
                                className="newsletter-input" // Class untuk GSAP
                                style={{
                                    padding: '12px 18px', 
                                    flex: 1, 
                                    borderRadius: '8px 0 0 8px', // Lebih rounded
                                    border: `1px solid ${GOLD_ACCENT}`, 
                                    backgroundColor: LIGHT_BG,
                                    color: '#fff',
                                    outline: 'none',
                                    boxShadow: '0 0 0px transparent',
                                    transition: 'border-color 0.3s, background-color 0.3s',
                                }} 
                                onFocus={(e) => {
                                    e.currentTarget.style.borderColor = '#fff';
                                    e.currentTarget.style.backgroundColor = DARK_BG;
                                }}
                                onBlur={(e) => {
                                    e.currentTarget.style.borderColor = GOLD_ACCENT;
                                    e.currentTarget.style.backgroundColor = LIGHT_BG;
                                }}
                            />
                            <Button 
                                type="primary" 
                                htmlType="submit"
                                style={{ 
                                    backgroundColor: GOLD_ACCENT, 
                                    color: '#000', 
                                    fontWeight: 'bold', 
                                    borderRadius: '0 8px 8px 0',
                                    height: '47px',
                                    minWidth: '110px',
                                    border: 'none',
                                    fontSize: '16px'
                                }}
                            >
                                Submit
                            </Button>
                        </form>

                        <p style={{ marginTop: '20px', fontSize: '13px', color: '#666' }}>
                           *Kami tidak akan pernah membagikan email Anda.
                        </p>
                    </Col>
                </Row>

                <Divider style={{ borderColor: '#333', margin: '60px 0 20px 0' }} />

                {/* Bottom Copyright - Dibuat lebih elegan di tengah */}
                <div style={{ textAlign: 'center', fontSize: '13px', color: '#666' }}>
                    <p style={{ margin: 0 }}>© 2025 PT. SORA & CO. All Rights Reserved.</p>
                    <p style={{ margin: 0, marginTop: '5px' }}>Crafted with passion in Jakarta, Indonesia.</p>
                </div>
            </div>
        </footer>
    );
}