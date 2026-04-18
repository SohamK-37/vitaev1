import React from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { websiteData } from '../data/websiteData';

export default function Contact() {
  return (
    <div className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h1 className="display-headline mb-4">Contact Us</h1>
        <p className="body-text max-w-2xl mx-auto">
          Reach out to us for face-to-face or online career counselling under the guidance of certified experts.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="glass-panel p-8 rounded-2xl flex items-start gap-4">
            <div className="w-12 h-12 bg-accent-tertiary text-accent-primary rounded-xl flex items-center justify-center shrink-0">
              <Phone />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-widest uppercase text-text-muted mb-1">Phone</h3>
              <p className="text-lg font-bold text-text-primary">{websiteData.meta.phone}</p>
            </div>
          </div>
          
          <div className="glass-panel p-8 rounded-2xl flex items-start gap-4">
            <div className="w-12 h-12 bg-accent-tertiary text-accent-primary rounded-xl flex items-center justify-center shrink-0">
              <Mail />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-widest uppercase text-text-muted mb-1">Email</h3>
              <p className="text-lg font-bold text-text-primary break-all">{websiteData.meta.email}</p>
            </div>
          </div>

          <div className="glass-panel p-8 rounded-2xl flex items-start gap-4">
            <div className="w-12 h-12 bg-accent-tertiary text-accent-primary rounded-xl flex items-center justify-center shrink-0">
              <MapPin />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-widest uppercase text-text-muted mb-1">Address</h3>
              <p className="text-base text-text-secondary leading-relaxed">{websiteData.meta.address}</p>
            </div>
          </div>
          
          <div className="glass-panel p-8 rounded-2xl flex items-start gap-4 bg-text-primary text-white border-none">
            <div className="w-12 h-12 bg-white/10 text-white rounded-xl flex items-center justify-center shrink-0">
              <Clock />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold tracking-widest uppercase text-white/50 mb-3">Timings</h3>
              <ul className="space-y-2">
                {websiteData.meta.timings.map((time, idx) => (
                  <li key={idx} className="flex justify-between items-center text-sm border-b border-white/10 pb-2 last:border-0 last:pb-0">
                    <span className="font-bold">{time.day}</span>
                    <span className={time.hours === 'Closed' ? 'text-accent-tertiary' : 'text-white'}>{time.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-3xl overflow-hidden shadow-sm h-[400px] md:h-auto border border-border-subtle relative z-10 p-2 bg-bg-surface"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28495.09733645541!2d80.95801151083982!3d26.77986640000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be4b1b758765f%3A0x4610da452614ced1!2sThe%20Grace!5e0!3m2!1sen!2sin!4v1749467007756!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            style={{ border: 0, borderRadius: '16px' }}
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </div>
  );
}
