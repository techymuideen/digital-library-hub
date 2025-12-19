'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  Users,
  BookOpen,
} from 'lucide-react';
import {
  AnimatedSection,
  AnimatedCard,
  fadeInUp,
} from '../components/AnimationWrappers';

/**
 * Contact Page
 *
 * Implements LIS principles of:
 * - Clear information architecture for contact methods
 * - Accessible form design with proper labels
 * - Validation and user feedback
 * - Multiple contact channels for different user preferences
 */

// Contact methods data
const contactMethods = [
  {
    icon: Mail,
    title: 'Email Us',
    value: 'info@digitallibraryhub.edu',
    description: 'General inquiries and support requests',
    action: 'mailto:info@digitallibraryhub.edu',
  },
  {
    icon: Phone,
    title: 'Call Us',
    value: '+1 (234) 567-890',
    description: 'Mon-Fri, 9:00 AM - 5:00 PM EST',
    action: 'tel:+1234567890',
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    value: '123 Library Avenue',
    description: 'Information City, IC 54321',
    action: '#map',
  },
];

// Inquiry types for dropdown
const inquiryTypes = [
  { value: '', label: 'Select an inquiry type' },
  { value: 'general', label: 'General Information' },
  { value: 'services', label: 'Service Inquiry' },
  { value: 'research', label: 'Research Assistance' },
  { value: 'partnership', label: 'Partnership Opportunities' },
  { value: 'technical', label: 'Technical Support' },
  { value: 'feedback', label: 'Feedback & Suggestions' },
];

