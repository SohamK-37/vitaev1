import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-start text-left z-10"
          >
            <div className="bg-accent-tertiary text-accent-primary px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              Face to face & online
            </div>
            
            <h1 className="display-headline mb-6 leading-tight">
              Comprehensive Career Counselling by Experts
            </h1>
            
            <p className="body-text text-lg mb-8 max-w-lg">
              Explore and find out your most suitable Career Path out of <strong>20 Career Clusters</strong>, <strong>160+ Career Paths</strong>, and <strong>3000+ Occupations</strong> under the guidance of <i>Certified Career Analysts</i>.
            </p>
            
            <div className="p-6 bg-white border border-border-subtle rounded-xl shadow-sm mb-10 w-full border-l-4 border-l-accent-primary hover:border-accent-primary transition-colors">
              <p className="font-sans text-xl text-accent-secondary font-bold leading-snug">
                "Timely acquired Career guidance gives Success." <br/>
                <span className="text-text-secondary text-base font-medium mt-2 block">— Do You?</span>
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Link to="/assessment" className="inline-flex justify-center items-center gap-2 bg-text-primary text-white px-8 py-4 rounded-lg font-bold hover:bg-accent-primary transition-colors">
                Explore Assessment <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="inline-flex justify-center items-center gap-2 bg-white text-text-primary border border-border-subtle px-8 py-4 rounded-lg font-bold hover:border-accent-primary transition-colors shadow-sm">
                Meet The Counselor
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative w-full h-[350px] md:h-[550px] z-0"
          >
            <div className="absolute -inset-4 md:-inset-8 bg-gradient-to-r from-accent-tertiary/50 to-transparent rounded-full blur-[80px]" />
            <div className="w-full h-full rounded-3xl overflow-hidden glass-panel p-3 drop-shadow-2xl relative z-10 border border-border-subtle bg-white">
              <div className="w-full h-full bg-border-subtle rounded-2xl overflow-hidden">
                <img 
                  src="/aiimage.jpeg" 
                  alt="Career Counselling Session" 
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.src = "https://picsum.photos/seed/career/800/1000";
                  }}
                />
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
