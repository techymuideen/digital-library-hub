import type { Metadata } from 'next';
import { Inter, Merriweather } from 'next/font/google';
import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

/**
 * Font Configuration
 *
 * Using a combination of Inter (sans-serif) for body text and UI elements,
 * and Merriweather (serif) for headings to create visual hierarchy
 * following LIS typography best practices
 */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const merriweather = Merriweather({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-merriweather',
  display: 'swap',
});

/**
 * Metadata Configuration
 * Applying Dublin Core-inspired metadata principles for web SEO
 */
export const metadata: Metadata = {
  title: {
    default: 'Digital Library Hub | Information Science Resources',
    template: '%s | Digital Library Hub',
  },
  description:
    'Your gateway to organized information, research support, and digital resources. Empowering knowledge discovery through library and information science excellence.',
  keywords: [
    'library science',
    'information science',
    'digital library',
    'research resources',
    'metadata',
    'cataloguing',
    'information literacy',
  ],
  authors: [{ name: 'Digital Library Hub' }],
  creator: 'Digital Library Hub',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Digital Library Hub',
    title: 'Digital Library Hub | Information Science Resources',
    description:
      'Empowering knowledge discovery through library and information science excellence.',
  },
};

/**
 * Root Layout
 *
 * Implements consistent page structure following information architecture principles:
 * - Persistent navigation for wayfinding
 * - Main content area with semantic HTML
 * - Footer for supplementary navigation and contact information
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className='scroll-smooth'>
      <body
        className={`${inter.variable} ${merriweather.variable} font-sans antialiased bg-white text-slate-900`}>
        {/* Student Assignment Info Banner */}
        <div className='bg-emerald-700 text-white py-2 px-4 text-center text-sm'>
          <p>
            <span className='font-semibold'>LIS 403 Project</span> | Abdulraheem
            Abdulazeez Oluwatobi | Matric No: 21/52HJ010
          </p>
        </div>

        {/* Skip to main content link for accessibility */}
        <a
          href='#main-content'
          className='sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-emerald-600 focus:text-white focus:rounded-lg'>
          Skip to main content
        </a>

        <Navbar />

        <main id='main-content'>{children}</main>

        <Footer />
      </body>
    </html>
  );
}
