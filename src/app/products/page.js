'use client';
import React, { useState, useEffect, useRef } from 'react';
import {
    Row, Col, Card, Button, Select, Input, Pagination, Modal, message, 
    Badge, Slider, Empty, Tooltip, Tag
} from 'antd';
import {
    ShoppingOutlined, AppstoreOutlined, BarsOutlined, EyeOutlined,
    HeartOutlined, HeartFilled, SearchOutlined, ReloadOutlined, LockOutlined, LoginOutlined, FilterOutlined
} from '@ant-design/icons';
import { gsap } from 'gsap';
import { useRouter } from 'next/navigation'; 
import { useCart } from '../context/CartContext'; 
import { useAuth } from '../context/AuthContext'; 
import productsData from '../utils/productsData';

// --- STYLING CONSTANTS ---
const GOLD_ACCENT = '#d4af37';
const DARK_BG = '#0f0f0f';
const GLASS_BG = 'rgba(20, 20, 20, 0.8)';

// Styling Gradient Emas untuk Header
const goldGradientText = {
    background: 'linear-gradient(45deg, #BF953F, #FCF6BA, #AA771C)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: '700',
    fontFamily: "'Cinzel', serif",
};

const CATEGORIES = [
    { value: 'All', label: 'All Collection' },
    { value: 'Atasan', label: 'Tops' },
    { value: 'Bawahan', label: 'Bottoms' },
    { value: 'Outerwear', label: 'Outerwear' },
    { value: 'Aksesori', label: 'Accessories' },
    { value: 'Footwear', label: 'Footwear' },
];

const SORT_OPTIONS = [
    { value: 'default', label: 'Recommended' },
    { value: 'low', label: 'Price: Low to High' },
    { value: 'high', label: 'Price: High to Low' },
    { value: 'az', label: 'Name: A - Z' },
];

