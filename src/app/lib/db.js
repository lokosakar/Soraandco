// src/lib/db.js
import mongoose from 'mongoose';

// --- TAMBAHIN INI BUAT NGECEK ---
console.log("Cek Environment:", process.env.MONGODB_URI);
// --------------------------------

const MONGODB_URI = process.env.MONGODB_URI;
// ... sisa kode ke bawah ...

if (!MONGODB_URI) {
  throw new Error('Tolong isi MONGODB_URI di file .env dulu ya!');
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
    console.log("✅ BERHASIL KONEK KE MONGODB!"); // <--- Ini tandanya nanti
  } catch (e) {
    cached.promise = null;
    console.log("❌ GAGAL KONEK:", e);
    throw e;
  }

  return cached.conn;
}

export default connectDB;