import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle } from 'lucide-react';

const phases = [
  {
    year: '2026',
    title: 'Getting started',
    active: true,
    items: [
      { name: 'Launching Website', done: true },
      { name: 'Subtitle AI', done: false },
      { name: 'Video Translate', done: false },
      { name: 'Voice AI', done: false },
    ]
  },
  {
    year: '2027',
    title: 'Scaling up',
    active: false,
    items: [
      { name: 'Video Generation', done: false },
      { name: 'Developer API', done: false },
      { name: 'Enterprise Tools', done: false },
    ]
  },
  {
    year: '2028',
    title: 'The big picture',
    active: false,
    items: [
      { name: 'AI Creator Platform', done: false },
      { name: 'Global Expansion', done: false },
    ]
  }
];

export function Roadmap() {
  return (
    <section id="roadmap" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">What we're building</h2>
        </motion.div>

        <div className="max-w-3xl mx-auto relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2"></div>

          <div className="space-y-12 md:space-y-24">
            {phases.map((phase, i) => (
              <motion.div
                key={phase.year}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-16 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Node on the line */}
                <div className="absolute left-4 md:left-1/2 top-0 md:top-8 w-4 h-4 rounded-full bg-background border-2 border-accent -translate-x-1/2 shadow-[0_0_12px_rgba(77,166,255,0.4)] z-10 mt-1 md:mt-0"></div>
                
                <div className="pl-12 md:pl-0 md:w-1/2 flex flex-col justify-start pt-0 md:pt-4 text-left">
                  <div className={`glass p-6 md:p-8 rounded-2xl ${phase.active ? 'border-accent/30' : ''}`}>
                    <div className="text-accent font-mono text-sm mb-2">{phase.year}</div>
                    <h4 className="text-2xl font-bold mb-6 text-foreground">{phase.title}</h4>
                    <ul className="space-y-3 text-muted-foreground">
                      {phase.items.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          {item.done ? (
                            <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                          ) : (
                            <Circle className="w-5 h-5 text-muted-foreground/50 shrink-0" />
                          )}
                          <span className={item.done ? 'text-foreground' : ''}>{item.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}