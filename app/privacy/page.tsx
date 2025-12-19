'use client';

import { motion } from 'framer-motion';
import { Shield, Eye, Lock, FileText, Users, Bell } from 'lucide-react';
import { AnimatedSection, fadeInUp } from '../components/AnimationWrappers';

/**
 * Privacy Policy Page
 *
 * Demonstrates LIS principles of:
 * - Transparent information practices
 * - Clear organization of policy sections
 * - User rights regarding their information
 */

const sections = [
  {
    icon: Eye,
    title: 'Information We Collect',
    content: `We collect information you provide directly to us, such as when you create an account, submit a contact form, subscribe to our newsletter, or communicate with us. This may include:
    
• Name and contact information (email address, phone number)
• Institutional affiliation
• Research interests and areas of study
• Usage data and preferences
• Feedback and correspondence

We also automatically collect certain information when you visit our website, including your IP address, browser type, operating system, referring URLs, and information about how you interact with our services.`,
  },
  {
    icon: FileText,
    title: 'How We Use Your Information',
    content: `We use the information we collect to:

• Provide, maintain, and improve our services
• Process and respond to your inquiries and requests
• Send you technical notices, updates, and administrative messages
• Personalize your experience and provide tailored content recommendations
• Monitor and analyze trends, usage, and activities
• Detect, investigate, and prevent fraudulent transactions and abuse
• Comply with legal obligations and protect our rights

As an information science organization, we are committed to using your data responsibly and in accordance with professional ethics standards.`,
  },
  {
    icon: Users,
    title: 'Information Sharing',
    content: `We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:

• With service providers who assist in our operations
• With partner institutions when you request inter-library services
• When required by law or to respond to legal process
• To protect the rights, property, and safety of our organization and users
• With your consent or at your direction

Any third parties with whom we share data are bound by confidentiality agreements and are prohibited from using the information for any purpose other than providing services to us.`,
  },
  {
    icon: Lock,
    title: 'Data Security',
    content: `We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. These measures include:

• Encryption of data in transit and at rest
• Regular security assessments and audits
• Access controls and authentication requirements
• Staff training on data protection practices
• Incident response procedures

While we strive to protect your information, no method of transmission over the Internet or electronic storage is 100% secure. We encourage you to use strong passwords and protect your login credentials.`,
  },
  {
    icon: Shield,
    title: 'Your Rights',
    content: `You have the following rights regarding your personal information:

• Access: Request a copy of the personal data we hold about you
• Correction: Request correction of inaccurate or incomplete data
• Deletion: Request deletion of your personal data, subject to legal requirements
• Portability: Request transfer of your data to another service
• Objection: Object to certain processing of your personal data
• Withdrawal: Withdraw consent where processing is based on consent

To exercise any of these rights, please contact us using the information provided below. We will respond to your request within 30 days.`,
  },
  {
    icon: Bell,
    title: 'Updates to This Policy',
    content: `We may update this Privacy Policy from time to time to reflect changes in our practices or for legal, operational, or regulatory reasons. We will notify you of any material changes by:

• Posting the updated policy on this page
• Updating the "Last Updated" date
• Sending you an email notification (for registered users)

We encourage you to review this Privacy Policy periodically to stay informed about how we are protecting your information.`,
  },
];

export default function PrivacyPage() {
  return (
    <>
      {/* Page Header */}
      <section className='bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className='max-w-3xl'>
            <h1 className='text-4xl sm:text-5xl font-bold mb-6'>
              Privacy Policy
            </h1>
            <p className='text-xl text-emerald-100'>
              Your privacy matters to us. Learn how we collect, use, and protect
              your personal information.
            </p>
            <p className='text-sm text-slate-400 mt-4'>
              Last Updated: December 19, 2025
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
              Digital Library Hub (&quot;we,&quot; &quot;our,&quot; or
              &quot;us&quot;) is committed to protecting your privacy and
              ensuring the security of your personal information. This Privacy
              Policy explains how we collect, use, disclose, and safeguard your
              information when you visit our website or use our services. As
              information professionals, we understand the importance of
              responsible data stewardship and adhere to the highest ethical
              standards in handling your information.
            </p>
          </motion.div>
        </div>
      </AnimatedSection>

      {/* Policy Sections */}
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
                    <div className='flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center'>
                      <Icon
                        className='w-6 h-6 text-emerald-700'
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
            className='bg-emerald-50 rounded-2xl p-8 border border-emerald-200'>
            <h2 className='text-xl font-bold text-slate-900 mb-4'>
              Contact Us About Privacy
            </h2>
            <p className='text-slate-600 mb-4'>
              If you have any questions or concerns about this Privacy Policy or
              our data practices, please contact us:
            </p>
            <div className='space-y-2 text-slate-700'>
              <p>
                <strong>Email:</strong> privacy@digitallibraryhub.edu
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
