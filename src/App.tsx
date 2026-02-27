import React from 'react';
import { motion } from 'motion/react';
import InteractiveNeuralVortex from '@/src/components/ui/interactive-neural-vortex-background';
import { FeaturesSectionWithHoverEffects } from '@/src/components/ui/feature-section-with-hover-effects';
import { GradientBackground } from '@/src/components/ui/dark-gradient-background';
import { UniqueAccordion } from '@/src/components/ui/interactive-accordion';
import Casestudies from '@/src/components/ui/case-studies';
import { CTA } from '@/src/components/ui/call-to-action';
import { Footer } from '@/src/components/ui/footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black hover:scroll-smooth focus:scroll-smooth scroll-smooth">

      {/* ===== HEADER + HERO — Neural Vortex Background ===== */}
      <InteractiveNeuralVortex>
        {/* Navbar */}
        <nav className="flex justify-between items-center px-6 md:px-12 py-6 w-full max-w-[1600px] mx-auto relative z-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 text-2xl font-bold tracking-tight"
          >
            <div className="w-6 h-6 bg-white rounded-sm rotate-45 flex items-center justify-center">
              <div className="w-3 h-3 bg-black rounded-sm"></div>
            </div>
            <span>aigen.</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:flex items-center gap-10 text-base font-medium text-gray-300"
          >
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#overview" className="hover:text-white transition-colors">Overview</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <a href="#case-studies" className="hover:text-white transition-colors">Results</a>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="px-6 py-2.5 rounded-full border border-white/15 text-sm font-medium hover:bg-white hover:text-black transition-colors backdrop-blur-sm"
          >
            Get started
          </motion.button>
        </nav>

        {/* Hero Section */}
        <main className="flex flex-col items-center justify-center w-full px-6 py-24 md:py-32 min-h-[80vh]">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-2xl w-full rounded-3xl border-2 border-white/10 px-8 py-14 text-center backdrop-blur-md"
          >
            <h1 className="text-[48px] md:text-[64px] font-light leading-[1.05] tracking-[-0.02em] text-white mb-2">
              Step Into the Future of AI
            </h1>
            <p className="text-lg md:text-xl font-light leading-[1.2] tracking-[-0.02em] text-white/60 mb-9">
              Aigen delivers breathtaking design, seamless interaction, and endless possibilities for your digital presence and beyond.
            </p>
            <a
              href="#get-started"
              className="inline-block px-8 py-4 rounded-xl border-2 border-white/15 font-semibold text-white hover:bg-white hover:text-black transition-colors"
            >
              Get Started
            </a>
          </motion.div>
        </main>
      </InteractiveNeuralVortex>

      {/* ===== NEW SECTION — Hover Features (Light Background) ===== */}
      <motion.section
        id="features"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="bg-white pt-16 md:pt-20 lg:pt-24 pb-12 md:pb-16 lg:pb-20"
      >
        <div className="max-w-7xl mx-auto px-6 mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center tracking-tight text-black">
            Powerful Features
          </h2>
        </div>
        <FeaturesSectionWithHoverEffects />
      </motion.section>

      {/* ===== OVERVIEW SECTION ===== */}
      <div id="overview">
        <GradientBackground className="min-h-[85vh] flex items-center justify-center border-y border-white/10">
          <div className="max-w-[1200px] mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center justify-center py-24">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="text-2xl md:text-4xl lg:text-[40px] text-center text-white font-medium leading-[1.4] tracking-tight max-w-[900px] text-balance"
            >
              Aigen gives you a complete overview of your digital presence - from AI-driven web design and returning customers to product trends and engagement patterns. Every metric updates automatically, so you always stay ahead of what's happening.
            </motion.p>
          </div>
        </GradientBackground>
      </div>

      {/* ===== REST OF PAGE — Plain Black Background ===== */}

      {/* Interactive Accordion Section */}
      <motion.section
        id="how-it-works"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="w-full bg-black py-16 md:py-20 lg:py-24 flex items-center justify-center px-6"
      >
        <div className="w-full max-w-5xl">
          <div className="mb-16 md:mb-24 text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">How It Works</h2>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">Transforming ideas into exceptional digital experiences.</p>
          </div>
          <UniqueAccordion />
        </div>
      </motion.section>

      {/* Case Studies Section */}
      <Casestudies />

      {/* Call To Action Section */}
      <CTA />

      {/* Footer Section */}
      <Footer />

    </div>
  );
}
