import { Inter } from 'next/font/google';
import './globals.css'
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext.js';
import Navbar from './components/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Golden Thread - Luxury Fashion Store',
  description: 'Discover luxury fashion at Golden Thread',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <AuthProvider>
          <CartProvider>
            <div className="min-h-screen flex flex-col relative">
              <Navbar />
              <main className="flex-grow w-full pt-16">
                {children}
              </main>
            </div>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
