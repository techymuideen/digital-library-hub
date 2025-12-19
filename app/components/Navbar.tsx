'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Library,
  Menu,
  X,
  Home,
  Info,
  Briefcase,
  FolderOpen,
  FileText,
  Mail,
} from 'lucide-react';

/**
 * Navigation links configuration
 * Centralized navigation structure for consistent site-wide navigation
 */
const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/about', label: 'About', icon: Info },
  { href: '/services', label: 'Services', icon: Briefcase },
  { href: '/resources', label: 'Resources', icon: FolderOpen },
  { href: '/blog', label: 'Insights', icon: FileText },
  { href: '/contact', label: 'Contact', icon: Mail },
];

/**
 * Navbar Component
 *
 * A responsive navigation bar implementing LIS principles of:
 * - Clear information hierarchy
 * - Intuitive wayfinding
 * - Accessible navigation patterns
 */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className='sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm'>
      <nav
        className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'
        role='navigation'
        aria-label='Main navigation'>
        <div className='flex items-center justify-between h-16'>
          {/* Logo and Brand */}
          <Link
            href='/'
            className='flex items-center gap-2 group'
            aria-label='Digital Library Hub - Home'>
            <motion.div
              whileHover={{ rotate: -10 }}
              transition={{ type: 'spring', stiffness: 300 }}>
              <Library
                className='w-8 h-8 text-emerald-700'
                aria-hidden='true'
              />
            </motion.div>
            <span className='text-xl font-bold text-slate-800 group-hover:text-emerald-700 transition-colors'>
              Digital Library Hub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className='hidden md:flex items-center gap-1'>
            {navLinks.map(link => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'text-emerald-700'
                      : 'text-slate-600 hover:text-emerald-700 hover:bg-emerald-50'
                  }`}
                  aria-current={isActive ? 'page' : undefined}>
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId='navbar-indicator'
                      className='absolute bottom-0 left-2 right-2 h-0.5 bg-emerald-600 rounded-full'
                      transition={{
                        type: 'spring',
                        stiffness: 500,
                        damping: 30,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className='md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors'
            aria-expanded={isOpen}
            aria-controls='mobile-menu'
            aria-label={isOpen ? 'Close menu' : 'Open menu'}>
            {isOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6' />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id='mobile-menu'
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className='md:hidden overflow-hidden'>
              <div className='py-4 space-y-1 border-t border-slate-200'>
                {navLinks.map(link => {
                  const isActive = pathname === link.href;
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        isActive
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'text-slate-600 hover:bg-slate-50'
                      }`}
                      aria-current={isActive ? 'page' : undefined}>
                      <Icon className='w-5 h-5' aria-hidden='true' />
                      <span className='font-medium'>{link.label}</span>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
