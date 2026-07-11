import React from 'react';
import { motion } from 'framer-motion';
import { Type, Languages, Mic, Video, Image as ImageIcon, Terminal } from 'lucide-react';

const products = [
  {
    name: 'Perseus Subtitle',
    description: 'Automatic, highly-accurate subtitle generation in 50+ languages with perfect timing.',
    icon: Type,
    status: 'Coming Soon',
    statusColor: 'bg-accent/10 text-accent border-accent/20',
  },
  {
    name: 'Perseus Translate',
    description: 'AI video translation that preserves emotional inflection and original voice tone.',
    icon: Languages,
    status: 'Coming Soon',
    statusColor: 'bg-accent/10 text-accent border-accent/20',
  },
  {
    name: 'Perseus Voice',
    description: 'Ultra-realistic AI voices with deep emotional range and instant cloning.',
    icon: Mic,
    status: 'Coming Soon',
    statusColor: 'bg-accent/10 text-accent border-accent/20',
  },
  {
    name: 'Perseus Video',
    description: 'Text-to-video generation built for cinematic quality and narrative control.',
    icon: Video,
    status: 'Coming Soon',
    statusColor: 'bg-accent/10 text-accent border-accent/20',
  },
  {
    name: 'Perseus Images',
    description: 'Next-generation image creation focused on composition and lighting.',
    icon: ImageIcon,
    status: 'Research',
    statusColor: 'bg-purple-500/10 text-purple-500 border-purple-500/20',
  },
  {
    name: 'Perseus API',
    description: 'The complete Perseus platform, accessible via a single unified developer API.',
    icon: Terminal,
    status: 'Planned',
    statusColor: 'bg-muted text-muted-foreground border-border',
  },
];

export function Products() {
  return (
    <section id="products" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-semibold uppercase tracking-wider text-accent mb-3">Products</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">Built for the next era of creation</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {products.map((product, i) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass rounded-2xl p-6 md:p-8 flex flex-col items-start transition-all"
            >
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-muted/50 border border-border/50 text-foreground">
                <product.icon className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-bold mb-2 text-foreground">{product.name}</h4>
              <p className="text-muted-foreground mb-6 flex-grow">{product.description}</p>
              <div className={`mt-auto inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors ${product.statusColor}`}>
                {product.status}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}