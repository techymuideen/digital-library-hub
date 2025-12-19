'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Search,
  BookOpen,
  Users,
  Database,
  ArrowRight,
  Sparkles,
  GraduationCap,
  Globe,
  Shield,
} from 'lucide-react';
import {
  AnimatedSection,
  AnimatedCard,
  fadeInUp,
} from './components/AnimationWrappers';

/**
 * Home Page
 *
 * The main landing page implementing LIS principles:
 * - Clear information hierarchy with visual prominence for key content
 * - Intuitive navigation pathways to guide users
 * - Scannable content structure for different user needs
 * - Accessible design with semantic HTML and ARIA labels
 */

// Hero section statistics
const stats = [
  { value: '50K+', label: 'Digital Resources' },
  { value: '1M+', label: 'Research Citations' },
  { value: '200+', label: 'Partner Institutions' },
  { value: '24/7', label: 'Access Available' },
];

// Featured services for quick access
const featuredServices = [
  {
    icon: Search,
    title: 'Information Retrieval',
    description:
      'Advanced search capabilities across vast digital collections using controlled vocabularies and Boolean operators.',
    href: '/services#retrieval',
    color: 'emerald',
  },
  {
    icon: Database,
    title: 'Digital Archiving',
    description:
      'Preserve and organize digital materials with industry-standard metadata schemas and long-term preservation strategies.',
    href: '/services#archiving',
    color: 'blue',
  },
  {
    icon: Users,
    title: 'Research Support',
    description:
      'Expert guidance on literature reviews, citation management, and research methodology from information specialists.',
    href: '/services#research',
    color: 'purple',
  },
  {
    icon: GraduationCap,
    title: 'Information Literacy',
    description:
      'Develop critical skills for evaluating, organizing, and ethically using information in academic contexts.',
    href: '/services#literacy',
    color: 'amber',
  },
];

