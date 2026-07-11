import React from 'react';
import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Products } from '@/components/Products';
import { Roadmap } from '@/components/Roadmap';
import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <Hero />
      <Products />
      <Roadmap />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}