export default function ProductsPage() {
    const { addToCart } = useCart();
    const { user } = useAuth();
    const router = useRouter(); 
    const containerRef = useRef(null);

    // STATES
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [sort, setSort] = useState('default');
    const [grid, setGrid] = useState(4); // Default 4 grid biar lebih compact dan mewah
    const [page, setPage] = useState(1);
    const [priceRange, setPriceRange] = useState([0, 5000000]); // Range harga diperbesar
    const [wishlist, setWishlist] = useState([]);
    
    // State Modal
    const [quickItem, setQuickItem] = useState(null);
    const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

    const pageSize = 12;

    // FILTER LOGIC
    const filteredProducts = productsData
        .filter((p) => (category === 'All' ? true : p.category === category))
        .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
        .filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])
        .sort((a, b) => {
            if (sort === 'low') return a.price - b.price;
            if (sort === 'high') return b.price - a.price;
            if (sort === 'az') return a.name.localeCompare(b.name);
            return 0;
        });

    const paginatedProducts = filteredProducts.slice((page - 1) * pageSize, page * pageSize);

    const handleReset = () => {
        setSearch('');
        setCategory('All');
        setSort('default');
        setPriceRange([0, 5000000]);
        setPage(1);
        message.info({ content: 'Filter has been reset', style: { marginTop: '10vh' } });
    };

    useEffect(() => {
        if (containerRef.current) {
            gsap.fromTo(
                containerRef.current.children,
                { opacity: 0, y: 30, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, stagger: 0.05, duration: 0.6, ease: 'back.out(1.2)' }
            );
        }
    }, [page, category, sort, priceRange, search, grid]); // Re-run animasi saat filter/grid berubah

    // 🔒 GUARDED ACTIONS
    const checkAuth = () => {
        if (!user) {
             setIsLoginModalOpen(true); 
             return false;
        }
        return true;
    };

    const addWithNotify = (item) => {
        if (!checkAuth()) return; 
        addToCart(item);
        message.success({
            content: `${item.name} added to cart ✨`,
            style: { marginTop: '10vh', backgroundColor: GOLD_ACCENT, color: '#000', fontWeight: 600 },
            duration: 2,
        });
    };

    const toggleWishlist = (id) => {
        if (!checkAuth()) return; 

        if (wishlist.includes(id)) {
            setWishlist(prev => prev.filter(itemId => itemId !== id));
            message.info({ content: 'Removed from wishlist', style: { marginTop: '10vh' } });
        } else {
            setWishlist(prev => [...prev, id]);
            message.success({ content: 'Added to wishlist ❤️', style: { marginTop: '10vh' } });
        }
    };

    return (
        <div style={{ backgroundColor: DARK_BG, color: '#fff', minHeight: '100vh', padding: '120px 5% 60px' }}>
            <style jsx global>{`
                /* --- Global Override --- */
                .filter-panel { 
                    background: rgba(20, 20, 20, 0.6); 
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(212, 175, 55, 0.2); 
                    border-radius: 16px; 
                    padding: 30px; 
                    margin-bottom: 50px; 
                    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                }
                
                /* --- Product Card Ultimate --- */
                .product-card { 
                    background-color: #141414 !important; 
                    border: 1px solid #2a2a2a !important; 
                    border-radius: 12px !important; 
                    overflow: hidden; 
                    transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1) !important; 
                }
                .product-card:hover { 
                    transform: translateY(-8px); 
                    border-color: ${GOLD_ACCENT} !important; 
                    box-shadow: 0 15px 40px rgba(212, 175, 55, 0.15) !important; 
                }
                .product-card .ant-card-cover { overflow: hidden; }
                .product-card img { transition: transform 0.7s ease !important; }
                .product-card:hover img { transform: scale(1.1) !important; }

                /* --- Action Buttons Overlay --- */
                .card-actions {
                    position: absolute;
                    top: 15px;
                    right: -50px; /* Sembunyi di kanan */
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                    transition: right 0.3s ease;
                    z-index: 10;
                }
                .product-card:hover .card-actions {
                    right: 15px; /* Muncul saat hover */
                }
                .action-btn {
                    background: rgba(255,255,255,0.9) !important;
                    border: none !important;
                    color: #000 !important;
                    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                }
                .action-btn:hover {
                    background: ${GOLD_ACCENT} !important;
                    color: #fff !important;
                }

                /* --- Pagination & Inputs --- */
                .ant-pagination-item-active { border-color: ${GOLD_ACCENT} !important; background: transparent !important; }
                .ant-pagination-item-active a { color: ${GOLD_ACCENT} !important; }
                .ant-pagination-item a { color: #666; }
                
                .ant-select-selector { background-color: #0f0f0f !important; border-color: #333 !important; color: #fff !important; border-radius: 8px !important; height: 45px !important; display: flex !important; align-items: center !important; }
                .ant-input-affix-wrapper { background-color: #0f0f0f !important; border-color: #333 !important; color: #fff !important; border-radius: 8px !important; height: 45px !important; }
                .ant-input { background-color: transparent !important; color: #fff !important; }
                
                /* --- Slider --- */
                .ant-slider-track { background-color: ${GOLD_ACCENT} !important; }
                .ant-slider-handle { border-color: ${GOLD_ACCENT} !important; }
                .ant-slider-rail { background-color: #333 !important; }
            `}</style>

            {/* HEADER */}
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                <h1 style={{ fontSize: '4rem', marginBottom: '10px', ...goldGradientText }}>
                    The Collection
                </h1>
                <p style={{ color: '#aaa', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
                    Explore our exclusive selection of premium apparel, curated for the modern connoisseur.
                </p>
                <div style={{ width: '100px', height: '3px', background: GOLD_ACCENT, margin: '20px auto' }}></div>
            </div>

            {/* FILTERS PANEL (GLASSMORPHISM) */}
            <div className="filter-panel">
                <Row gutter={[24, 24]} align="middle">
                    {/* Search */}
                    <Col xs={24} md={6}>
                        <Input 
                            prefix={<SearchOutlined style={{ color: GOLD_ACCENT }} />} 
                            placeholder="Search by name..." 
                            value={search} 
                            onChange={(e) => { setSearch(e.target.value); setPage(1); }} 
                            size="large" 
                            allowClear 
                        />
                    </Col>
                    
                    {/* Category */}
                    <Col xs={12} md={4}>
                        <Select 
                            style={{ width: '100%' }} 
                            value={category} 
                            onChange={(v) => { setCategory(v); setPage(1); }} 
                            options={CATEGORIES} 
                            size="large" 
                            suffixIcon={<FilterOutlined style={{ color: '#666' }} />}
                        />
                    </Col>
                    
                    {/* Sort */}
                    <Col xs={12} md={4}>
                        <Select 
                            style={{ width: '100%' }} 
                            value={sort} 
                            onChange={(v) => { setSort(v); setPage(1); }} 
                            options={SORT_OPTIONS} 
                            size="large" 
                        />
                    </Col>
                    
                    {/* Price Slider */}
                    <Col xs={24} md={6}>
                        <div style={{ padding: '0 15px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', color: GOLD_ACCENT, fontSize: '13px', marginBottom: '5px', fontWeight: 600 }}>
                                <span>Rp {priceRange[0].toLocaleString()}</span>
                                <span>Rp {priceRange[1].toLocaleString()}</span>
                            </div>
                            <Slider 
                                range 
                                min={0} 
                                max={5000000} 
                                step={50000} 
                                value={priceRange} 
                                onChange={(v) => { setPriceRange(v); setPage(1); }} 
                            />
                        </div>
                    </Col>
                    
                    {/* Grid & Reset Controls */}
                    <Col xs={24} md={4} style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
                        <Tooltip title="Reset Filters">
                            <Button 
                                shape="circle" 
                                icon={<ReloadOutlined />} 
                                onClick={handleReset} 
                                size="large"
                                style={{ background: 'transparent', borderColor: '#333', color: '#888' }} 
                            />
                        </Tooltip>
                        <div style={{ background: '#0f0f0f', borderRadius: '8px', padding: '4px', border: '1px solid #333' }}>
                            <Button 
                                type="text" 
                                onClick={() => setGrid(3)} 
                                icon={<AppstoreOutlined style={{ fontSize: '18px' }} />} 
                                style={{ color: grid === 3 ? GOLD_ACCENT : '#555' }} 
                            />
                            <Button 
                                type="text" 
                                onClick={() => setGrid(4)} 
                                icon={<BarsOutlined rotate={90} style={{ fontSize: '18px' }} />} 
                                style={{ color: grid === 4 ? GOLD_ACCENT : '#555' }} 
                            />
                        </div>
                    </Col>
                </Row>
            </div>

            {/* PRODUCTS GRID */}
            {paginatedProducts.length === 0 ? (
                <div style={{ padding: '100px 0', textAlign: 'center' }}>
                    <Empty 
                        image={Empty.PRESENTED_IMAGE_SIMPLE} 
                        description={<span style={{ color: '#888', fontSize: '1.1rem' }}>No products found matching your criteria.</span>}
                    >
                        <Button type="primary" size="large" onClick={handleReset} style={{ backgroundColor: GOLD_ACCENT, color: '#000', border: 'none', marginTop: '20px' }}>
                            Clear All Filters
                        </Button>
                    </Empty>
                </div>
            ) : (
                <div ref={containerRef}>
                    <Row gutter={[32, 48]}>
                        {paginatedProducts.map((p) => (
                            <Col key={p.id} xs={24} sm={12} md={8} lg={24 / grid}>
                                <Badge.Ribbon 
                                    text={p.stock === 0 ? "Sold Out" : (p.id % 3 === 0 ? "New Arrival" : "")}
                                    color={p.stock === 0 ? "#333" : (p.id % 3 === 0 ? GOLD_ACCENT : "transparent")}
                                    style={{ display: (p.stock === 0 || p.id % 3 === 0) ? 'block' : 'none', top: '10px' }}
                                >
                                    <Card
                                        hoverable
                                        variant="borderless"
                                        className="product-card"
                                        cover={
                                            <div style={{ position: 'relative', height: grid === 4 ? '300px' : '380px', overflow: 'hidden' }}>
                                                <img 
                                                    alt={p.name} 
                                                    src={p.img} 
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                                />
                                                
                                                {/* Floating Actions (Muncul saat Hover) */}
                                                <div className="card-actions">
                                                    <Tooltip title="Quick View" placement="left">
                                                        <Button 
                                                            className="action-btn" 
                                                            shape="circle" 
                                                            size="large"
                                                            icon={<EyeOutlined />} 
                                                            onClick={() => { setQuickItem(p); setIsQuickViewOpen(true); }} 
                                                        />
                                                    </Tooltip>
                                                    <Tooltip title={wishlist.includes(p.id) ? "Remove from Wishlist" : "Add to Wishlist"} placement="left">
                                                        <Button 
                                                            className="action-btn" 
                                                            shape="circle" 
                                                            size="large"
                                                            icon={wishlist.includes(p.id) ? <HeartFilled style={{ color: '#ff4d4f' }} /> : <HeartOutlined />} 
                                                            onClick={() => toggleWishlist(p.id)} 
                                                        />
                                                    </Tooltip>
                                                </div>
                                                
                                                {/* Quick Add Overlay (Opsional, jika ingin tombol langsung di gambar) */}
                                                {/* <div style={{ position: 'absolute', bottom: 0, width: '100%', padding: '10px', background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)' }}> ... </div> */}
                                            </div>
                                        }
                                        styles={{ body: { padding: '20px 15px', textAlign: 'center' } }}
                                    >
                                        <div style={{ marginBottom: '8px' }}>
                                            <Tag color="#222" style={{ border: '1px solid #333', color: '#888', borderRadius: '4px' }}>
                                                {p.category}
                                            </Tag>
                                        </div>
                                        
                                        <h3 style={{ color: '#fff', fontSize: '1.15rem', marginBottom: '5px', fontFamily: "'Cinzel', serif", whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                            {p.name}
                                        </h3>
                                        
                                        <div style={{ marginBottom: '15px' }}>
                                            <span style={{ color: GOLD_ACCENT, fontSize: '1.2rem', fontWeight: 'bold' }}>
                                                Rp {p.price.toLocaleString()}
                                            </span>
                                        </div>
                                        
                                        <Button 
                                            block 
                                            disabled={p.stock === 0}
                                            icon={<ShoppingOutlined />} 
                                            onClick={() => addWithNotify(p)} 
                                            style={{
                                                backgroundColor: p.stock === 0 ? '#222' : 'transparent',
                                                color: p.stock === 0 ? '#555' : GOLD_ACCENT,
                                                borderColor: p.stock === 0 ? '#333' : GOLD_ACCENT,
                                                height: '45px',
                                                fontWeight: '600',
                                                borderRadius: '8px',
                                                transition: 'all 0.3s ease'
                                            }}
                                            onMouseEnter={(e) => { if(p.stock > 0) { e.currentTarget.style.backgroundColor = GOLD_ACCENT; e.currentTarget.style.color = '#000'; } }}
                                            onMouseLeave={(e) => { if(p.stock > 0) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = GOLD_ACCENT; } }}
                                        >
                                            {p.stock === 0 ? "Out of Stock" : "Add to Cart"}
                                        </Button>
                                    </Card>
                                </Badge.Ribbon>
                            </Col>
                        ))}
                    </Row>

                    <div style={{ textAlign: 'center', marginTop: '80px' }}>
                        <Pagination 
                            current={page} 
                            pageSize={pageSize} 
                            total={filteredProducts.length} 
                            onChange={(p) => setPage(p)} 
                            showSizeChanger={false} 
                        />
                    </div>
                </div>
            )}

            {/* === MODAL 1: QUICK VIEW (Ultimate) === */}
            <Modal
                open={isQuickViewOpen}
                footer={null}
                onCancel={() => setIsQuickViewOpen(false)}
                centered
                width={900}
                styles={{ 
                    content: { backgroundColor: '#141414', border: `1px solid ${GOLD_ACCENT}`, padding: 0, borderRadius: '16px', overflow: 'hidden' }, 
                    mask: { backdropFilter: 'blur(8px)', background: 'rgba(0,0,0,0.7)' } 
                }}
                closeIcon={<span style={{ color: '#fff', fontSize: '20px', marginRight: '10px', marginTop: '10px' }}>×</span>}
            >
                {quickItem && (
                    <Row>
                        <Col xs={24} md={12}>
                            <img 
                                src={quickItem.img} 
                                alt={quickItem.name} 
                                style={{ width: '100%', height: '100%', minHeight: '500px', objectFit: 'cover' }} 
                            />
                        </Col>
                        <Col xs={24} md={12} style={{ padding: '50px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                            <div style={{ marginBottom: '20px' }}>
                                <Tag color={GOLD_ACCENT} style={{ color: '#000', fontWeight: 'bold' }}>{quickItem.category}</Tag>
                                {quickItem.stock > 0 && <Tag color="green">In Stock: {quickItem.stock}</Tag>}
                            </div>
                            
                            <h2 style={{ color: '#fff', fontFamily: "'Cinzel', serif", fontSize: '2.5rem', marginBottom: '10px' }}>
                                {quickItem.name}
                            </h2>
                            
                            <p style={{ color: '#aaa', lineHeight: '1.6', marginBottom: '30px' }}>
                                Experience the finest quality with our {quickItem.name}. Designed for elegance and crafted with precision to ensure you stand out in every occasion.
                            </p>
                            
                            <h3 style={{ color: GOLD_ACCENT, fontSize: '2rem', marginBottom: '40px', fontWeight: 'bold' }}>
                                Rp {quickItem.price.toLocaleString()}
                            </h3>
                            
                            <div style={{ display: 'flex', gap: '15px' }}>
                                <Button 
                                    type="primary" size="large" icon={<ShoppingOutlined />} 
                                    onClick={() => { 
                                        if(checkAuth()) { 
                                            addWithNotify(quickItem); 
                                            setIsQuickViewOpen(false); 
                                        } 
                                    }}
                                    disabled={quickItem.stock === 0}
                                    style={{ 
                                        backgroundColor: GOLD_ACCENT, 
                                        color: '#000', 
                                        border: 'none', 
                                        height: '55px', 
                                        fontWeight: 'bold', 
                                        flex: 1,
                                        fontSize: '1.1rem'
                                    }}
                                >
                                    {quickItem.stock === 0 ? "Out of Stock" : "Add to Cart"}
                                </Button>
                                <Button 
                                    size="large" 
                                    icon={wishlist.includes(quickItem.id) ? <HeartFilled style={{ color: '#ff4d4f' }} /> : <HeartOutlined />}
                                    onClick={() => toggleWishlist(quickItem.id)}
                                    style={{ 
                                        backgroundColor: 'transparent', 
                                        borderColor: '#333', 
                                        color: '#fff', 
                                        height: '55px',
                                        width: '55px'
                                    }}
                                />
                            </div>
                        </Col>
                    </Row>
                )}
            </Modal>

            {/* === MODAL 2: PERINGATAN LOGIN (SATPAM) === */}
            <Modal
                title={<span style={{ color: GOLD_ACCENT, fontSize: '1.3rem' }}><LockOutlined /> Akses Terbatas</span>}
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
                        onClick={() => router.push('/login')}
                        style={{ backgroundColor: GOLD_ACCENT, color: '#000', fontWeight: 'bold', border: 'none' }}
                    >
                        Login Sekarang
                    </Button>
                ]}
                centered
                styles={{ 
                    content: { backgroundColor: '#141414', border: `1px solid ${GOLD_ACCENT}`, borderRadius: '12px' },
                    header: { backgroundColor: 'transparent', borderBottom: '1px solid #333' }
                }}
            >
                <div style={{ textAlign: 'center', padding: '30px 0' }}>
                    <p style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '10px' }}>
                        Maaf, fitur ini memerlukan akses akun.
                    </p>
                    <p style={{ color: '#888' }}>
                        Silakan login untuk menambahkan item ke keranjang atau wishlist Anda.
                    </p>
                </div>
            </Modal>
        </div>
    );
}