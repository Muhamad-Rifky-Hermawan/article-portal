import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/src/components/ThemeProvider';
import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';
import FloatingHome from '@/src/components/FloatingHome';
import FloatingTop from '@/src/components/FloatingTop';

export const metadata: Metadata = {
  title: 'Portal Artikel',
  description: 'Kumpulan tulisan seputar teknologi dan pengembangan web.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100 transition-colors duration-200">
        <ThemeProvider>
          <Navbar />
          <div className="flex-1">{children}</div>
          <Footer />
          <FloatingHome />
          <FloatingTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