// Quick help topics
const quickHelp = [
  {
    icon: MessageSquare,
    title: 'FAQs',
    description: 'Find answers to common questions about our services.',
    href: '#faq',
  },
  {
    icon: Users,
    title: 'Research Consultation',
    description:
      'Schedule a one-on-one session with an information specialist.',
    href: '/services#research',
  },
  {
    icon: BookOpen,
    title: 'Resource Guides',
    description: 'Browse our collection of subject guides and tutorials.',
    href: '/resources',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');

  // Form validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.inquiryType) {
      newErrors.inquiryType = 'Please select an inquiry type';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 20) {
      newErrors.message = 'Message must be at least 20 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        inquiryType: '',
        subject: '',
        message: '',
      });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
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
            <h1 className='text-4xl sm:text-5xl font-bold mb-6'>Contact Us</h1>
            <p className='text-xl text-emerald-100'>
              Have a question or need assistance? We&apos;re here to help you
              navigate the world of information.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <AnimatedSection className='py-16 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid md:grid-cols-3 gap-6'>
            {contactMethods.map(method => {
              const Icon = method.icon;
              return (
                <AnimatedCard
                  key={method.title}
                  className='bg-slate-50 rounded-2xl p-6 text-center hover:bg-emerald-50 transition-colors group'>
                  <a href={method.action} className='block'>
                    <div className='w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center mx-auto mb-4 group-hover:bg-emerald-200 transition-colors'>
                      <Icon
                        className='w-7 h-7 text-emerald-700'
                        aria-hidden='true'
                      />
                    </div>
                    <h3 className='font-semibold text-slate-900 mb-1'>
                      {method.title}
                    </h3>
                    <p className='text-emerald-700 font-medium mb-1'>
                      {method.value}
                    </p>
                    <p className='text-sm text-slate-500'>
                      {method.description}
                    </p>
                  </a>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </AnimatedSection>

      {/* Contact Form Section */}
      <AnimatedSection className='py-16 bg-slate-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid lg:grid-cols-2 gap-12'>
            {/* Form */}
            <motion.div variants={fadeInUp}>
              <h2 className='text-3xl font-bold text-slate-900 mb-2'>
                Send Us a Message
              </h2>
              <p className='text-slate-600 mb-8'>
                Fill out the form below and we&apos;ll get back to you within
                1-2 business days.
              </p>

              {submitStatus === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className='bg-green-50 border border-green-200 rounded-2xl p-8 text-center'>
                  <CheckCircle className='w-16 h-16 text-green-500 mx-auto mb-4' />
                  <h3 className='text-xl font-semibold text-green-800 mb-2'>
                    Message Sent Successfully!
                  </h3>
                  <p className='text-green-700 mb-4'>
                    Thank you for reaching out. Our team will review your
                    inquiry and respond shortly.
                  </p>
                  <button
                    onClick={() => setSubmitStatus('idle')}
                    className='text-green-700 font-medium hover:text-green-800'>
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className='space-y-6' noValidate>
                  {/* Name Field */}
                  <div>
                    <label
                      htmlFor='name'
                      className='block text-sm font-medium text-slate-700 mb-1'>
                      Full Name <span className='text-red-500'>*</span>
                    </label>
                    <input
                      type='text'
                      id='name'
                      name='name'
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.name
                          ? 'border-red-300 bg-red-50'
                          : 'border-slate-300'
                      } focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors`}
                      placeholder='John Doe'
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                    />
                    {errors.name && (
                      <p
                        id='name-error'
                        className='mt-1 text-sm text-red-600 flex items-center gap-1'>
                        <AlertCircle className='w-4 h-4' />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email Field */}
                  <div>
                    <label
                      htmlFor='email'
                      className='block text-sm font-medium text-slate-700 mb-1'>
                      Email Address <span className='text-red-500'>*</span>
                    </label>
                    <input
                      type='email'
                      id='email'
                      name='email'
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.email
                          ? 'border-red-300 bg-red-50'
                          : 'border-slate-300'
                      } focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors`}
                      placeholder='john.doe@example.com'
                      aria-invalid={!!errors.email}
                      aria-describedby={
                        errors.email ? 'email-error' : undefined
                      }
                    />
                    {errors.email && (
                      <p
                        id='email-error'
                        className='mt-1 text-sm text-red-600 flex items-center gap-1'>
                        <AlertCircle className='w-4 h-4' />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Inquiry Type Field */}
                  <div>
                    <label
                      htmlFor='inquiryType'
                      className='block text-sm font-medium text-slate-700 mb-1'>
                      Inquiry Type <span className='text-red-500'>*</span>
                    </label>
                    <select
                      id='inquiryType'
                      name='inquiryType'
                      value={formData.inquiryType}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.inquiryType
                          ? 'border-red-300 bg-red-50'
                          : 'border-slate-300'
                      } focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors`}
                      aria-invalid={!!errors.inquiryType}
                      aria-describedby={
                        errors.inquiryType ? 'inquiryType-error' : undefined
                      }>
                      {inquiryTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                    {errors.inquiryType && (
                      <p
                        id='inquiryType-error'
                        className='mt-1 text-sm text-red-600 flex items-center gap-1'>
                        <AlertCircle className='w-4 h-4' />
                        {errors.inquiryType}
                      </p>
                    )}
                  </div>

                  {/* Subject Field */}
                  <div>
                    <label
                      htmlFor='subject'
                      className='block text-sm font-medium text-slate-700 mb-1'>
                      Subject <span className='text-red-500'>*</span>
                    </label>
                    <input
                      type='text'
                      id='subject'
                      name='subject'
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.subject
                          ? 'border-red-300 bg-red-50'
                          : 'border-slate-300'
                      } focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors`}
                      placeholder='Brief description of your inquiry'
                      aria-invalid={!!errors.subject}
                      aria-describedby={
                        errors.subject ? 'subject-error' : undefined
                      }
                    />
                    {errors.subject && (
                      <p
                        id='subject-error'
                        className='mt-1 text-sm text-red-600 flex items-center gap-1'>
                        <AlertCircle className='w-4 h-4' />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message Field */}
                  <div>
                    <label
                      htmlFor='message'
                      className='block text-sm font-medium text-slate-700 mb-1'>
                      Message <span className='text-red-500'>*</span>
                    </label>
                    <textarea
                      id='message'
                      name='message'
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.message
                          ? 'border-red-300 bg-red-50'
                          : 'border-slate-300'
                      } focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors resize-none`}
                      placeholder='Please provide details about your inquiry...'
                      aria-invalid={!!errors.message}
                      aria-describedby={
                        errors.message ? 'message-error' : undefined
                      }
                    />
                    {errors.message && (
                      <p
                        id='message-error'
                        className='mt-1 text-sm text-red-600 flex items-center gap-1'>
                        <AlertCircle className='w-4 h-4' />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type='submit'
                    disabled={isSubmitting}
                    className='w-full flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-400 text-white font-semibold rounded-lg transition-colors'>
                    {isSubmitting ? (
                      <>
                        <svg
                          className='animate-spin h-5 w-5\'
                          viewBox='0 0 24 24'>
                          <circle
                            className='opacity-25'
                            cx='12'
                            cy='12'
                            r='10'
                            stroke='currentColor'
                            strokeWidth='4'
                            fill='none'
                          />
                          <path
                            className='opacity-75'
                            fill='currentColor'
                            d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                          />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className='w-5 h-5' />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Side Content */}
            <motion.div variants={fadeInUp} className='space-y-8'>
              {/* Quick Help */}
              <div>
                <h3 className='text-xl font-bold text-slate-900 mb-4'>
                  Quick Help
                </h3>
                <div className='space-y-4'>
                  {quickHelp.map(item => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.title}
                        href={item.href}
                        className='flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-200 hover:border-emerald-300 transition-colors group'>
                        <div className='w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0 group-hover:bg-emerald-200 transition-colors'>
                          <Icon className='w-5 h-5 text-emerald-700' />
                        </div>
                        <div>
                          <h4 className='font-semibold text-slate-900 group-hover:text-emerald-700 transition-colors'>
                            {item.title}
                          </h4>
                          <p className='text-sm text-slate-600'>
                            {item.description}
                          </p>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Hours */}
              <div className='bg-white rounded-2xl p-6 border border-slate-200'>
                <h3 className='text-xl font-bold text-slate-900 mb-4 flex items-center gap-2'>
                  <Clock className='w-5 h-5 text-emerald-600' />
                  Service Hours
                </h3>
                <div className='space-y-3'>
                  <div className='flex justify-between'>
                    <span className='text-slate-600'>Monday - Friday</span>
                    <span className='font-medium text-slate-900'>
                      9:00 AM - 6:00 PM
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-slate-600'>Saturday</span>
                    <span className='font-medium text-slate-900'>
                      10:00 AM - 4:00 PM
                    </span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-slate-600'>Sunday</span>
                    <span className='font-medium text-slate-900'>Closed</span>
                  </div>
                  <hr className='my-3' />
                  <p className='text-sm text-slate-500'>
                    Online resources and digital services are available 24/7.
                  </p>
                </div>
              </div>

              {/* Location Map Placeholder */}
              <div className='bg-slate-200 rounded-2xl h-64 flex items-center justify-center'>
                <div className='text-center'>
                  <MapPin className='w-12 h-12 text-slate-400 mx-auto mb-2' />
                  <p className='text-slate-500'>Interactive Map</p>
                  <p className='text-sm text-slate-400'>
                    123 Library Avenue, Information City
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
