import React, { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { websiteData } from '../../data/websiteData';
import { Compass, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../lib/utils';

export function Navbar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });
  
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent-primary origin-left z-50"
        style={{ scaleX }}
      />
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-40 bg-bg-surface/90 backdrop-blur-md border-b border-border-subtle"
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-text-primary text-white rounded-xl flex items-center justify-center group-hover:bg-accent-primary transition-colors shadow-sm">
              <Compass size={22} />
            </div>
            <span className="font-sans font-bold text-2xl tracking-tighter text-text-primary">
              VITAE<span className="text-accent-primary">CAREERS</span>
            </span>
          </Link>
          
          <div className="hidden lg:flex items-center gap-8">
            {websiteData.nav.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link 
                  to={item.path}
                  key={item.label}
                  className={cn(
                    "text-[15px] font-semibold transition-colors",
                    isActive ? "text-accent-primary" : "text-text-secondary hover:text-text-primary"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
          
          <button 
            className="lg:hidden p-2 text-text-primary hover:bg-bg-elevated rounded-lg transition-colors"
            aria-label="Toggle Menu"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="lg:hidden bg-bg-surface border-b border-border-subtle overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {websiteData.nav.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link 
                    to={item.path}
                    key={item.label}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-[15px] font-bold py-2 border-b border-border-subtle/50",
                      isActive ? "text-accent-primary" : "text-text-primary"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </motion.nav>
    </>
  );
}
