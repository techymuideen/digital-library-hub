'use client';

import { motion, Variants } from 'framer-motion';
import { ReactNode } from 'react';

/**
 * Animation Variants
 * Reusable animation configurations following LIS principles of
 * standardization and consistency
 */

// Fade in from bottom animation
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const },
  },
};

// Fade in animation
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5 },
  },
};

// Stagger children animation
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

// Scale on hover
export const scaleOnHover = {
  rest: { scale: 1 },
  hover: {
    scale: 1.02,
    transition: { duration: 0.2 },
  },
};

/**
 * Section Wrapper Component
 * Provides consistent section animation behavior
 */
interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
}

export function AnimatedSection({
  children,
  className = '',
  id,
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      initial='hidden'
      whileInView='visible'
      viewport={{ once: true, margin: '-100px' }}
      variants={staggerContainer}
      className={className}>
      {children}
    </motion.section>
  );
}

/**
 * Animated Card Component
 * Reusable card with hover animation
 */
interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
}

export function AnimatedCard({ children, className = '' }: AnimatedCardProps) {
  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ y: -4, boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}
      transition={{ duration: 0.2 }}
      className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Animated Text Component
 * For animating text elements
 */
interface AnimatedTextProps {
  children: ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
}

export function AnimatedText({
  children,
  className = '',
  as = 'p',
}: AnimatedTextProps) {
  const Component = motion[as];
  return (
    <Component variants={fadeInUp} className={className}>
      {children}
    </Component>
  );
}

/**
 * Page Transition Wrapper
 * Wraps page content with entrance animation
 */
interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.main
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}>
      {children}
    </motion.main>
  );
}
