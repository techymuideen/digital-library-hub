'use client';

import { motion } from 'framer-motion';
import {
  Scale,
  FileCheck,
  AlertTriangle,
  Ban,
  BookOpen,
  Gavel,
} from 'lucide-react';
import { AnimatedSection, fadeInUp } from '../components/AnimationWrappers';

/**
 * Terms of Service Page
 *
 * Demonstrates LIS principles of:
 * - Clear policy communication
 * - Organized legal information
 * - Accessible language for all users
 */

const sections = [
  {
    icon: FileCheck,
    title: 'Acceptance of Terms',
    content: `By accessing or using the Digital Library Hub website and services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.

These Terms of Service apply to all visitors, users, and others who access or use our services, including:
• Browse-only visitors
• Registered users with accounts
• Institutional partners
• API users and developers

We reserve the right to update these terms at any time, and your continued use of the service constitutes acceptance of any modifications.`,
  },
  {
    icon: BookOpen,
    title: 'Use of Services',
    content: `Our services are designed to support research, education, and information access. You agree to use our services only for lawful purposes and in accordance with these Terms. Specifically, you agree to:

• Provide accurate information when creating an account
• Maintain the security of your account credentials
• Use resources for legitimate research and educational purposes
• Respect intellectual property rights and copyright restrictions
• Cite sources appropriately when using our materials
• Not attempt to circumvent access controls or security measures
• Not use automated systems to scrape or harvest data without permission
• Comply with all applicable laws and regulations

Educational and non-commercial use of our resources is encouraged within the bounds of fair use and applicable licenses.`,
  },
  {
    icon: Scale,
    title: 'Intellectual Property',
    content: `The Digital Library Hub website and its original content, features, and functionality are owned by Digital Library Hub and are protected by international copyright, trademark, and other intellectual property laws.

Content Ownership:
• Original content created by Digital Library Hub is our property
• Third-party content is subject to the rights of respective owners
• Metadata and cataloguing records may be used under open licenses
• User-submitted content remains the property of the user

License to Use:
• We grant you a limited, non-exclusive license to access and use our services
• This license does not include the right to modify, distribute, or create derivative works
• Commercial use requires written permission
• Open access resources may have specific license terms that apply`,
  },
  {
    icon: Ban,
    title: 'Prohibited Activities',
    content: `You may not engage in any of the following activities:

• Violating laws or regulations in your jurisdiction
• Infringing on intellectual property rights
• Transmitting viruses, malware, or harmful code
• Attempting to gain unauthorized access to our systems
• Interfering with other users' access to services
• Misrepresenting your identity or affiliation
• Using our services for spam or unsolicited communications
• Harvesting user information without consent
• Reselling or redistributing our services without authorization
• Any activity that could damage, disable, or impair our services

Violation of these prohibitions may result in immediate termination of your access and potential legal action.`,
  },
  {
    icon: AlertTriangle,
    title: 'Disclaimers and Limitations',
    content: `Our services are provided "as is" and "as available" without warranties of any kind, either express or implied. We do not guarantee that:

• Services will be uninterrupted or error-free
• Information will be completely accurate or current
• Defects will be corrected
• The site is free of viruses or harmful components

Limitation of Liability:
Digital Library Hub shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from:
• Your use or inability to use our services
• Any unauthorized access to your data
• Any third-party content or conduct
• Any errors or omissions in content

Our total liability shall not exceed the amount you paid us, if any, in the past twelve months.`,
  },
  {
    icon: Gavel,
    title: 'Governing Law',
    content: `These Terms of Service shall be governed by and construed in accordance with applicable laws, without regard to conflict of law principles.

Dispute Resolution:
• We encourage you to contact us first to resolve any disputes
• Any disputes shall be resolved through binding arbitration
• Class action lawsuits are waived to the extent permitted by law
• You retain the right to bring claims in small claims court

Severability:
If any provision of these Terms is found to be unenforceable, the remaining provisions will continue in full force and effect.

Entire Agreement:
These Terms constitute the entire agreement between you and Digital Library Hub regarding the use of our services.`,
  },
];

export default function TermsPage() {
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
              Terms of Service
            </h1>
            <p className='text-xl text-emerald-100'>
              Please read these terms carefully before using our services.
            </p>
            <p className='text-sm text-slate-400 mt-4'>
              Effective Date: December 19, 2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <AnimatedSection className='py-12 bg-white'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            variants={fadeInUp}
            className='prose prose-slate max-w-none'>
            <p className='text-lg text-slate-600 leading-relaxed'>
              Welcome to Digital Library Hub. These Terms of Service
              (&quot;Terms&quot;) govern your access to and use of our website,
              services, and resources. By using our services, you acknowledge
              that you have read, understood, and agree to be bound by these
              Terms. Our mission is to provide equitable access to information
              resources while maintaining ethical standards in information
              science practice.
            </p>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Terms Sections */}
      <AnimatedSection className='py-12 bg-slate-50'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='space-y-12'>
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.div
                  key={section.title}
                  variants={fadeInUp}
                  className='bg-white rounded-2xl p-8 shadow-sm border border-slate-200'>
                  <div className='flex items-start gap-4'>
                    <div className='shrink-0 w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center'>
                      <Icon
                        className='w-6 h-6 text-blue-700'
                        aria-hidden='true'
                      />
                    </div>
                    <div className='flex-1'>
                      <h2 className='text-xl font-bold text-slate-900 mb-4'>
                        {index + 1}. {section.title}
                      </h2>
                      <div className='text-slate-600 whitespace-pre-line leading-relaxed'>
                        {section.content}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* Contact Section */}
      <AnimatedSection className='py-12 bg-white'>
        <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            variants={fadeInUp}
            className='bg-blue-50 rounded-2xl p-8 border border-blue-200'>
            <h2 className='text-xl font-bold text-slate-900 mb-4'>
              Questions About These Terms?
            </h2>
            <p className='text-slate-600 mb-4'>
              If you have any questions about these Terms of Service, please
              contact us:
            </p>
            <div className='space-y-2 text-slate-700'>
              <p>
                <strong>Email:</strong> legal@digitallibraryhub.edu
              </p>
              <p>
                <strong>Address:</strong> 123 Library Avenue, Information City,
                IC 54321
              </p>
              <p>
                <strong>Phone:</strong> +1 (234) 567-890
              </p>
            </div>
          </motion.div>
        </div>
      </AnimatedSection>
    </>
  );
}
