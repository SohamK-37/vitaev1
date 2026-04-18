import React from 'react';
import { motion } from 'motion/react';

export default function Gallery() {
  const images = [
    { src: "/teach.jpeg", alt: "Teaching Session", colSpan: 1 },
    { src: "/certificate (1).jpeg", alt: "Certificate", colSpan: 2 },
    { src: "/display.jpeg", alt: "Display/Presentation", colSpan: 1 }
  ];

  return (
    <div className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h1 className="display-headline mb-4">Gallery</h1>
        <p className="body-text max-w-2xl mx-auto">
          Glimpses into our sessions, credentials, and real-world impact.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 auto-rows-[300px]">
        {images.map((img, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
            className={`glass-panel overflow-hidden rounded-3xl p-2 cursor-pointer group ${img.colSpan === 2 ? 'md:col-span-2 md:aspect-auto aspect-square h-[400px]' : ''}`}
          >
            <div className="w-full h-full relative rounded-2xl overflow-hidden shadow-inner">
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover object-center group-hover:opacity-90 transition-opacity duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-accent-primary/0 group-hover:bg-accent-primary/10 transition-colors duration-300" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
