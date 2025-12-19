'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Search,
  Database,
  Users,
  GraduationCap,
  FileSearch,
  FolderArchive,
  BookMarked,
  Presentation,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import {
  AnimatedSection,
  AnimatedCard,
  fadeInUp,
} from '../components/AnimationWrappers';

/**
 * Services Page
 *
 * Showcases LIS services with:
 * - Card-based layout for easy scanning
 * - Clear service categorization
 * - Detailed feature lists
 * - Visual icons for quick recognition
 */

// Main service offerings
const services = [
  {
    id: 'retrieval',
    icon: Search,
    title: 'Information Retrieval',
    description:
      'Find the exact information you need with our advanced search systems powered by controlled vocabularies and semantic indexing.',
    color: 'emerald',
    features: [
      'Boolean search operators (AND, OR, NOT)',
      'Faceted search and filtering',
      'Subject heading browsing',
      'Citation tracking and linking',
      'Relevance-ranked results',
      'Saved search alerts',
    ],
    details:
      'Our information retrieval systems are built on established LIS principles, combining traditional indexing methods with modern search technologies. We use controlled vocabularies like LCSH and MeSH to ensure consistent subject access, while natural language processing enhances discoverability.',
  },
  {
    id: 'archiving',
    icon: Database,
    title: 'Digital Archiving',
    description:
      'Preserve your digital assets with industry-standard metadata schemas, format migration strategies, and long-term storage solutions.',
    color: 'blue',
    features: [
      'OAIS-compliant preservation',
      'Format migration and normalization',
      'Checksum verification',
      'Dublin Core metadata',
      'Persistent identifiers (DOI, Handle)',
      'Access restriction management',
    ],
    details:
      'Digital preservation ensures that your valuable content remains accessible despite technological change. Following the OAIS reference model, we implement Submission, Archival, and Dissemination Information Packages with comprehensive preservation metadata.',
  },
  {
    id: 'research',
    icon: Users,
    title: 'Research Assistance',
    description:
      'Expert support for literature reviews, systematic searches, citation management, and research methodology from trained information specialists.',
    color: 'purple',
    features: [
      'Systematic review support',
      'Literature search strategy development',
      'Citation management training',
      'Interlibrary loan facilitation',
      'Research data management',
      'Scholarly communication guidance',
    ],
    details:
      'Our research librarians bring expertise in information seeking behavior and database searching to support your research projects. From developing comprehensive search strategies to managing citations with tools like Zotero and Mendeley, we guide you through the research process.',
  },
  {
    id: 'literacy',
    icon: GraduationCap,
    title: 'Information Literacy Training',
    description:
      'Develop critical skills for finding, evaluating, and ethically using information in academic, professional, and personal contexts.',
    color: 'amber',
    features: [
      'Source evaluation workshops',
      'Database searching tutorials',
      'Citation and academic integrity',
      'Media literacy programs',
      'Data literacy fundamentals',
      'Custom curriculum integration',
    ],
    details:
      'Information literacy is essential in the digital age. Our programs, aligned with the ACRL Framework for Information Literacy, teach users to critically evaluate sources, understand information creation processes, and engage ethically with information.',
  },
];

// Additional services
const additionalServices = [
  {
    icon: FileSearch,
    title: 'Cataloguing & Classification',
    description:
      'Professional cataloguing using MARC21, RDA, and classification systems to ensure resources are discoverable.',
  },
  {
    icon: FolderArchive,
    title: 'Collection Development',
    description:
      'Strategic acquisition and deselection policies to build relevant, balanced collections.',
  },
  {
    icon: BookMarked,
    title: 'Reference Services',
    description:
      'Real-time assistance for complex research questions via chat, email, or consultation.',
  },
  {
    icon: Presentation,
    title: 'Institutional Repository',
    description:
      "Showcase your organization's research output with our managed repository services.",
  },
];

