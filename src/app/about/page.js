'use client';
import React, { useLayoutEffect, useRef } from 'react';
import { Row, Col, Card, Divider } from 'antd';
import { 
    SketchOutlined, 
    GlobalOutlined, 
    SafetyCertificateOutlined, 
    HeartOutlined,
    ExperimentOutlined,
    TeamOutlined, 
    HomeOutlined 
} from '@ant-design/icons';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// DATA CONSTANTS BARU & LENGKAP
// ==========================================

const GOLD_ACCENT = '#d4af37';

const CORE_VALUES = [
    { title: 'Integrity', desc: 'Kejujuran & transparansi dalam setiap jahitan.', icon: <SafetyCertificateOutlined /> },
    { title: 'Inclusivity', desc: 'Fashion elegan untuk semua karakter.', icon: <GlobalOutlined /> },
    { title: 'Innovation', desc: 'Selalu bergerak maju dengan desain visioner.', icon: <ExperimentOutlined /> },
    { title: 'Passion', desc: 'Dibuat dengan hati dan dedikasi penuh.', icon: <HeartOutlined /> },
];

const CRAFTSMANSHIP = [
    { title: '01. Sketching', desc: 'Ide visioner dituangkan dalam sketsa detail.' },
    { title: '02. Material Sourcing', desc: 'Kurasi kain premium dari sumber terbaik.' },
    { title: '03. Hand Crafting', desc: 'Pola dipotong dan dijahit oleh tangan ahli.' },
    { title: '04. Final Curation', desc: 'Inspeksi ketat demi kesempurnaan.' },
];

// --- TIMELINE DIUBAH (Hanya 2025 yang diisi) ---
const TIMELINE = [
    { year: '2025', title: 'The Genesis', desc: 'Lahirnya visi SORA & CO. untuk mendefinisikan ulang elegansi.' },
    { year: '2026', title: 'Expansion', desc: 'Coming Soon: Membuka gerai fisik pertama di Jakarta Selatan.' },
    { year: '2027', title: 'Global Stage', desc: 'Coming Soon: Debut koleksi di panggung fashion internasional.' },
    { year: '2028', title: 'Legacy Built', desc: 'Coming Soon: Menjadi ikon lifestyle mewah yang berkelanjutan.' },
];

// --- FOTO TIM DIUBAH MENGGUNAKAN PLACEHOLDER ---
const TEAM_MEMBERS = [
    { name: 'Vanessa', role: 'Ceo', img: 'ceo.jpeg' }, 
    { name: 'Nicolas Nelson Huang', role: 'Head Leader', img: 'head.jpeg' }, 
    { name: 'Billy glen ', role: 'Material Specialist', img: 'Material.jpeg' }, 
];

// --- FOTO STUDIO DIUBAH MENGGUNAKAN PLACEHOLDER ---
const STUDIO_INFO = {
    title: 'The Atelier: Where Ideas Take Form',
    desc: 'Studio kami dirancang sebagai perpaduan antara kemewahan klasik dan minimalis modern. Ini bukan hanya tempat bekerja, tetapi kuil bagi kreativitas, di mana cahaya alami bertemu dengan tekstur premium untuk menginspirasi setiap karya.',
    img: 'gedung.jpeg', 
};

