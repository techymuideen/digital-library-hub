import Link from 'next/link';
import {
  Library,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Linkedin,
  BookOpen,
} from 'lucide-react';

/**
 * Footer Component
 *
 * Implements LIS principles of information organization through:
 * - Logical grouping of related links
 * - Clear categorization (Quick Links, Resources, Contact)
 * - Consistent visual hierarchy
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='bg-slate-900 text-slate-300' role='contentinfo'>
      {/* Main Footer Content */}
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
          {/* Brand Section */}
          <div className='space-y-4'>
            <Link href='/' className='flex items-center gap-2 group'>
              <Library
                className='w-8 h-8 text-emerald-500'
                aria-hidden='true'
              />
              <span className='text-xl font-bold text-white group-hover:text-emerald-400 transition-colors'>
                Digital Library Hub
              </span>
            </Link>
            <p className='text-sm leading-relaxed'>
              Empowering information access and knowledge discovery through
              modern library and information science practices.
            </p>
            {/* Social Links */}
            <div className='flex gap-4 pt-2'>
              <a
                href='#'
                className='hover:text-emerald-400 transition-colors'
                aria-label='Follow us on Facebook'>
                <Facebook className='w-5 h-5' />
              </a>
              <a
                href='#'
                className='hover:text-emerald-400 transition-colors'
                aria-label='Follow us on Twitter'>
                <Twitter className='w-5 h-5' />
              </a>
              <a
                href='#'
                className='hover:text-emerald-400 transition-colors'
                aria-label='Connect on LinkedIn'>
                <Linkedin className='w-5 h-5' />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className='text-white font-semibold mb-4'>Quick Links</h3>
            <nav aria-label='Footer quick links'>
              <ul className='space-y-2'>
                {['Home', 'About', 'Services', 'Resources', 'Contact'].map(
                  link => (
                    <li key={link}>
                      <Link
                        href={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                        className='text-sm hover:text-emerald-400 transition-colors'>
                        {link}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>
          </div>

          {/* Resources */}
          <div>
            <h3 className='text-white font-semibold mb-4'>Resources</h3>
            <nav aria-label='Footer resources'>
              <ul className='space-y-2'>
                <li>
                  <Link
                    href='/resources#repositories'
                    className='text-sm hover:text-emerald-400 transition-colors flex items-center gap-2'>
                    <BookOpen className='w-4 h-4' aria-hidden='true' />
                    Digital Repositories
                  </Link>
                </li>
                <li>
                  <Link
                    href='/resources#journals'
                    className='text-sm hover:text-emerald-400 transition-colors flex items-center gap-2'>
                    <BookOpen className='w-4 h-4' aria-hidden='true' />
                    Open Access Journals
                  </Link>
                </li>
                <li>
                  <Link
                    href='/resources#cataloguing'
                    className='text-sm hover:text-emerald-400 transition-colors flex items-center gap-2'>
                    <BookOpen className='w-4 h-4' aria-hidden='true' />
                    Cataloguing Tools
                  </Link>
                </li>
                <li>
                  <Link
                    href='/blog'
                    className='text-sm hover:text-emerald-400 transition-colors flex items-center gap-2'>
                    <BookOpen className='w-4 h-4' aria-hidden='true' />
                    Latest Insights
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className='text-white font-semibold mb-4'>Contact Us</h3>
            <address className='not-italic space-y-3'>
              <p className='flex items-start gap-3 text-sm'>
                <MapPin
                  className='w-5 h-5 text-emerald-500 shrink-0 mt-0.5'
                  aria-hidden='true'
                />
                <span>
                  123 Library Avenue
                  <br />
                  Information City, IC 54321
                </span>
              </p>
              <p className='flex items-center gap-3 text-sm'>
                <Mail
                  className='w-5 h-5 text-emerald-500 shrink-0'
                  aria-hidden='true'
                />
                <a
                  href='mailto:info@digitallibraryhub.edu'
                  className='hover:text-emerald-400 transition-colors'>
                  info@digitallibraryhub.edu
                </a>
              </p>
              <p className='flex items-center gap-3 text-sm'>
                <Phone
                  className='w-5 h-5 text-emerald-500 shrink-0'
                  aria-hidden='true'
                />
                <a
                  href='tel:+1234567890'
                  className='hover:text-emerald-400 transition-colors'>
                  +1 (234) 567-890
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className='border-t border-slate-800'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4'>
          <div className='flex flex-col sm:flex-row justify-between items-center gap-4 text-sm'>
            <p>© {currentYear} Digital Library Hub. All rights reserved.</p>
            <div className='flex gap-6'>
              <Link
                href='/privacy'
                className='hover:text-emerald-400 transition-colors'>
                Privacy Policy
              </Link>
              <Link
                href='/terms'
                className='hover:text-emerald-400 transition-colors'>
                Terms of Service
              </Link>
              <Link
                href='/accessibility'
                className='hover:text-emerald-400 transition-colors'>
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Student Assignment Info */}
      <div className='bg-slate-950 border-t border-slate-800'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3'>
          <p className='text-center text-sm text-slate-400'>
            <span className='text-emerald-400 font-medium'>
              LIS 403 Project
            </span>{' '}
            | Developed by{' '}
            <span className='text-white'>Abdulraheem Abdulazeez Oluwatobi</span>{' '}
            | Matric No: <span className='text-white'>21/52HJ010</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