export default function ServicesPage() {
  const colorStyles = {
    emerald: {
      bg: 'bg-emerald-100',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      light: 'bg-emerald-50',
    },
    blue: {
      bg: 'bg-blue-100',
      text: 'text-blue-700',
      border: 'border-blue-200',
      light: 'bg-blue-50',
    },
    purple: {
      bg: 'bg-purple-100',
      text: 'text-purple-700',
      border: 'border-purple-200',
      light: 'bg-purple-50',
    },
    amber: {
      bg: 'bg-amber-100',
      text: 'text-amber-700',
      border: 'border-amber-200',
      light: 'bg-amber-50',
    },
  };

  return (
    <>
      {/* Page Header */}
      <section className='bg-linear-to-br from-slate-900 to-slate-800 text-white py-20'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className='max-w-3xl'>
            <h1 className='text-4xl sm:text-5xl font-bold mb-6'>
              Our Services
            </h1>
            <p className='text-xl text-emerald-100'>
              Comprehensive library and information science services designed to
              connect you with the knowledge you need.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className='py-20 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='space-y-20'>
            {services.map((service, index) => {
              const Icon = service.icon;
              const styles =
                colorStyles[service.color as keyof typeof colorStyles];
              const isEven = index % 2 === 0;

              return (
                <AnimatedSection
                  key={service.id}
                  id={service.id}
                  className='scroll-mt-20'>
                  <div
                    className={`grid lg:grid-cols-2 gap-12 items-center ${!isEven ? 'lg:flex-row-reverse' : ''}`}>
                    <motion.div
                      variants={fadeInUp}
                      className={!isEven ? 'lg:order-2' : ''}>
                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${styles.bg} ${styles.text} text-sm font-medium mb-4`}>
                        <Icon className='w-4 h-4' aria-hidden='true' />
                        Service
                      </div>
                      <h2 className='text-3xl sm:text-4xl font-bold text-slate-900 mb-4'>
                        {service.title}
                      </h2>
                      <p className='text-lg text-slate-600 mb-6'>
                        {service.description}
                      </p>
                      <p className='text-slate-600 mb-8'>{service.details}</p>
                      <Link
                        href='/contact'
                        className='inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors'>
                        Request This Service
                        <ArrowRight className='w-5 h-5' />
                      </Link>
                    </motion.div>

                    <motion.div
                      variants={fadeInUp}
                      className={!isEven ? 'lg:order-1' : ''}>
                      <div
                        className={`${styles.light} rounded-2xl p-8 border ${styles.border}`}>
                        <h3 className='font-semibold text-slate-900 mb-4'>
                          Key Features
                        </h3>
                        <ul className='space-y-3'>
                          {service.features.map(feature => (
                            <li
                              key={feature}
                              className='flex items-start gap-3'>
                              <CheckCircle
                                className={`w-5 h-5 ${styles.text} shrink-0 mt-0.5`}
                                aria-hidden='true'
                              />
                              <span className='text-slate-700'>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <AnimatedSection className='py-20 bg-slate-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div variants={fadeInUp} className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl font-bold text-slate-900 mb-4'>
              Additional Services
            </h2>
            <p className='text-lg text-slate-600 max-w-2xl mx-auto'>
              Beyond our core offerings, we provide specialized services to meet
              diverse information needs.
            </p>
          </motion.div>

          <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {additionalServices.map(service => {
              const Icon = service.icon;
              return (
                <AnimatedCard
                  key={service.title}
                  className='bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:border-emerald-300 transition-colors'>
                  <div className='w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-4'>
                    <Icon
                      className='w-6 h-6 text-emerald-700'
                      aria-hidden='true'
                    />
                  </div>
                  <h3 className='text-lg font-semibold text-slate-900 mb-2'>
                    {service.title}
                  </h3>
                  <p className='text-sm text-slate-600'>
                    {service.description}
                  </p>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Section */}
      <AnimatedSection className='py-20 bg-emerald-700 text-white'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center'>
          <motion.h2
            variants={fadeInUp}
            className='text-3xl sm:text-4xl font-bold mb-4'>
            Need a Custom Solution?
          </motion.h2>
          <motion.p
            variants={fadeInUp}
            className='text-lg text-emerald-100 mb-8 max-w-2xl mx-auto'>
            Our team can develop tailored information services to meet your
            organization&apos;s unique requirements.
          </motion.p>
          <motion.div variants={fadeInUp}>
            <Link
              href='/contact'
              className='inline-flex items-center gap-2 px-6 py-3 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-emerald-50 transition-colors'>
              Schedule a Consultation
              <ArrowRight className='w-5 h-5' />
            </Link>
          </motion.div>
        </div>
      </AnimatedSection>
    </>
  );
}
