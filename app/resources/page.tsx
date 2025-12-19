'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  BookOpen,
  Tag,
  FileCode,
  ExternalLink,
  Search,
  Filter,
  Globe,
  Lock,
  Unlock,
} from 'lucide-react';
import {
  AnimatedSection,
  AnimatedCard,
  fadeInUp,
} from '../components/AnimationWrappers';

/**
 * Resources Page
 *
 * Demonstrates LIS principles through:
 * - Organized resource categorization
 * - Search and filter functionality
 * - Clear metadata display for each resource
 * - Access indicators (open vs restricted)
 */

// Resource categories with filter capability
const categories = [
  { id: 'all', label: 'All Resources', icon: Database },
  { id: 'repositories', label: 'Digital Repositories', icon: Database },
  { id: 'journals', label: 'Open Access Journals', icon: BookOpen },
  { id: 'cataloguing', label: 'Cataloguing Tools', icon: Tag },
  { id: 'metadata', label: 'Metadata Standards', icon: FileCode },
];

// Resource data with rich metadata
const resources = [
  // Digital Repositories
  {
    id: 1,
    category: 'repositories',
    title: 'Digital Commons Network',
    description:
      'A network of institutional repositories hosting scholarly articles, theses, dissertations, and other research outputs from universities worldwide.',
    url: '#',
    access: 'open',
    tags: [
      'Institutional Repository',
      'Scholarly Communication',
      'Open Access',
    ],
    subjects: ['All Disciplines'],
  },
  {
    id: 2,
    category: 'repositories',
    title: 'HathiTrust Digital Library',
    description:
      'Partnership of academic and research libraries preserving and providing access to millions of digitized volumes from partner libraries.',
    url: '#',
    access: 'mixed',
    tags: ['Book Digitization', 'Preservation', 'Full-Text Search'],
    subjects: ['Humanities', 'Social Sciences', 'Sciences'],
  },
  {
    id: 3,
    category: 'repositories',
    title: 'Internet Archive',
    description:
      'Non-profit digital library offering free access to books, movies, music, websites, and more. Home of the Wayback Machine.',
    url: '#',
    access: 'open',
    tags: ['Web Archiving', 'Digital Preservation', 'Public Domain'],
    subjects: ['General', 'Web History'],
  },
  // Open Access Journals
  {
    id: 4,
    category: 'journals',
    title: 'Directory of Open Access Journals (DOAJ)',
    description:
      'Curated index of high-quality, peer-reviewed open access journals covering all scientific disciplines.',
    url: '#',
    access: 'open',
    tags: ['Journal Index', 'Peer Review', 'Quality Control'],
    subjects: ['All Disciplines'],
  },
  {
    id: 5,
    category: 'journals',
    title: 'PLOS ONE',
    description:
      'Multidisciplinary open access journal publishing primary research from any scientific discipline using peer review.',
    url: '#',
    access: 'open',
    tags: ['Multidisciplinary', 'Primary Research', 'APC Model'],
    subjects: ['Science', 'Medicine', 'Engineering'],
  },
  {
    id: 6,
    category: 'journals',
    title: 'First Monday',
    description:
      'Peer-reviewed journal on the Internet focusing on information science, technology, and societal impacts.',
    url: '#',
    access: 'open',
    tags: ['Information Science', 'Technology Studies', 'Diamond OA'],
    subjects: ['Information Science', 'Technology'],
  },
  // Cataloguing Tools
  {
    id: 7,
    category: 'cataloguing',
    title: 'OCLC Connexion',
    description:
      "Cataloguing interface providing access to WorldCat, the world's largest library cooperative database.",
    url: '#',
    access: 'restricted',
    tags: ['MARC Records', 'WorldCat', 'Copy Cataloguing'],
    subjects: ['Library Science'],
  },
  {
    id: 8,
    category: 'cataloguing',
    title: 'Library of Congress Authorities',
    description:
      'Authority files for names, titles, and subjects used to maintain consistency in library catalogues.',
    url: '#',
    access: 'open',
    tags: ['Name Authority', 'Subject Headings', 'LCSH'],
    subjects: ['Library Science', 'Cataloguing'],
  },
  {
    id: 9,
    category: 'cataloguing',
    title: 'RDA Toolkit',
    description:
      'Resource Description and Access guidelines for cataloguing in libraries, archives, and cultural institutions.',
    url: '#',
    access: 'restricted',
    tags: ['RDA', 'Cataloguing Rules', 'FRBR'],
    subjects: ['Library Science', 'Cataloguing'],
  },
  // Metadata Standards
  {
    id: 10,
    category: 'metadata',
    title: 'Dublin Core Metadata Initiative',
    description:
      'Simple yet effective metadata element set for cross-domain resource description and discovery.',
    url: '#',
    access: 'open',
    tags: ['15 Core Elements', 'Interoperability', 'Web Resources'],
    subjects: ['Metadata', 'Information Science'],
  },
  {
    id: 11,
    category: 'metadata',
    title: 'MARC Standards',
    description:
      'Machine-Readable Cataloging formats for bibliographic, authority, holdings, and classification data.',
    url: '#',
    access: 'open',
    tags: ['MARC21', 'Bibliographic Data', 'Library Systems'],
    subjects: ['Library Science', 'Cataloguing'],
  },
  {
    id: 12,
    category: 'metadata',
    title: 'Schema.org',
    description:
      'Collaborative vocabulary for structured data markup on web pages, improving search engine understanding.',
    url: '#',
    access: 'open',
    tags: ['Structured Data', 'SEO', 'JSON-LD'],
    subjects: ['Web Development', 'Search Engines'],
  },
];

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter resources based on category and search
  const filteredResources = resources.filter(resource => {
    const matchesCategory =
      activeCategory === 'all' || resource.category === activeCategory;
    const matchesSearch =
      searchQuery === '' ||
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.tags.some(tag =>
        tag.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    return matchesCategory && matchesSearch;
  });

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
            <h1 className='text-4xl sm:text-5xl font-bold mb-6'>Resources</h1>
            <p className='text-xl text-emerald-100'>
              Curated collection of digital repositories, open access journals,
              cataloguing tools, and metadata standards for information
              professionals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className='py-8 bg-white border-b border-slate-200 sticky top-16 z-40'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col lg:flex-row gap-4 items-center justify-between'>
            {/* Search Input */}
            <div className='relative w-full lg:w-96'>
              <Search
                className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400'
                aria-hidden='true'
              />
              <input
                type='search'
                placeholder='Search resources...'
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className='w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors'
                aria-label='Search resources'
              />
            </div>

            {/* Category Filters */}
            <div className='flex items-center gap-2 flex-wrap justify-center'>
              <Filter
                className='w-5 h-5 text-slate-500 hidden sm:block'
                aria-hidden='true'
              />
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeCategory === category.id
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                  aria-pressed={activeCategory === category.id}>
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <AnimatedSection className='py-12 bg-slate-50'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          {/* Results count */}
          <motion.p variants={fadeInUp} className='text-slate-600 mb-6'>
            Showing {filteredResources.length} resource
            {filteredResources.length !== 1 ? 's' : ''}
            {activeCategory !== 'all' &&
              ` in ${categories.find(c => c.id === activeCategory)?.label}`}
            {searchQuery && ` matching "${searchQuery}"`}
          </motion.p>

          {filteredResources.length > 0 ? (
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-6'>
              {filteredResources.map(resource => (
                <AnimatedCard
                  key={resource.id}
                  className='bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:border-emerald-300 transition-all group'>
                  <div className='flex items-start justify-between mb-4'>
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        resource.access === 'open'
                          ? 'bg-green-100 text-green-700'
                          : resource.access === 'restricted'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-amber-100 text-amber-700'
                      }`}>
                      <span className='flex items-center gap-1'>
                        {resource.access === 'open' ? (
                          <>
                            <Unlock className='w-3 h-3' /> Open Access
                          </>
                        ) : resource.access === 'restricted' ? (
                          <>
                            <Lock className='w-3 h-3' /> Subscription
                          </>
                        ) : (
                          <>
                            <Globe className='w-3 h-3' /> Mixed Access
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  <h3 className='text-lg font-semibold text-slate-900 mb-2 group-hover:text-emerald-700 transition-colors'>
                    {resource.title}
                  </h3>

                  <p className='text-sm text-slate-600 mb-4 line-clamp-3'>
                    {resource.description}
                  </p>

                  {/* Tags */}
                  <div className='flex flex-wrap gap-2 mb-4'>
                    {resource.tags.slice(0, 3).map(tag => (
                      <span
                        key={tag}
                        className='px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md'>
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Subjects */}
                  <div className='text-xs text-slate-500 mb-4'>
                    <strong>Subjects:</strong> {resource.subjects.join(', ')}
                  </div>

                  <a
                    href={resource.url}
                    className='inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium text-sm'
                    target='_blank'
                    rel='noopener noreferrer'>
                    Visit Resource
                    <ExternalLink className='w-4 h-4' />
                  </a>
                </AnimatedCard>
              ))}
            </div>
          ) : (
            <motion.div variants={fadeInUp} className='text-center py-12'>
              <Database className='w-12 h-12 text-slate-300 mx-auto mb-4' />
              <h3 className='text-lg font-semibold text-slate-900 mb-2'>
                No resources found
              </h3>
              <p className='text-slate-600'>
                Try adjusting your search or filter criteria.
              </p>
            </motion.div>
          )}
        </div>
      </AnimatedSection>

      {/* Standards Quick Reference */}
      <AnimatedSection className='py-20 bg-white'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <motion.div variants={fadeInUp} className='text-center mb-12'>
            <h2 className='text-3xl sm:text-4xl font-bold text-slate-900 mb-4'>
              Metadata Standards Quick Reference
            </h2>
            <p className='text-lg text-slate-600 max-w-2xl mx-auto'>
              Understanding when to use different metadata schemas for optimal
              resource description and interoperability.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className='overflow-x-auto'>
            <table className='w-full border-collapse bg-white rounded-xl overflow-hidden shadow-sm'>
              <thead>
                <tr className='bg-slate-100'>
                  <th className='text-left px-6 py-4 font-semibold text-slate-900'>
                    Standard
                  </th>
                  <th className='text-left px-6 py-4 font-semibold text-slate-900'>
                    Best For
                  </th>
                  <th className='text-left px-6 py-4 font-semibold text-slate-900'>
                    Elements
                  </th>
                  <th className='text-left px-6 py-4 font-semibold text-slate-900'>
                    Complexity
                  </th>
                </tr>
              </thead>
              <tbody className='divide-y divide-slate-200'>
                <tr className='hover:bg-slate-50'>
                  <td className='px-6 py-4 font-medium text-slate-900'>
                    Dublin Core
                  </td>
                  <td className='px-6 py-4 text-slate-600'>
                    Web resources, cross-domain discovery
                  </td>
                  <td className='px-6 py-4 text-slate-600'>15 core elements</td>
                  <td className='px-6 py-4'>
                    <span className='px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full'>
                      Low
                    </span>
                  </td>
                </tr>
                <tr className='hover:bg-slate-50'>
                  <td className='px-6 py-4 font-medium text-slate-900'>
                    MARC21
                  </td>
                  <td className='px-6 py-4 text-slate-600'>
                    Library catalogues, bibliographic records
                  </td>
                  <td className='px-6 py-4 text-slate-600'>
                    Hundreds of fields
                  </td>
                  <td className='px-6 py-4'>
                    <span className='px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full'>
                      High
                    </span>
                  </td>
                </tr>
                <tr className='hover:bg-slate-50'>
                  <td className='px-6 py-4 font-medium text-slate-900'>MODS</td>
                  <td className='px-6 py-4 text-slate-600'>
                    Digital libraries, richer than DC
                  </td>
                  <td className='px-6 py-4 text-slate-600'>
                    20 top-level elements
                  </td>
                  <td className='px-6 py-4'>
                    <span className='px-2 py-1 bg-amber-100 text-amber-700 text-xs rounded-full'>
                      Medium
                    </span>
                  </td>
                </tr>
                <tr className='hover:bg-slate-50'>
                  <td className='px-6 py-4 font-medium text-slate-900'>
                    Schema.org
                  </td>
                  <td className='px-6 py-4 text-slate-600'>
                    Web SEO, search engine optimization
                  </td>
                  <td className='px-6 py-4 text-slate-600'>800+ types</td>
                  <td className='px-6 py-4'>
                    <span className='px-2 py-1 bg-amber-100 text-amber-700 text-xs rounded-full'>
                      Medium
                    </span>
                  </td>
                </tr>
                <tr className='hover:bg-slate-50'>
                  <td className='px-6 py-4 font-medium text-slate-900'>EAD</td>
                  <td className='px-6 py-4 text-slate-600'>
                    Archival finding aids
                  </td>
                  <td className='px-6 py-4 text-slate-600'>
                    Hierarchical structure
                  </td>
                  <td className='px-6 py-4'>
                    <span className='px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full'>
                      High
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </motion.div>
        </div>
      </AnimatedSection>
    </>
  );
}
