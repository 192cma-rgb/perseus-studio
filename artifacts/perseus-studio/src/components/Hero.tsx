import React from 'react';
import { motion } from 'framer-motion';
import { ConstellationBg } from './ConstellationBg';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } },
  };

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center justify-center pt-20 overflow-hidden">
      <ConstellationBg />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-4xl mx-auto text-center flex flex-col items-center"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center rounded-full border border-accent/20 bg-accent/5 px-3 py-1 text-sm font-medium text-accent backdrop-blur-sm">
              <span className="mr-2">🚀</span> Founded in 2026
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-foreground">
            The AI Platform <br className="hidden md:block" />
            for <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-[#8B5CF6]">Modern Creators</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Perseus Studio is building a new generation of AI tools for creators, developers and businesses. Our first products are currently in development and will launch soon.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#contact"
              className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-full bg-accent px-8 text-base font-medium text-white shadow-lg shadow-accent/20 transition-all hover:bg-accent/90"
            >
              Join Waitlist <ArrowRight className="ml-2 h-4 w-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#roadmap"
              className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-full border border-border bg-transparent px-8 text-base font-medium text-foreground transition-colors hover:bg-muted"
            >
              Explore Roadmap
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}