import { Inter } from "next/font/google";
import "./globals.css";
import ClientLayout from "./ClientLayout"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "PT. SORA & CO. | Luxury Fashion",
  description: "Fashion for Every Story - Discover timeless elegance.",
};

// ⚠️ PENTING: RootLayout HARUS punya <html> dan <body>
export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={inter.className}>
        {/* ClientLayout membungkus konten, tapi html/body tetap di sini */}
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}