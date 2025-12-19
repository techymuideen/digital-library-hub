'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  User,
  ArrowRight,
  Tag,
  TrendingUp,
} from 'lucide-react';
import {
  AnimatedSection,
  AnimatedCard,
  fadeInUp,
} from '../components/AnimationWrappers';

/**
 * Blog/Insights Page
 *
 * Demonstrates LIS content organization through:
 * - Chronological article listing
 * - Category-based grouping
 * - Clear metadata display (date, author, read time)
 * - Related topics/tags for discoverability
 */

// Blog posts data with rich metadata
const blogPosts = [
  {
    id: 1,
    slug: 'future-of-digital-libraries',
    title: 'The Future of Digital Libraries: Trends Shaping Information Access',
    excerpt:
      'Exploring how AI, linked data, and user experience design are transforming how we discover and interact with digital collections in the 21st century.',
    content:
      'As digital libraries continue to evolve, we see significant shifts in how information is organized, discovered, and consumed...',
    author: 'Dr. Sarah Chen',
    authorRole: 'Information Science Director',
    date: '2024-12-15',
    readTime: '8 min read',
    category: 'Digital Libraries',
    tags: ['AI', 'UX Design', 'Linked Data', 'Discovery Systems'],
    featured: true,
  },
  {
    id: 2,
    slug: 'metadata-quality-matters',
    title:
      'Why Metadata Quality Matters: Best Practices for Resource Description',
    excerpt:
      'Poor metadata renders resources invisible. Learn the principles of creating high-quality descriptive, administrative, and structural metadata.',
    content:
      'Metadata is often called data about data, but this undersells its importance in information retrieval...',
    author: 'Michael Torres',
    authorRole: 'Cataloguing Specialist',
    date: '2024-12-10',
    readTime: '6 min read',
    category: 'Metadata',
    tags: ['Dublin Core', 'MARC', 'Best Practices', 'Quality Control'],
    featured: true,
  },
  {
    id: 3,
    slug: 'knowledge-management-organizations',
    title: 'Knowledge Management in Modern Organizations: An LIS Perspective',
    excerpt:
      'How library and information science principles apply to corporate knowledge management, including taxonomy development and information architecture.',
    content:
      'Knowledge management has emerged as a critical discipline for organizations seeking competitive advantage...',
    author: 'Emily Rodriguez',
    authorRole: 'Knowledge Management Consultant',
    date: '2024-12-05',
    readTime: '10 min read',
    category: 'Knowledge Management',
    tags: ['Taxonomy', 'Information Architecture', 'Enterprise', 'KM Strategy'],
    featured: false,
  },
  {
    id: 4,
    slug: 'open-access-movement',
    title:
      'The Open Access Movement: Progress, Challenges, and Future Directions',
    excerpt:
      'Examining the state of open access publishing, from gold and green OA models to Plan S and the push for equitable global access to research.',
    content:
      'The open access movement has made significant strides in democratizing access to scholarly research...',
    author: 'Dr. James Patterson',
    authorRole: 'Scholarly Communications Librarian',
    date: '2024-11-28',
    readTime: '7 min read',
    category: 'Open Access',
    tags: ['Publishing', 'Plan S', 'Scholarly Communication', 'Equity'],
    featured: false,
  },
  {
    id: 5,
    slug: 'information-literacy-digital-age',
    title: 'Teaching Information Literacy in the Age of Misinformation',
    excerpt:
      'Strategies for developing critical evaluation skills in students and the public, combating fake news through information literacy education.',
    content:
      'In an era of information abundance, the ability to critically evaluate sources has never been more important...',
    author: 'Lisa Thompson',
    authorRole: 'Information Literacy Coordinator',
    date: '2024-11-20',
    readTime: '9 min read',
    category: 'Information Literacy',
    tags: [
      'Media Literacy',
      'Critical Thinking',
      'Education',
      'Misinformation',
    ],
    featured: true,
  },
  {
    id: 6,
    slug: 'digital-preservation-strategies',
    title: 'Digital Preservation Strategies for Long-Term Access',
    excerpt:
      'Implementing OAIS-compliant preservation programs, format migration policies, and ensuring authentic access to digital materials over time.',
    content:
      'Digital preservation presents unique challenges compared to traditional conservation...',
    author: 'Robert Kim',
    authorRole: 'Digital Preservation Archivist',
    date: '2024-11-15',
    readTime: '11 min read',
    category: 'Digital Preservation',
    tags: ['OAIS', 'Format Migration', 'Authenticity', 'Archives'],
    featured: false,
  },
];

// Category counts for sidebar
const categories = [
  { name: 'Digital Libraries', count: 4 },
  { name: 'Metadata', count: 6 },
  { name: 'Knowledge Management', count: 3 },
  { name: 'Open Access', count: 5 },
  { name: 'Information Literacy', count: 7 },
  { name: 'Digital Preservation', count: 4 },
];

// Popular tags
const popularTags = [
  'AI',
  'Metadata',
  'Open Access',
  'Digital Libraries',
  'Information Literacy',
  'Cataloguing',
  'UX Design',
  'Archives',
];

