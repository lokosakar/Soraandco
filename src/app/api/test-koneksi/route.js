// src/app/api/test-koneksi/route.js
import { NextResponse } from 'next/server';
import connectDB from '../../lib/db';

export async function GET() {
  try {
    await connectDB(); // Coba konek
    return NextResponse.json({ status: 'Sukses', pesan: 'Hore! Next.js berhasil ngobrol sama MongoDB Singapore!' });
  } catch (error) {
    return NextResponse.json({ status: 'Gagal', pesan: error.message }, { status: 500 });
  }
}