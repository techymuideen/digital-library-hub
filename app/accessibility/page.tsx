'use client';

import { motion } from 'framer-motion';
import {
  Accessibility,
  Eye,
  Keyboard,
  Monitor,
  MessageSquare,
  CheckCircle,
  Volume2,
  MousePointer,
} from 'lucide-react';
import {
  AnimatedSection,
  AnimatedCard,
  fadeInUp,
} from '../components/AnimationWrappers';
import Link from 'next/link';

/**
 * Accessibility Page
 *
 * Demonstrates LIS commitment to:
 * - Universal access to information
 * - Inclusive design principles
 * - WCAG compliance
 */

const accessibilityFeatures = [
  {
    icon: Keyboard,
    title: 'Keyboard Navigation',
    description:
      'Full keyboard accessibility allows navigation without a mouse. Use Tab to move between elements, Enter to activate links and buttons, and Escape to close dialogs.',
  },
  {
    icon: Eye,
    title: 'Screen Reader Support',
    description:
      'Semantic HTML and ARIA labels ensure compatibility with screen readers like JAWS, NVDA, and VoiceOver. All images include descriptive alt text.',
  },
  {
    icon: Monitor,
    title: 'Responsive Design',
    description:
      'Our website adapts to all screen sizes and devices, from mobile phones to large desktop monitors, ensuring comfortable viewing and interaction.',
  },
  {
    icon: Volume2,
    title: 'Text Alternatives',
    description:
      'All non-text content includes text alternatives. Complex images and charts are accompanied by detailed descriptions.',
  },
  {
    icon: MousePointer,
    title: 'Focus Indicators',
    description:
      'Clear visual focus indicators help users understand where they are on the page when navigating with a keyboard or assistive device.',
  },
  {
    icon: CheckCircle,
    title: 'Color Contrast',
    description:
      'We maintain WCAG AA compliant color contrast ratios throughout our site, ensuring text is readable for users with visual impairments.',
  },
];

const wcagGuidelines = [
  {
    principle: 'Perceivable',
    description:
      'Information and user interface components must be presentable to users in ways they can perceive.',
    items: [
      'Text alternatives for non-text content',
      'Captions and alternatives for multimedia',
      'Content can be presented in different ways',
      'Easy to see and hear content',
    ],
  },
  {
    principle: 'Operable',
    description: 'User interface components and navigation must be operable.',
    items: [
      'All functionality available from keyboard',
      'Users have enough time to read content',
      'Content does not cause seizures',
      'Users can easily navigate and find content',
    ],
  },
  {
    principle: 'Understandable',
    description:
      'Information and the operation of user interface must be understandable.',
    items: [
      'Text is readable and understandable',
      'Content appears and operates predictably',
      'Users are helped to avoid and correct mistakes',
    ],
  },
  {
    principle: 'Robust',
    description:
      'Content must be robust enough to be interpreted by a wide variety of user agents.',
    items: [
      'Compatible with current and future tools',
      'Valid, well-formed markup',
      'Name, role, value available for all components',
    ],
  },
];

