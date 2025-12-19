'use client';

import { motion } from 'framer-motion';
import {
  BookOpen,
  Globe,
  Users,
  Award,
  Target,
  Lightbulb,
  History,
  TrendingUp,
} from 'lucide-react';
import {
  AnimatedSection,
  AnimatedCard,
  fadeInUp,
} from '../components/AnimationWrappers';

/**
 * About Page
 *
 * Demonstrates LIS principles through:
 * - Clear hierarchical information structure
 * - Logical content organization with distinct sections
 * - Scannable headings and subheadings
 * - Progressive disclosure of detailed information
 */

// Core values data
const coreValues = [
  {
    icon: Target,
    title: 'Access for All',
    description:
      'We champion equitable access to information, believing that knowledge should be available to everyone regardless of background or circumstance.',
  },
  {
    icon: Award,
    title: 'Information Quality',
    description:
      'We uphold rigorous standards in evaluating and organizing information, ensuring users can trust the resources they discover.',
  },
  {
    icon: Users,
    title: 'User-Centered Design',
    description:
      'Every system and service we create starts with understanding user needs, aligning with the human-centered ethos of library science.',
  },
  {
    icon: Lightbulb,
    title: 'Continuous Learning',
    description:
      'As information landscapes evolve, we adapt—embracing new technologies while preserving foundational LIS principles.',
  },
];

// Timeline milestones
const milestones = [
  {
    year: '2010',
    title: 'Foundation',
    description:
      'Established as a digital resource center to address growing needs for organized online information.',
  },
  {
    year: '2015',
    title: 'Open Access Initiative',
    description:
      'Launched our commitment to open access, partnering with academic institutions worldwide.',
  },
  {
    year: '2019',
    title: 'Digital Preservation Program',
    description:
      'Implemented long-term preservation strategies using OAIS reference model standards.',
  },
  {
    year: '2023',
    title: 'AI-Enhanced Discovery',
    description:
      'Integrated machine learning for improved resource recommendations and semantic search.',
  },
];