// Why choose us points
const features = [
  {
    icon: Globe,
    title: 'Universal Access',
    description:
      'Breaking down barriers to knowledge with open access initiatives and inclusive design principles.',
  },
  {
    icon: Shield,
    title: 'Trusted Curation',
    description:
      'Every resource is evaluated for authority, accuracy, and relevance by information professionals.',
  },
  {
    icon: Sparkles,
    title: 'Modern Standards',
    description:
      'Implementing Dublin Core, MARC21, and emerging metadata standards for interoperability.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className='relative bg-linear-to-br from-slate-900 via-slate-800 to-emerald-900 text-white overflow-hidden'>
        {/* Background Pattern */}
        <div className='absolute inset-0 opacity-10'>
          <div
            className='absolute inset-0'
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            {/* Hero Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}>
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className='inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/20 border border-emerald-500/30 rounded-full text-emerald-300 text-sm font-medium mb-6'>
                <Sparkles className='w-4 h-4' />
                Advancing Information Science
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className='text-4xl text-white sm:text-5xl lg:text-6xl font-bold leading-tight mb-6'>
                <span className='text-white'>Empowering </span>
                <span className='text-transparent bg-clip-text bg-linear-to-r from-emerald-400 to-teal-300'>
                  Knowledge Discovery
                </span>
                <span className='text-stone-200 ml-2'>
                  Through Information Excellence
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className='text-lg text-emerald-100 mb-8 max-w-xl'>
                Your gateway to organized information, research support, and
                digital resources. We bridge the gap between information seekers
                and the knowledge they need through expert curation and modern
                technology.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className='flex flex-wrap gap-4'>
                <Link
                  href='/resources'
                  className='inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-emerald-600/25'>
                  <BookOpen className='w-5 h-5' />
                  Explore Resources
                </Link>
                <Link
                  href='/services'
                  className='inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-colors border border-white/20'>
                  Our Services
                  <ArrowRight className='w-5 h-5' />
                </Link>
              </motion.div>
            </motion.div>

            {/* Hero Stats */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className='grid grid-cols-2 gap-4'>
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className='bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center'>
                  <div className='text-3xl lg:text-4xl font-bold text-emerald-400 mb-1'>
                    {stat.value}
                  </div>
                  <div className='text-sm text-white/80'>{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Wave Decoration */}
        <div className='absolute bottom-0 left-0 right-0'>
          <svg
            viewBox='0 0 1440 120'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            className='w-full'>
            <path
              d='M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z'
              fill='#f8fafc'
            />
          </svg>
        </div>
      </section>

      {/* Featured Services Section */}
      <AnimatedSection className='py-20 bg-slate-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div variants={fadeInUp} className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl font-bold text-slate-900 mb-4'>
              Comprehensive LIS Services
            </h2>
            <p className='text-lg text-slate-600 max-w-2xl mx-auto'>
              From information retrieval to digital preservation, we provide
              end-to-end support for your research and information needs.
            </p>
          </motion.div>

          <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {featuredServices.map(service => {
              const Icon = service.icon;
              const colorClasses = {
                emerald:
                  'bg-emerald-100 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white',
                blue: 'bg-blue-100 text-blue-700 group-hover:bg-blue-600 group-hover:text-white',
                purple:
                  'bg-purple-100 text-purple-700 group-hover:bg-purple-600 group-hover:text-white',
                amber:
                  'bg-amber-100 text-amber-700 group-hover:bg-amber-600 group-hover:text-white',
              };

              return (
                <AnimatedCard
                  key={service.title}
                  className='group bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:border-slate-300 transition-all'>
                  <Link href={service.href} className='block'>
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${colorClasses[service.color as keyof typeof colorClasses]}`}>
                      <Icon className='w-6 h-6' aria-hidden='true' />
                    </div>
                    <h3 className='text-lg font-semibold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors'>
                      {service.title}
                    </h3>
                    <p className='text-sm text-slate-600 mb-4'>
                      {service.description}
                    </p>
                    <span className='inline-flex items-center text-sm font-medium text-emerald-600 group-hover:text-emerald-700'>
                      Learn more
                      <ArrowRight className='w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform' />
                    </span>
                  </Link>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* Mission Section */}
      <AnimatedSection className='py-20 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <motion.div variants={fadeInUp}>
              <span className='text-emerald-600 font-semibold text-sm uppercase tracking-wide'>
                Our Mission
              </span>
              <h2 className='text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-6'>
                Organizing Information for Universal Access
              </h2>
              <p className='text-lg text-slate-600 mb-6'>
                In the age of information abundance, the challenge is no longer
                finding information—it&apos;s finding the <em>right</em>{' '}
                information. Our mission is to apply the principles of Library
                and Information Science to create order from chaos.
              </p>
              <p className='text-slate-600 mb-8'>
                We believe that well-organized information is a cornerstone of
                education, research, and informed decision-making. Through
                careful cataloguing, metadata application, and user-centered
                design, we ensure that knowledge remains discoverable and
                accessible to all.
              </p>
              <Link
                href='/about'
                className='inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-semibold'>
                Learn about our approach
                <ArrowRight className='w-5 h-5' />
              </Link>
            </motion.div>

            <motion.div variants={fadeInUp} className='space-y-6'>
              {features.map(feature => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className='flex gap-4'>
                    <div className='shrink-0 w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center'>
                      <Icon
                        className='w-6 h-6 text-emerald-700'
                        aria-hidden='true'
                      />
                    </div>
                    <div>
                      <h3 className='font-semibold text-slate-900 mb-1'>
                        {feature.title}
                      </h3>
                      <p className='text-sm text-slate-600'>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className='py-20 bg-linear-to-r from-emerald-700 to-teal-700 text-white'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <motion.h2
            variants={fadeInUp}
            className='text-3xl sm:text-4xl font-bold mb-4'>
            Ready to Transform Your Information Experience?
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className='text-lg text-emerald-100 mb-8 max-w-2xl mx-auto'>
            Whether you&apos;re a student, researcher, or information
            professional, we have the tools and expertise to support your
            journey.
          </motion.p>
          <motion.div
            variants={fadeInUp}
            className='flex flex-wrap justify-center gap-4'>
            <Link
              href='/contact'
              className='inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-emerald-50 transition-colors'>
              Get Started
              <ArrowRight className='w-5 h-5' />
            </Link>
            <Link
              href='/resources'
              className='inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-500 transition-colors border border-emerald-500'>
              Browse Resources
            </Link>
          </motion.div>
        </div>
      </AnimatedSection>
    </>
  );
}