export default function AccessibilityPage() {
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
              Accessibility Statement
            </h1>
            <p className='text-xl text-emerald-100'>
              Our commitment to making information accessible to everyone,
              regardless of ability or technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Commitment Statement */}
      <AnimatedSection className='py-16 bg-white'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div variants={fadeInUp} className='text-center mb-12'>
            <div className='w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6'>
              <Accessibility className='w-8 h-8 text-emerald-700' />
            </div>
            <h2 className='text-3xl font-bold text-slate-900 mb-4'>
              Our Commitment
            </h2>
            <p className='text-lg text-slate-600 max-w-2xl mx-auto'>
              Digital Library Hub is committed to ensuring digital accessibility
              for people of all abilities. As information professionals, we
              believe that access to information is a fundamental right, and we
              strive to create an inclusive experience that accommodates the
              diverse needs of our users.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className='bg-emerald-50 rounded-2xl p-8 border border-emerald-200'>
            <h3 className='font-bold text-slate-900 mb-4'>
              Standards We Follow
            </h3>
            <p className='text-slate-600 mb-4'>
              We aim to conform to the{' '}
              <strong>Web Content Accessibility Guidelines (WCAG) 2.1</strong>{' '}
              at Level AA. These guidelines explain how to make web content more
              accessible for people with disabilities and more user-friendly for
              everyone.
            </p>
            <p className='text-slate-600'>
              Our commitment to accessibility reflects the core values of
              Library and Information Science: universal access, equity, and
              service to all users.
            </p>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Accessibility Features */}
      <AnimatedSection className='py-16 bg-slate-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div variants={fadeInUp} className='text-center mb-12'>
            <h2 className='text-3xl font-bold text-slate-900 mb-4'>
              Accessibility Features
            </h2>
            <p className='text-lg text-slate-600 max-w-2xl mx-auto'>
              We have implemented the following features to enhance
              accessibility:
            </p>
          </motion.div>

          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {accessibilityFeatures.map(feature => {
              const Icon = feature.icon;
              return (
                <AnimatedCard
                  key={feature.title}
                  className='bg-white rounded-2xl p-6 shadow-sm border border-slate-200'>
                  <div className='w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-4'>
                    <Icon
                      className='w-6 h-6 text-emerald-700'
                      aria-hidden='true'
                    />
                  </div>
                  <h3 className='text-lg font-semibold text-slate-900 mb-2'>
                    {feature.title}
                  </h3>
                  <p className='text-sm text-slate-600'>
                    {feature.description}
                  </p>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* WCAG Principles */}
      <AnimatedSection className='py-16 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div variants={fadeInUp} className='text-center mb-12'>
            <h2 className='text-3xl font-bold text-slate-900 mb-4'>
              WCAG 2.1 Principles
            </h2>
            <p className='text-lg text-slate-600 max-w-2xl mx-auto'>
              The four principles that guide our accessibility efforts:
            </p>
          </motion.div>

          <div className='grid md:grid-cols-2 gap-8'>
            {wcagGuidelines.map((guideline, index) => (
              <motion.div
                key={guideline.principle}
                variants={fadeInUp}
                className='bg-slate-50 rounded-2xl p-6 border border-slate-200'>
                <div className='flex items-center gap-3 mb-4'>
                  <span className='w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm'>
                    {index + 1}
                  </span>
                  <h3 className='text-xl font-bold text-slate-900'>
                    {guideline.principle}
                  </h3>
                </div>
                <p className='text-slate-600 mb-4'>{guideline.description}</p>
                <ul className='space-y-2'>
                  {guideline.items.map(item => (
                    <li
                      key={item}
                      className='flex items-start gap-2 text-sm text-slate-700'>
                      <CheckCircle className='w-4 h-4 text-emerald-600 shrink-0 mt-0.5' />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Feedback Section */}
      <AnimatedSection className='py-16 bg-slate-50'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            variants={fadeInUp}
            className='bg-white rounded-2xl p-8 shadow-sm border border-slate-200 text-center'>
            <MessageSquare className='w-12 h-12 text-emerald-600 mx-auto mb-4' />
            <h2 className='text-2xl font-bold text-slate-900 mb-4'>
              Feedback & Assistance
            </h2>
            <p className='text-slate-600 mb-6 max-w-2xl mx-auto'>
              We welcome your feedback on the accessibility of Digital Library
              Hub. If you encounter accessibility barriers or have suggestions
              for improvement, please let us know:
            </p>

            <div className='grid sm:grid-cols-2 gap-6 text-left mb-8'>
              <div className='bg-slate-50 rounded-xl p-4'>
                <h3 className='font-semibold text-slate-900 mb-2'>Email Us</h3>
                <p className='text-slate-600 text-sm'>
                  accessibility@digitallibraryhub.edu
                </p>
              </div>
              <div className='bg-slate-50 rounded-xl p-4'>
                <h3 className='font-semibold text-slate-900 mb-2'>Call Us</h3>
                <p className='text-slate-600 text-sm'>
                  +1 (234) 567-890 (Mon-Fri, 9am-5pm EST)
                </p>
              </div>
            </div>

            <p className='text-sm text-slate-500 mb-6'>
              We aim to respond to accessibility feedback within 2 business
              days.
            </p>

            <Link
              href='/contact'
              className='inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors'>
              Contact Us
            </Link>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Additional Resources */}
      <AnimatedSection className='py-16 bg-white'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div variants={fadeInUp}>
            <h2 className='text-2xl font-bold text-slate-900 mb-6 text-center'>
              Accessibility Resources
            </h2>
            <div className='bg-slate-50 rounded-2xl p-6 border border-slate-200'>
              <p className='text-slate-600 mb-4'>
                Learn more about web accessibility and assistive technologies:
              </p>
              <ul className='space-y-2 text-slate-700'>
                <li>
                  <a
                    href='https://www.w3.org/WAI/'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-emerald-600 hover:text-emerald-700 underline'>
                    W3C Web Accessibility Initiative (WAI)
                  </a>
                </li>
                <li>
                  <a
                    href='https://www.w3.org/WAI/WCAG21/quickref/'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-emerald-600 hover:text-emerald-700 underline'>
                    WCAG 2.1 Quick Reference Guide
                  </a>
                </li>
                <li>
                  <a
                    href='https://www.ala.org/advocacy/diversity/accessibility'
                    target='_blank'
                    rel='noopener noreferrer'
                    className='text-emerald-600 hover:text-emerald-700 underline'>
                    ALA Library Accessibility Resources
                  </a>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </AnimatedSection>
    </>
  );
}
