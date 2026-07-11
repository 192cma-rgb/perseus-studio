import React from 'react';
import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">Our story</h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>Perseus Studio is an independent AI startup founded in 2026.</p>
              <p>Our mission is to build simple, fast and powerful AI tools for everyone.</p>
              <p>We are currently developing our first generation of products and are excited about what comes next.</p>
            </div>
            
            <div className="pt-8 border-t border-border flex flex-col gap-2 text-sm text-muted-foreground font-mono">
              <p>Based in the cloud</p>
              <p>Founded 2026</p>
              <p>Independently built</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:w-1/2 w-full h-[400px] relative rounded-3xl overflow-hidden glass flex items-center justify-center"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full text-accent opacity-30" preserveAspectRatio="xMidYMid slice">
              <path d="M20 50 Q 40 20 50 50 T 80 50" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <path d="M20 30 L 80 70 M 20 70 L 80 30" fill="none" stroke="currentColor" strokeWidth="0.1" strokeDasharray="1 2" />
              <circle cx="20" cy="50" r="2" fill="currentColor" />
              <circle cx="50" cy="50" r="3" fill="currentColor" />
              <circle cx="80" cy="50" r="2" fill="currentColor" />
              <circle cx="35" cy="35" r="1" fill="currentColor" />
              <circle cx="65" cy="65" r="1" fill="currentColor" />
            </svg>
            <div className="absolute inset-0 bg-gradient-to-tr from-background/80 to-transparent"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}