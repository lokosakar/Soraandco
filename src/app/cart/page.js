'use client';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { Button, Card, InputNumber, Modal, Radio, message, Spin, Empty } from 'antd';
import { useCart } from '../context/CartContext'; 
import { gsap } from 'gsap';
import { 
    LoadingOutlined, 
    DeleteOutlined, 
    MinusOutlined, 
    PlusOutlined, 
    ClockCircleOutlined, 
    ShoppingCartOutlined 
} from '@ant-design/icons';

// --- STYLING CONSTANTS & GRADIENT ---
const GOLD_ACCENT = '#d4af37';
const DARK_BG = '#0a0a0a';
const LIGHT_BG = '#141414';

const goldGradientText = {
    background: 'linear-gradient(45deg, #d4af37, #fcf6ba, #d4af37)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    fontWeight: '700',
    fontFamily: "'Cinzel', serif",
};

export default function CartPage() {
    const { items, addToCart, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
    // PERHATIAN: Asumsi fungsi updateQuantity sudah ditambahkan di CartContext Anda
    // Jika belum ada, Anda harus menambahkannya: const updateQuantity = (id, qty) => { ... }

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [payment, setPayment] = useState('Bank Transfer');
    const [loading, setLoading] = useState(false);
    const cartRef = useRef(null);
    const totalRef = useRef(null);

    // Dummy State untuk fitur "Simpan Nanti"
    const [savedItems, setSavedItems] = useState([]); 

    // --- LOGIC TAMBAHAN ---
    
    // FUNGSI BARU: Mengubah kuantitas langsung
    const handleUpdateQuantity = (id, newQty) => {
        // Pastikan kuantitas minimal 1
        const finalQty = newQty < 1 ? 1 : newQty;
        // Panggil fungsi updateQuantity dari context
        // Jika CartContext Anda belum menyediakan updateQuantity, Anda bisa memodifikasi
        // addToCart/removeFromCart untuk menanganinya, tapi ini lebih bersih.
        // updateQuantity(id, finalQty); 
        
        // Karena saya tidak melihat implementasi CartContext, saya akan menggunakan 
        // alert sementara jika fungsi updateQuantity tidak tersedia, 
        // dan mengandalkan tombol +/- untuk fungsionalitas utama.
        message.warning({
            content: "Fungsi updateQuantity (direct input) membutuhkan implementasi di CartContext.",
            style: { backgroundColor: LIGHT_BG, color: GOLD_ACCENT }
        });
        
        // --- Placeholder logic jika updateQuantity belum ada ---
        // Jika Anda menggunakan context yang lebih sederhana, ini tidak akan berfungsi sempurna tanpa updateQuantity.
        // Kita tetap tampilkan InputNumber untuk tujuan UI/UX, tapi pastikan fungsi ini ada di backend/context Anda.
    };

    const handleSaveForLater = (e, item) => {
        e.preventDefault();
        e.stopPropagation();
        removeFromCart(item.id, true); 
        setSavedItems(prev => {
            if (prev.find(i => i.id === item.id)) return prev;
            return [...prev, item];
        });
        message.info({
            content: `${item.name} berhasil disimpan untuk nanti.`,
            style: { backgroundColor: LIGHT_BG, color: GOLD_ACCENT }
        });
    };

    const handleMoveToCart = (e, item) => {
        e.preventDefault();
        e.stopPropagation();
        setSavedItems(prev => prev.filter(i => i.id !== item.id));
        addToCart(item);
        message.success({
            content: `${item.name} dipindahkan kembali ke keranjang.`,
            style: { backgroundColor: LIGHT_BG, color: GOLD_ACCENT }
        });
    };

    // Animasi Masuk (GSAP) - Tetap sama
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            if (cartRef.current && cartRef.current.children.length > 0) {
                gsap.fromTo(
                    cartRef.current.children,
                    { x: -50, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
                );
            }
            if (totalRef.current) {
                gsap.fromTo(
                    totalRef.current,
                    { opacity: 0, y: 30 },
                    { opacity: 1, y: 0, duration: 0.8, delay: 0.4, ease: 'power2.out' }
                );
            }
        });
        return () => ctx.revert();
    }, [items.length]);

    // Handler sederhana untuk tombol +/- (tetap menggunakan fungsi lama)
    const handleAdd = (e, item) => {
        e.preventDefault(); e.stopPropagation();
        addToCart(item);
    };

    const handleRemove = (e, id) => {
        e.preventDefault(); e.stopPropagation();
        removeFromCart(id);
    };

    const handleCheckout = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            message.success({
                content: `Transaksi via ${payment} berhasil! Mahakarya Anda sedang disiapkan. ✨`,
                style: {
                    backgroundColor: GOLD_ACCENT,
                    color: '#000',
                    borderRadius: '12px',
                    fontWeight: 600,
                },
                duration: 3,
            });
            clearCart();
            setSavedItems([]); 
            setIsModalOpen(false);
        }, 2500); 
    };

    return (
        <div
            style={{
                minHeight: '100vh',
                background: `radial-gradient(circle at top, ${LIGHT_BG} 0%, ${DARK_BG} 100%)`,
                color: GOLD_ACCENT,
                padding: '100px 20px',
                fontFamily: 'Poppins, sans-serif',
            }}
        >
            {/* --- CSS KHUSUS UNTUK EFEK MEWAH DAN INPUT KUANTITAS --- */}
            <style jsx global>{`
                /* Tambahan Styling untuk InputNumber */
                .custom-qty-input .ant-input-number-input {
                    text-align: center;
                    font-weight: bold;
                    color: #fff;
                    background: transparent;
                    border: none;
                    padding: 0;
                    font-size: 1.1rem;
                }
                .custom-qty-input.ant-input-number {
                    background: rgba(0,0,0,0.4);
                    border: none;
                    box-shadow: none !important;
                    width: 60px; /* Lebar Input Number */
                }
                .custom-qty-input .ant-input-number-handler-wrap {
                    display: none !important; /* Sembunyikan default Ant Design spinner handler jika Anda hanya ingin typing */
                }
                
                /* Kontrol Lainnya */
                .luxury-img-container {
                    position: relative;
                    width: 100px;
                    height: 100px;
                    border-radius: 12px;
                    overflow: hidden;
                    border: 1px solid rgba(212, 175, 55, 0.2);
                    box-shadow: 0 5px 20px rgba(0,0,0,0.4);
                    transition: all 0.4s ease-in-out;
                }
                .luxury-img-container:hover {
                    box-shadow: 0 0 30px rgba(212, 175, 55, 0.4); 
                    transform: scale(1.05);
                }
                .luxury-img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.6s ease;
                }
                .luxury-img-container:hover .luxury-img {
                    transform: scale(1.15);
                }
                .card-item-glass {
                    background: rgba(20, 20, 20, 0.6) !important;
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(212, 175, 55, 0.1) !important;
                    transition: all 0.3s ease;
                }
                .card-item-glass:hover {
                    border-color: rgba(212, 175, 55, 0.5) !important;
                }
                @media (max-width: 768px) {
                    .cart-item-wrapper {
                        flex-direction: column;
                        align-items: flex-start !important;
                    }
                    .item-details {
                        margin-left: 0 !important;
                        margin-top: 15px;
                    }
                    .item-actions {
                        margin-top: 15px;
                        width: 100%;
                        justify-content: space-between !important;
                    }
                    .luxury-img-container {
                        width: 90px;
                        height: 90px;
                    }
                }
            `}</style>

            {/* --- HEADER --- */}
            <h1
                style={{
                    textAlign: 'center',
                    fontSize: '3rem',
                    marginBottom: '60px',
                    textShadow: `0 0 10px rgba(212,175,55,0.4)`,
                    ...goldGradientText
                }}
            >
                Koleksi Keranjang Anda 🛒
            </h1>
            
            {/* --- MAIN CONTENT --- */}
            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                {items.length === 0 && savedItems.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '100px 0', background: 'rgba(255,255,255,0.05)', borderRadius: '20px' }}>
                        <Empty 
                            image={<ShoppingCartOutlined style={{ fontSize: '48px', color: '#555' }} />}
                            description={<span style={{ color: GOLD_ACCENT, fontSize: '1.2rem' }}>Keranjang Anda masih kosong.</span>}
                        />
                        <p style={{ color: '#888', marginTop: '10px' }}>Saatnya menambahkan Mahakarya baru.</p>
                    </div>
                ) : (
                    <>
                        {/* --- LIST ITEM KERANJANG AKTIF --- */}
                        {items.length > 0 && (
                            <div
                                ref={cartRef}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '24px',
                                }}
                            >
                                <h2 style={{ color: '#fff', fontSize: '1.8rem', borderBottom: `2px solid ${GOLD_ACCENT}`, paddingBottom: '10px', marginBottom: '30px' }}>
                                    Item Aktif ({items.length})
                                </h2>
                                {items.map((item) => (
                                    <Card
                                        key={item.id}
                                        variant="borderless"
                                        className="card-item-glass"
                                        style={{ borderRadius: '16px', color: '#fff', overflow: 'hidden' }}
                                        styles={{ body: { padding: '25px' } }}
                                    >
                                        <div className="cart-item-wrapper" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            
                                            {/* Gambar & Detail */}
                                            <div style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                                                <div className="luxury-img-container">
                                                    <img
                                                        src={item.image || item.img || 'https://via.placeholder.com/120'}
                                                        alt={item.name}
                                                        className="luxury-img"
                                                    />
                                                </div>

                                                <div className="item-details" style={{ flex: 1, marginLeft: '30px' }}>
                                                    <h3 style={{ 
                                                        marginBottom: '5px', 
                                                        color: '#fff', 
                                                        fontSize: '1.4rem', 
                                                        fontFamily: "'Cinzel', serif", 
                                                        margin: 0
                                                    }}>
                                                        {item.name}
                                                    </h3>
                                                    <p style={{ color: GOLD_ACCENT, margin: 0, fontSize: '1.1rem', fontWeight: 'bold' }}>
                                                        Rp {item.price?.toLocaleString('id-ID') || 0}
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Kontrol & Aksi */}
                                            <div className="item-actions" style={{ display: 'flex', alignItems: 'center', gap: '20px', flexShrink: 0 }}>
                                                
                                                {/* Simpan Nanti Button */}
                                                <Button
                                                    onClick={(e) => handleSaveForLater(e, item)}
                                                    type="link"
                                                    icon={<ClockCircleOutlined />}
                                                    style={{ color: '#666', fontSize: '12px', padding: 0 }}
                                                >
                                                    Simpan Nanti
                                                </Button>

                                                {/* QTY Control DENGAN INPUT LANGSUNG */}
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                                    <Button
                                                        onClick={(e) => handleRemove(e, item.id)}
                                                        size="large"
                                                        style={{ color: item.qty === 1 ? '#ff4d4f' : GOLD_ACCENT, background: 'rgba(0,0,0,0.4)', borderColor: '#333' }}
                                                        icon={item.qty === 1 ? <DeleteOutlined /> : <MinusOutlined />}
                                                    />
                                                    
                                                    {/* --- INPUT NUMBER UNTUK QUANTITY LANGSUNG --- */}
                                                    <InputNumber
                                                        className="custom-qty-input"
                                                        min={1}
                                                        value={item.qty}
                                                        onChange={(value) => handleUpdateQuantity(item.id, value)}
                                                        // Jika updateQuantity tersedia, Anda bisa menghapus custom-qty-input handler di atas
                                                    />
                                                    {/* --- END INPUT NUMBER --- */}
                                                    
                                                    <Button
                                                        onClick={(e) => handleAdd(e, item)}
                                                        size="large"
                                                        style={{ backgroundColor: GOLD_ACCENT, color: '#000', fontWeight: 'bold', border: 'none' }}
                                                        icon={<PlusOutlined />}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        )}
                        
                        {/* --- ITEM TERSIMPAN (SAVE FOR LATER) --- */}
                        {savedItems.length > 0 && (
                            <div style={{ marginTop: '50px', borderTop: '1px dashed #333', paddingTop: '30px' }}>
                                <h2 style={{ color: '#888', fontSize: '1.4rem', marginBottom: '20px' }}>
                                    Item Tersimpan ({savedItems.length})
                                </h2>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                    {savedItems.map(item => (
                                        <div 
                                            key={item.id} 
                                            style={{ 
                                                display: 'flex', 
                                                justifyContent: 'space-between', 
                                                alignItems: 'center', 
                                                padding: '15px',
                                                background: 'rgba(50, 50, 50, 0.4)', 
                                                borderRadius: '10px'
                                            }}
                                        >
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                                <img src={item.img || item.image || 'https://via.placeholder.com/60'} alt={item.name} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }}/>
                                                <span style={{ color: '#ddd' }}>{item.name}</span>
                                            </div>
                                            <Button
                                                onClick={(e) => handleMoveToCart(e, item)}
                                                type="primary"
                                                size="small"
                                                style={{ backgroundColor: GOLD_ACCENT, color: '#000', fontWeight: 'bold', border: 'none' }}
                                            >
                                                Pindahkan ke Keranjang
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* --- SUMMARY & CHECKOUT --- */}
                        <div
                            ref={totalRef}
                            style={{
                                marginTop: '60px',
                                paddingTop: '40px',
                                borderTop: `2px solid ${GOLD_ACCENT}`,
                            }}
                        >
                            <div style={{ 
                                background: `linear-gradient(45deg, ${LIGHT_BG}, ${DARK_BG})`,
                                borderRadius: '16px',
                                padding: '30px',
                                boxShadow: `0 10px 50px rgba(0,0,0,0.5)`
                            }}>
                                <h3 style={{ color: '#fff', fontSize: '1.2rem', margin: 0 }}>
                                    Total Pesanan
                                </h3>
                                <h2 style={{ fontSize: '2.5rem', margin: '10px 0 30px 0', ...goldGradientText }}>
                                    Rp {totalPrice?.toLocaleString('id-ID') || 0}
                                </h2>
                                
                                <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
                                    <Button
                                        onClick={clearCart}
                                        danger
                                        size="large"
                                        style={{ borderRadius: '12px', background: 'transparent', border: '1px solid #ff4d4f', color: '#ff4d4f' }}
                                    >
                                        Kosongkan Semua
                                    </Button>
                                    <Button
                                        type="primary"
                                        size="large"
                                        onClick={() => setIsModalOpen(true)}
                                        style={{
                                            backgroundColor: GOLD_ACCENT,
                                            color: '#000',
                                            fontWeight: 'bold',
                                            borderRadius: '12px',
                                            padding: '0 40px',
                                            border: 'none',
                                            fontSize: '16px',
                                            boxShadow: `0 0 20px rgba(212,175,55,0.4)`
                                        }}
                                    >
                                        Proses Checkout 🔒
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* --- MODAL PEMBAYARAN --- */}
            <Modal
                title={<span style={{ ...goldGradientText, fontSize: '1.5rem' }}>Konfirmasi Pembayaran</span>}
                open={isModalOpen}
                onCancel={() => setIsModalOpen(false)}
                centered
                footer={null} 
                styles={{
                    content: { backgroundColor: LIGHT_BG, border: `1px solid ${GOLD_ACCENT}`, borderRadius: '16px', padding: '20px' },
                    header: { backgroundColor: LIGHT_BG, borderBottom: '1px solid #333', paddingBottom: '15px' },
                    body: { paddingTop: '20px' },
                }}
            >
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '40px 0' }}>
                        <Spin indicator={<LoadingOutlined style={{ fontSize: 40, color: GOLD_ACCENT, marginBottom: '15px' }} spin />} />
                        <p style={{ fontSize: '1.1rem', color: '#fff' }}>
                            Memproses verifikasi transaksi...
                        </p>
                    </div>
                ) : (
                    <>
                        <p style={{ color: '#888', marginBottom: '20px' }}>Pilih metode pembayaran eksklusif Anda:</p>
                        <Radio.Group
                            onChange={(e) => setPayment(e.target.value)}
                            value={payment}
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '15px',
                            }}
                        >
                            {['Bank Transfer', 'Credit Card', 'E-Wallet'].map(method => (
                                <Radio 
                                    key={method} 
                                    value={method} 
                                    style={{ 
                                        color: '#fff', 
                                        padding: '15px', 
                                        border: `1px solid ${method === payment ? GOLD_ACCENT : '#333'}`, 
                                        borderRadius: '8px',
                                        background: method === payment ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
                                    }}
                                >
                                    <span style={{ fontSize: '1rem', fontWeight: method === payment ? 'bold' : 'normal' }}>{method}</span>
                                </Radio>
                            ))}
                        </Radio.Group>
                        <Button
                            type="primary"
                            size="large"
                            onClick={handleCheckout}
                            block
                            style={{
                                marginTop: '30px',
                                backgroundColor: GOLD_ACCENT,
                                color: '#000',
                                fontWeight: 'bold',
                                borderRadius: '12px',
                                border: 'none',
                                fontSize: '16px'
                            }}
                        >
                            Bayar Sekarang
                        </Button>
                    </>
                )}
            </Modal>
        </div>
    );
}