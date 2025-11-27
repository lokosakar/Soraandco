import { NextResponse } from "next/server";
import connectDB from "../../../lib/db";
import User from "../../../lib/models/user";

export async function POST(req) {
  try {
    await connectDB();
    const { name, email, password } = await req.json();

    // 🔥 FIX: Paksa jadi huruf kecil semua biar gak dobel akun
    const emailFixed = email.toLowerCase(); 

    // Cek apakah email sudah ada?
    const existingUser = await User.findOne({ email: emailFixed });
    if (existingUser) {
      return NextResponse.json({ message: "Email sudah terdaftar!" }, { status: 400 });
    }

    // Bikin user baru
    const newUser = new User({
      name,
      email: emailFixed, // Simpan versi huruf kecil
      password, 
      avatar: `https://api.dicebear.com/7.x/miniavs/svg?seed=${emailFixed}`
    });

    await newUser.save();

    return NextResponse.json({ message: "Registrasi Berhasil!", user: newUser }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Gagal daftar", error: error.message }, { status: 500 });
  }
}