export default function AboutPage() {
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
            <h1 className='text-4xl text-stone-200 sm:text-5xl font-bold mb-6'>
              About Digital Library Hub
            </h1>
            <p className='text-xl text-emerald-100'>
              Bridging the gap between information and understanding through
              modern library and information science practices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction Section */}
      <AnimatedSection className='py-20 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <motion.div variants={fadeInUp}>
              <span className='text-emerald-600 font-semibold text-sm uppercase tracking-wide'>
                What We Do
              </span>
              <h2 className='text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-6'>
                Library & Information Science in the Digital Age
              </h2>
              <div className='prose prose-slate max-w-none'>
                <p className='text-lg text-slate-600 mb-4'>
                  Library and Information Science (LIS) is the study of how
                  information is collected, organized, preserved, and
                  disseminated. In today&apos;s digital landscape, these
                  principles are more relevant than ever.
                </p>
                <p className='text-slate-600 mb-4'>
                  At Digital Library Hub, we apply time-tested cataloguing
                  principles alongside cutting-edge technology to create systems
                  that help people find exactly what they need. From
                  implementing Dublin Core metadata standards to designing
                  intuitive user interfaces, every decision we make is rooted in
                  information science best practices.
                </p>
                <p className='text-slate-600'>
                  Our team includes certified librarians, information
                  architects, and technology specialists who share a common
                  goal: making knowledge accessible, discoverable, and useful.
                </p>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className='relative'>
              <div className='aspect-square bg-linear-to-br from-emerald-100 to-teal-100 rounded-3xl p-8 flex items-center justify-center'>
                <div className='grid grid-cols-2 gap-4 w-full max-w-sm'>
                  <div className='bg-white rounded-2xl p-6 shadow-lg text-center'>
                    <BookOpen className='w-8 h-8 text-emerald-600 mx-auto mb-2' />
                    <div className='text-2xl font-bold text-slate-900'>
                      50K+
                    </div>
                    <div className='text-sm text-slate-600'>Resources</div>
                  </div>
                  <div className='bg-white rounded-2xl p-6 shadow-lg text-center'>
                    <Globe className='w-8 h-8 text-blue-600 mx-auto mb-2' />
                    <div className='text-2xl font-bold text-slate-900'>
                      200+
                    </div>
                    <div className='text-sm text-slate-600'>Partners</div>
                  </div>
                  <div className='bg-white rounded-2xl p-6 shadow-lg text-center'>
                    <Users className='w-8 h-8 text-purple-600 mx-auto mb-2' />
                    <div className='text-2xl font-bold text-slate-900'>
                      100K+
                    </div>
                    <div className='text-sm text-slate-600'>Users</div>
                  </div>
                  <div className='bg-white rounded-2xl p-6 shadow-lg text-center'>
                    <Award className='w-8 h-8 text-amber-600 mx-auto mb-2' />
                    <div className='text-2xl font-bold text-slate-900'>15+</div>
                    <div className='text-sm text-slate-600'>Years</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Role of Libraries Section */}
      <AnimatedSection className='py-20 bg-slate-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            variants={fadeInUp}
            className='max-w-3xl mx-auto text-center mb-12'>
            <span className='text-emerald-600 font-semibold text-sm uppercase tracking-wide'>
              The Digital Transformation
            </span>
            <h2 className='text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4'>
              Libraries in the Information Age
            </h2>
            <p className='text-lg text-slate-600'>
              The role of libraries has evolved dramatically, but their core
              mission remains unchanged: connecting people with the information
              they need.
            </p>
          </motion.div>

          <div className='grid md:grid-cols-3 gap-8'>
            <AnimatedCard className='bg-white rounded-2xl p-8 shadow-sm border border-slate-200'>
              <div className='w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center mb-6'>
                <History
                  className='w-7 h-7 text-emerald-700'
                  aria-hidden='true'
                />
              </div>
              <h3 className='text-xl font-semibold text-slate-900 mb-3'>
                Preserving Knowledge
              </h3>
              <p className='text-slate-600'>
                Digital preservation ensures that valuable information survives
                technological obsolescence. Using standards like OAIS, we
                safeguard cultural and academic heritage for future generations,
                maintaining authenticity and accessibility over time.
              </p>
            </AnimatedCard>

            <AnimatedCard className='bg-white rounded-2xl p-8 shadow-sm border border-slate-200'>
              <div className='w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6'>
                <Globe className='w-7 h-7 text-blue-700' aria-hidden='true' />
              </div>
              <h3 className='text-xl font-semibold text-slate-900 mb-3'>
                Democratizing Access
              </h3>
              <p className='text-slate-600'>
                The internet has made information globally accessible, but
                without organization, it&apos;s overwhelming. Digital libraries
                provide curated, structured access that helps users navigate the
                vast information landscape efficiently.
              </p>
            </AnimatedCard>

            <AnimatedCard className='bg-white rounded-2xl p-8 shadow-sm border border-slate-200'>
              <div className='w-14 h-14 rounded-2xl bg-purple-100 flex items-center justify-center mb-6'>
                <TrendingUp
                  className='w-7 h-7 text-purple-700'
                  aria-hidden='true'
                />
              </div>
              <h3 className='text-xl font-semibold text-slate-900 mb-3'>
                Evolving Services
              </h3>
              <p className='text-slate-600'>
                Modern library services extend beyond books to include data
                management, digital literacy training, and research support.
                Information professionals serve as guides in an increasingly
                complex information ecosystem.
              </p>
            </AnimatedCard>
          </div>
        </div>
      </AnimatedSection>

      {/* Information Organization Section */}
      <AnimatedSection className='py-20 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <motion.div variants={fadeInUp} className='order-2 lg:order-1'>
              <div className='bg-slate-900 rounded-2xl p-8 text-white'>
                <p className='font-mono text-emerald-400 text-sm mb-4'>
                  {`// Example: Dublin Core Metadata`}
                </p>
                <pre className='text-sm text-slate-300 overflow-x-auto'>
                  {`<metadata>
  <dc:title>
    Digital Library Handbook
  </dc:title>
  <dc:creator>
    Information Science Dept.
  </dc:creator>
  <dc:subject>
    Library Science; Digital Archives
  </dc:subject>
  <dc:description>
    Comprehensive guide to digital
    library management and curation
  </dc:description>
  <dc:type>Text</dc:type>
  <dc:format>application/pdf</dc:format>
  <dc:identifier>
    doi:10.1234/dlh.2024.001
  </dc:identifier>
</metadata>`}
                </pre>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className='order-1 lg:order-2'>
              <span className='text-emerald-600 font-semibold text-sm uppercase tracking-wide'>
                Core Principles
              </span>
              <h2 className='text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-6'>
                The Art of Information Organization
              </h2>
              <div className='space-y-4 text-slate-600'>
                <p>
                  Effective information organization is what transforms a
                  chaotic collection of data into a searchable, usable knowledge
                  base. This is the heart of Library and Information Science.
                </p>
                <p>
                  <strong className='text-slate-900'>
                    Metadata Standards:
                  </strong>{' '}
                  We implement Dublin Core, MARC21, and schema.org to describe
                  resources consistently, enabling interoperability across
                  systems.
                </p>
                <p>
                  <strong className='text-slate-900'>
                    Controlled Vocabularies:
                  </strong>{' '}
                  Subject headings and thesauri ensure that similar concepts are
                  grouped together, improving search recall and precision.
                </p>
                <p>
                  <strong className='text-slate-900'>
                    Classification Systems:
                  </strong>{' '}
                  Whether Dewey Decimal, Library of Congress, or custom
                  taxonomies, classification provides logical browse pathways
                  through collections.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>

      {/* Core Values Section */}
      <AnimatedSection className='py-20 bg-slate-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div variants={fadeInUp} className='text-center mb-12'>
            <span className='text-emerald-600 font-semibold text-sm uppercase tracking-wide'>
              Our Foundation
            </span>
            <h2 className='text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4'>
              Core Values
            </h2>
            <p className='text-lg text-slate-600 max-w-2xl mx-auto'>
              These principles guide every decision we make and every service we
              provide.
            </p>
          </motion.div>

          <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6'>
            {coreValues.map(value => {
              const Icon = value.icon;
              return (
                <AnimatedCard
                  key={value.title}
                  className='bg-white rounded-2xl p-6 shadow-sm border border-slate-200 text-center'>
                  <div className='w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center mx-auto mb-4'>
                    <Icon
                      className='w-7 h-7 text-emerald-700'
                      aria-hidden='true'
                    />
                  </div>
                  <h3 className='text-lg font-semibold text-slate-900 mb-2'>
                    {value.title}
                  </h3>
                  <p className='text-sm text-slate-600'>{value.description}</p>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* Timeline Section */}
      <AnimatedSection className='py-20 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div variants={fadeInUp} className='text-center mb-12'>
            <span className='text-emerald-600 font-semibold text-sm uppercase tracking-wide'>
              Our Journey
            </span>
            <h2 className='text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4'>
              Milestones
            </h2>
          </motion.div>

          <div className='max-w-3xl mx-auto'>
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                variants={fadeInUp}
                className='relative pl-8 pb-8 last:pb-0'>
                {/* Timeline line */}
                {index !== milestones.length - 1 && (
                  <div className='absolute left-2.75 top-8 bottom-0 w-0.5 bg-emerald-200' />
                )}
                {/* Timeline dot */}
                <div className='absolute left-0 top-1 w-6 h-6 rounded-full bg-emerald-600 border-4 border-white shadow' />

                <div className='bg-slate-50 rounded-xl p-6'>
                  <span className='text-emerald-600 font-bold'>
                    {milestone.year}
                  </span>
                  <h3 className='text-lg font-semibold text-slate-900 mt-1 mb-2'>
                    {milestone.title}
                  </h3>
                  <p className='text-slate-600'>{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