export default function AboutPage() {
    const containerRef = useRef(null);
    
    // Refs untuk section animasi
    const heroRef = useRef(null);
    const valuesRef = useRef(null);
    const processRef = useRef(null);
    const teamRef = useRef(null); 
    const studioRef = useRef(null); 
    const timelineRef = useRef(null);

    // Styling Gradient Emas untuk Header
    const goldGradientText = {
        background: 'linear-gradient(45deg, #BF953F, #FCF6BA, #AA771C)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        fontWeight: '700',
    };

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            
            // 1. Hero Animation (SAMA)
            const tlHero = gsap.timeline();
            tlHero.fromTo('.hero-text', 
                { y: 100, opacity: 0 },
                { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: 'power4.out' }
            ).fromTo('.hero-image',
                { scale: 1.2, opacity: 0 },
                { scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out' },
                "-=1"
            );

            // 2. Values Cards Stagger
            gsap.fromTo('.value-card', 
                { y: 50, opacity: 0 },
                {
                    y: 0, 
                    opacity: 1, 
                    duration: 0.8, 
                    stagger: 0.1, 
                    ease: 'back.out(1.7)',
                    scrollTrigger: { trigger: valuesRef.current, start: 'top 80%' }
                }
            );

            // 3. Process Steps Stagger
            gsap.fromTo('.process-step',
                { x: -50, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 1,
                    stagger: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: processRef.current, start: 'top 75%' }
                }
            );

            // 4. Team Members Reveal 
            gsap.fromTo('.team-member-card',
                { opacity: 0, scale: 0.8 },
                {
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'elastic.out(1, 0.5)',
                    scrollTrigger: { trigger: teamRef.current, start: 'top 70%' }
                }
            );
            
       
            gsap.fromTo('.studio-section-content',
                { opacity: 0, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.2,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: studioRef.current, start: 'top 70%' }
                }
            );

            gsap.fromTo('.timeline-item',
                { opacity: 0, x: -30 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    stagger: 0.3,
                    scrollTrigger: { trigger: timelineRef.current, start: 'top 80%' }
                }
            );

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} style={{ backgroundColor: '#0f0f0f', color: '#fff', overflowX: 'hidden' }}>
            
        
            <style jsx global>{`
                /* Card General Style (Glassmorphism + Gold) */
                .luxury-card {
                    background: rgba(20, 20, 20, 0.6) !important;
                    backdrop-filter: blur(5px);
                    border: 1px solid rgba(51, 51, 51, 0.5) !important;
                    border-radius: 16px !important;
                    transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1) !important;
                }
                .luxury-card:hover {
                    border-color: ${GOLD_ACCENT} !important;
                    transform: translateY(-5px);
                    box-shadow: 0 10px 30px rgba(212, 175, 55, 0.25);
                }
                
                /* Timeline Styling */
                .timeline-container::before {
                    content: '';
                    position: absolute;
                    left: 20px;
                    top: 0;
                    bottom: 0;
                    width: 3px;
                    background: linear-gradient(to bottom, ${GOLD_ACCENT}, #333 80%);
                    z-index: 0;
                }
                @media (max-width: 768px) {
                   .timeline-container::before { left: 15px; }
                }
                
                /* Image Hover Effect untuk Tim */
                .team-img-container {
                    width: 150px;
                    height: 150px;
                    border-radius: 50%;
                    overflow: hidden;
                    margin: 0 auto 20px;
                    border: 3px solid ${GOLD_ACCENT};
                    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5);
                    transition: all 0.3s ease;
                }
                .team-member-card:hover .team-img-container {
                    transform: scale(1.05);
                    box-shadow: 0 0 25px rgba(212, 175, 55, 0.5);
                }
                .team-member-card img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
            `}</style>

            <div ref={heroRef} style={{ 
                padding: '120px 20px 80px', 
                minHeight: '80vh', 
                display: 'flex', 
                alignItems: 'center',
                background: `radial-gradient(circle at top left, rgba(20, 20, 20, 0.8) 0%, #0f0f0f 70%)`
            }}>
                <Row gutter={[64, 48]} align="middle" justify="center" style={{ maxWidth: '1300px', margin: '0 auto' }}>
                    <Col xs={24} md={12}>
                        <h1 className="hero-text" style={{ 
                            fontSize: 'clamp(3rem, 5vw, 4.5rem)', 
                            fontFamily: "'Cinzel', serif", 
                            ...goldGradientText, 
                            lineHeight: '1.1',
                            marginBottom: '20px' 
                        }}>
                            Crafting Legacy <br /> Through Style
                        </h1>
                        <p className="hero-text" style={{ fontSize: '1.1rem', opacity: 0.9, lineHeight: '1.8', fontFamily: 'Poppins, sans-serif', color: '#f0f0f0' }}>
                            SORA & CO. bukan sekadar label fashion, melainkan manifestasi dari 
                            seni, detail, dan ekspresi diri. Setiap karya adalah dialog antara 
                            tradisi klasik dan visi masa depan, dirancang untuk individu yang menghargai 
                            keunggulan.
                        </p>
                        <div className="hero-text" style={{ width: '100px', height: '3px', background: GOLD_ACCENT, marginTop: '30px', boxShadow: `0 0 10px ${GOLD_ACCENT}` }} />
                    </Col>
                    
                    <Col xs={24} md={10}>
                        <div className="hero-image" style={{ 
                            position: 'relative', 
                            borderRadius: '20px', 
                            overflow: 'hidden', 
                            border: `1px solid rgba(212,175,55,0.3)`,
                            boxShadow: '0 30px 60px rgba(0,0,0,0.7)'
                        }}>
                            <img 
                                src="/Soraandco-removebg-preview.png" 
                                alt="About Sora & Co"
                                style={{ width: '100%', height: 'auto', display: 'block', filter: 'brightness(0.95)' }}
                            />
                            <div style={{ 
                                position: 'absolute', inset: 0, 
                                background: 'linear-gradient(to top, #0f0f0f 0%, transparent 40%)' 
                            }} />
                        </div>
                    </Col>
                </Row>
            </div>

            {/* ================= 2. VALUES SECTION ================= */}
            <div ref={valuesRef} style={{ padding: '100px 20px', background: '#1a1a1a' }}>
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '2.5rem', ...goldGradientText, color: '#fff' }}>
                        Core <span style={{ color: GOLD_ACCENT }}>Principles</span>
                    </h2>
                    <p style={{ opacity: 0.8, color: '#ccc' }}>Prinsip yang menjadi jiwa dan komitmen di setiap karya kami.</p>
                </div>

                <Row gutter={[32, 32]} justify="center" style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    {CORE_VALUES.map((val, i) => (
            <Col xs={24} sm={12} md={6} key={i}>
                <Card 
                    className="luxury-card value-card" 
                    variant="borderless" 
                    styles={{ body: { padding: '30px 20px', textAlign: 'center' } }}
                >
                    <div style={{ fontSize: '3rem', color: GOLD_ACCENT, marginBottom: '20px' }}>
                        {val.icon}
                    </div>
                                <h3 style={{ color: '#fff', fontSize: '1.3rem', marginBottom: '10px', fontFamily: "'Cinzel', serif" }}>
                                    {val.title}
                                </h3>
                                <p style={{ color: '#aaa', fontSize: '1rem', margin: 0 }}>{val.desc}</p>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* ================= 3. MEET THE VISIONARIES (TIM DENGAN 3 ANGGOTA & PLACEHOLDER) ================= */}
            <div ref={teamRef} style={{ padding: '100px 20px', backgroundColor: '#0f0f0f' }}>
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <TeamOutlined style={{ fontSize: '30px', color: GOLD_ACCENT, marginBottom: '10px' }} />
                    <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '2.5rem', ...goldGradientText }}>
                        Meet the Visionaries
                    </h2>
                    <p style={{ opacity: 0.8, color: '#ccc' }}>Sosok di balik setiap inovasi dan detail kualitas.</p>
                </div>

                <Row gutter={[48, 48]} justify="center" style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    {TEAM_MEMBERS.map((member, i) => (
                        <Col xs={24} sm={12} md={8} key={i}>
                            <Card className="luxury-card team-member-card" variant="borderless" styles={{ body: { padding: '30px', textAlign: 'center' } }}>
                                <div className="team-img-container">
                                    <img 
                                        src={member.img} 
                                        alt={member.name}
                                    />
                                </div>
                                <h3 style={{ color: '#fff', fontSize: '1.4rem', marginBottom: '5px', fontFamily: "'Cinzel', serif" }}>
                                    {member.name}
                                </h3>
                                <p style={{ color: GOLD_ACCENT, fontSize: '1rem', fontWeight: 'bold' }}>{member.role}</p>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div>


           
            <div ref={studioRef} style={{ padding: '100px 20px', background: '#1a1a1a' }}>
                <Row gutter={[48, 48]} align="middle" justify="center" style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <Col xs={24} md={10} className="studio-section-content">
                        <div style={{ 
                            position: 'relative', 
                            borderRadius: '20px', 
                            overflow: 'hidden',
                            boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
                            border: `2px solid ${GOLD_ACCENT}`
                        }}>
                            <img 
                                src={STUDIO_INFO.img} // Menggunakan placeholder URL
                                alt="Sora & Co. Studio"
                                style={{ width: '100%', height: 'auto', display: 'block' }}
                            />
                        </div>
                    </Col>
                    <Col xs={24} md={12} className="studio-section-content">
                        <HomeOutlined style={{ fontSize: '30px', color: GOLD_ACCENT, marginBottom: '10px' }} />
                        <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '2.5rem', ...goldGradientText }}>
                            {STUDIO_INFO.title}
                        </h2>
                        <p style={{ color: '#ccc', fontSize: '1.1rem', lineHeight: '1.8' }}>
                            {STUDIO_INFO.desc}
                        </p>
                        <Divider style={{ borderColor: GOLD_ACCENT, margin: '20px 0' }} />
                        <p style={{ color: '#999', margin: 0 }}>** Alamat Pusat: Jakarta Selatan, Indonesia</p>
                    </Col>
                </Row>
            </div>

            {/* ================= 5. PROCESS SECTION ================= */}
            <div ref={processRef} style={{ padding: '100px 20px', backgroundColor: '#0f0f0f' }}>
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <SketchOutlined style={{ fontSize: '30px', color: GOLD_ACCENT, marginBottom: '10px' }} />
                    <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '2.5rem', color: '#fff' }}>
                        The Art of Crafting
                    </h2>
                    <p style={{ opacity: 0.8, color: '#ccc' }}>Filosofi detail dari sketsa hingga inspeksi akhir.</p>
                </div>

                <Row gutter={[32, 32]} justify="center" style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    {CRAFTSMANSHIP.map((step, i) => (
                        <Col xs={24} sm={12} key={i} className="process-step">
                            <div className="luxury-card" style={{ padding: '25px', marginBottom: '20px' }}>
                                <span style={{ color: GOLD_ACCENT, fontSize: '2.5rem', fontFamily: 'Cinzel, serif', display: 'block', marginBottom: '10px' }}>
                                    {step.title.split('.')[0]}
                                </span>
                                <h3 style={{ color: '#fff', fontSize: '1.2rem', fontFamily: "'Cinzel', serif", marginBottom: '8px' }}>
                                    {step.title.split('. ')[1] || step.title}
                                </h3>
                                <p style={{ color: '#ccc', margin: 0, lineHeight: '1.6' }}>{step.desc}</p>
                            </div>
                        </Col>
                    ))}
                </Row>
            </div>

            {/* ================= 6. TIMELINE SECTION (DIUBAH) ================= */}
            <div ref={timelineRef} style={{ padding: '100px 20px 150px', background: '#1a1a1a' }}>
                <h2 style={{ textAlign: 'center', fontFamily: "'Cinzel', serif", fontSize: '2.5rem', ...goldGradientText, marginBottom: '80px' }}>
                    Our Journey
                </h2>

                <div className="timeline-container" style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', paddingLeft: '40px' }}>
                    {TIMELINE.map((item, i) => (
                        <div key={i} className="timeline-item" style={{ marginBottom: '50px', position: 'relative' }}>
                            {/* Dot Indicator */}
                            <div style={{ 
                                position: 'absolute', 
                                left: '-26px', 
                                top: '5px', 
                                width: '16px', 
                                height: '16px', 
                                background: '#1a1a1a', 
                                border: '3px solid', 
                                // Warna border berbeda untuk "Coming Soon"
                                borderColor: i === 0 ? GOLD_ACCENT : '#555', 
                                borderRadius: '50%',
                                zIndex: 1
                            }} />
                            
                            <span style={{ color: GOLD_ACCENT, fontWeight: 'bold', fontSize: '1.2rem', fontFamily: 'Cinzel, serif' }}>{item.year}</span>
                            <h3 style={{ 
                                color: i === 0 ? '#fff' : '#999', 
                                fontSize: '1.6rem', 
                                fontFamily: "'Cinzel', serif", 
                                margin: '5px 0' 
                            }}>
                                {item.title}
                            </h3>
                            <p style={{ color: i === 0 ? '#999' : '#666', fontSize: '1rem' }}>
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}