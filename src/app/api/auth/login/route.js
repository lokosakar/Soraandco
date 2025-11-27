import { NextResponse } from "next/server";
import connectDB from "../../../lib/db";
import User from "../../../lib/models/user";

export async function POST(req) {
  try {
    await connectDB();
    const { email, password } = await req.json();

    // 🔥 FIX: Paksa jadi huruf kecil pas login
    const emailFixed = email.toLowerCase();

    // Cari user berdasarkan email yang sudah dikecilkan
    const user = await User.findOne({ email: emailFixed });

    // Cek password (masih plain text buat belajar)
    if (!user || user.password !== password) {
      return NextResponse.json({ message: "Email atau Password Salah!" }, { status: 401 });
    }

    return NextResponse.json({ 
      message: "Login Berhasil", 
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar,
        cart: user.cart // Kirim juga data keranjangnya
      }
    });

  } catch (error) {
    return NextResponse.json({ message: "Server Error", error: error.message }, { status: 500 });
  }
}