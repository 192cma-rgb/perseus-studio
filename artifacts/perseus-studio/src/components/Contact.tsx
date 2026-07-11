import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { toast } from 'sonner';

export function Contact() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate network request
    setTimeout(() => {
      setLoading(false);
      toast.success("Thanks! We'll be in touch soon.");
      (e.target as HTMLFormElement).reset();
    }, 800);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-12">Get in touch</h2>
          
          <div className="grid md:grid-cols-2 gap-16">
            <div className="glass rounded-3xl p-8 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Name</label>
                  <input 
                    id="name" 
                    required 
                    type="text" 
                    className="w-full h-12 rounded-xl border border-border bg-background/50 px-4 text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email</label>
                  <input 
                    id="email" 
                    required 
                    type="email" 
                    className="w-full h-12 rounded-xl border border-border bg-background/50 px-4 text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-all"
                    placeholder="hello@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">Message</label>
                  <textarea 
                    id="message" 
                    required 
                    rows={4}
                    className="w-full rounded-xl border border-border bg-background/50 p-4 text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent transition-all resize-none"
                    placeholder="How can we help?"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex h-12 items-center justify-center rounded-xl bg-foreground text-background px-8 text-base font-medium shadow-lg transition-all hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 cursor-pointer"
                >
                  {loading ? "Sending..." : (
                    <>Send Message <Send className="ml-2 w-4 h-4" /></>
                  )}
                </button>
              </form>
            </div>

            <div className="flex flex-col justify-center space-y-12">
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Email</h4>
                <a href="mailto:hello@perseusstudio.com" className="text-2xl font-medium text-foreground hover:text-accent transition-colors">
                  hello@perseusstudio.com
                </a>
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">X (Twitter)</h4>
                <span className="text-2xl font-medium text-muted-foreground">Coming Soon</span>
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Discord</h4>
                <span className="text-2xl font-medium text-muted-foreground">Coming Soon</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}