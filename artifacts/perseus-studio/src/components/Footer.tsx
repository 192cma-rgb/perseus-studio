import React from 'react';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-4">
            <Logo />
            <p className="text-sm text-muted-foreground">Building AI products for the future.</p>
          </div>
          
          <div className="flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
          </div>
        </div>
        
        <div className="mt-12 text-center md:text-left text-sm text-muted-foreground/60 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 Perseus Studio. All rights reserved.</p>
          <p>Founded 2026</p>
        </div>
      </div>
    </footer>
  );
}