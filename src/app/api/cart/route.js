import { NextResponse } from "next/server";
import connectDB from "../../lib/db";
import User from "../../lib/models/user";

// --- 1. POST: Buat UPDATE/SIMPAN Keranjang ke Database ---
export async function POST(req) {
  try {
    await connectDB();
    const { email, cart } = await req.json();

    if (!email) return NextResponse.json({ message: "Email required" }, { status: 400 });

    // Cari user berdasarkan email, terus ganti cart-nya dengan yang baru
    await User.findOneAndUpdate(
      { email: email },
      { cart: cart }
    );

    return NextResponse.json({ message: "Cart synced successfully" });
  } catch (error) {
    return NextResponse.json({ message: "Error syncing cart" }, { status: 500 });
  }
}

// --- 2. GET: Buat AMBIL Keranjang dari Database ---
export async function GET(req) {
  try {
    await connectDB();
    
    // Ambil email dari URL ?email=...
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    if (!email) return NextResponse.json([], { status: 400 });

    const user = await User.findOne({ email });
    
    // Kalau user ketemu, balikin keranjangnya. Kalau gak, balikin array kosong.
    return NextResponse.json(user ? user.cart : []);
  } catch (error) {
    return NextResponse.json([], { status: 500 });
  }
}