export default function BlogPage() {
  const featuredPosts = blogPosts.filter(post => post.featured);
  const recentPosts = blogPosts.filter(post => !post.featured);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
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
              Insights & Articles
            </h1>
            <p className='text-xl text-emerald-100'>
              Exploring trends, best practices, and innovations in library and
              information science. Stay informed with expert perspectives.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Posts */}
      <AnimatedSection className='py-16 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div
            variants={fadeInUp}
            className='flex items-center gap-2 mb-8'>
            <TrendingUp className='w-5 h-5 text-emerald-600' />
            <h2 className='text-2xl font-bold text-slate-900'>
              Featured Articles
            </h2>
          </motion.div>

          <div className='grid lg:grid-cols-3 gap-8'>
            {featuredPosts.map((post, index) => (
              <AnimatedCard
                key={post.id}
                className={`bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-200 hover:border-emerald-300 transition-all group ${
                  index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
                }`}>
                <div className={`p-6 ${index === 0 ? 'lg:p-8' : ''}`}>
                  <div className='flex items-center gap-3 mb-4'>
                    <span className='px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full'>
                      {post.category}
                    </span>
                    <span className='text-sm text-slate-500 flex items-center gap-1'>
                      <Clock className='w-4 h-4' />
                      {post.readTime}
                    </span>
                  </div>

                  <h3
                    className={`font-bold text-slate-900 mb-3 group-hover:text-emerald-700 transition-colors ${
                      index === 0 ? 'text-2xl lg:text-3xl' : 'text-xl'
                    }`}>
                    {post.title}
                  </h3>

                  <p
                    className={`text-slate-600 mb-4 ${index === 0 ? 'text-lg' : ''}`}>
                    {post.excerpt}
                  </p>

                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-3'>
                      <div className='w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center'>
                        <User className='w-5 h-5 text-slate-500' />
                      </div>
                      <div>
                        <p className='text-sm font-medium text-slate-900'>
                          {post.author}
                        </p>
                        <p className='text-xs text-slate-500'>
                          {formatDate(post.date)}
                        </p>
                      </div>
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className='inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium text-sm'>
                      Read more
                      <ArrowRight className='w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform' />
                    </Link>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Main Content with Sidebar */}
      <AnimatedSection className='py-16 bg-slate-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid lg:grid-cols-3 gap-12'>
            {/* Articles List */}
            <div className='lg:col-span-2'>
              <motion.h2
                variants={fadeInUp}
                className='text-2xl font-bold text-slate-900 mb-8'>
                Recent Articles
              </motion.h2>

              <div className='space-y-8'>
                {recentPosts.map(post => (
                  <AnimatedCard
                    key={post.id}
                    className='bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:border-emerald-300 transition-all group'>
                    <div className='flex items-center gap-3 mb-3'>
                      <span className='px-3 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-full'>
                        {post.category}
                      </span>
                      <span className='text-sm text-slate-500 flex items-center gap-1'>
                        <Calendar className='w-4 h-4' />
                        {formatDate(post.date)}
                      </span>
                      <span className='text-sm text-slate-500 flex items-center gap-1'>
                        <Clock className='w-4 h-4' />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className='text-xl font-bold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors'>
                      {post.title}
                    </h3>

                    <p className='text-slate-600 mb-4'>{post.excerpt}</p>

                    <div className='flex flex-wrap gap-2 mb-4'>
                      {post.tags.slice(0, 4).map(tag => (
                        <span
                          key={tag}
                          className='px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md'>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className='flex items-center justify-between pt-4 border-t border-slate-100'>
                      <div className='flex items-center gap-2'>
                        <div className='w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center'>
                          <User className='w-4 h-4 text-slate-500' />
                        </div>
                        <span className='text-sm text-slate-600'>
                          {post.author}
                        </span>
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className='inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium text-sm'>
                        Read article
                        <ArrowRight className='w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform' />
                      </Link>
                    </div>
                  </AnimatedCard>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <aside className='lg:col-span-1'>
              <div className='sticky top-24 space-y-8'>
                {/* Categories */}
                <motion.div
                  variants={fadeInUp}
                  className='bg-white rounded-2xl p-6 shadow-sm border border-slate-200'>
                  <h3 className='font-bold text-slate-900 mb-4 flex items-center gap-2'>
                    <Tag className='w-5 h-5 text-emerald-600' />
                    Categories
                  </h3>
                  <ul className='space-y-2'>
                    {categories.map(category => (
                      <li key={category.name}>
                        <button className='w-full flex items-center justify-between py-2 px-3 rounded-lg hover:bg-slate-50 transition-colors text-left'>
                          <span className='text-slate-700'>
                            {category.name}
                          </span>
                          <span className='text-sm text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full'>
                            {category.count}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Popular Tags */}
                <motion.div
                  variants={fadeInUp}
                  className='bg-white rounded-2xl p-6 shadow-sm border border-slate-200'>
                  <h3 className='font-bold text-slate-900 mb-4'>
                    Popular Tags
                  </h3>
                  <div className='flex flex-wrap gap-2'>
                    {popularTags.map(tag => (
                      <button
                        key={tag}
                        className='px-3 py-1.5 bg-slate-100 text-slate-700 text-sm rounded-full hover:bg-emerald-100 hover:text-emerald-700 transition-colors'>
                        {tag}
                      </button>
                    ))}
                  </div>
                </motion.div>

                {/* Newsletter */}
                <motion.div
                  variants={fadeInUp}
                  className='bg-emerald-700 rounded-2xl p-6 text-white'>
                  <h3 className='font-bold mb-2'>Stay Updated</h3>
                  <p className='text-emerald-100 text-sm mb-4'>
                    Subscribe to our newsletter for the latest LIS insights and
                    resources.
                  </p>
                  <form className='space-y-3'>
                    <input
                      type='email'
                      placeholder='Your email address'
                      className='w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 placeholder-white/60 text-white focus:outline-none focus:ring-2 focus:ring-white/30'
                      aria-label='Email for newsletter'
                    />
                    <button
                      type='submit'
                      className='w-full px-4 py-2 bg-white text-emerald-700 font-medium rounded-lg hover:bg-emerald-50 transition-colors'>
                      Subscribe
                    </button>
                  </form>
                </motion.div>
              </div>
            </aside>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
