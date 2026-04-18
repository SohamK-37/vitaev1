import React from 'react';
import { motion } from 'motion/react';
import { websiteData } from '../data/websiteData';

export default function About() {
  return (
    <div className="py-24 max-w-7xl mx-auto px-6 space-y-24">
      {/* About Us Section */}
      <section className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="aspect-square bg-bg-surface p-2 rounded-3xl border border-border-subtle shadow-md"
        >
          <img 
            src="/About.jpeg" 
            alt="About Vitae Careers" 
            className="w-full h-full object-cover rounded-2xl" 
            onError={(e) => { e.currentTarget.src = "https://picsum.photos/seed/about/800/800"; }}
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="section-title text-accent-secondary">About Us</h1>
          <p className="body-text mb-6">
            Vitae Career Enterprises caters career counselling services mainly in Lucknow and Balrampur (UP). The word "Vitae" is a Latin word which means "about life". For a successful life, selection of a career plays a vital role. 
          </p>
          <p className="body-text mb-6">
            Although the present era is an era of information, a lot of people are struggling for their livelihood due to the wrong choice of their career. Some persons choose their career at initial stage of life but they do not change it according to pace of change in new technologies. Changing career according to new technologies is essential to avoid stagnation and frustration. Here we play our role, as a career counselor.
          </p>
          <div className="bg-bg-elevated p-8 rounded-2xl border border-border-subtle mt-10">
            <h3 className="subsection-title mb-4 text-accent-primary uppercase tracking-wider text-sm">Our Vision</h3>
            <p className="body-text font-medium leading-relaxed">
              To help school and college-going students and professionals in deciding their career by providing counselling in choosing their field of education and career according to their personality, interest, values etc.
            </p>
          </div>
        </motion.div>
      </section>

      <hr className="border-border-subtle" />

      {/* About The Counselor */}
      <section className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="order-2 md:order-1"
        >
          <h2 className="section-title text-accent-secondary">About The Counselor</h2>
          <p className="body-text mb-6 font-medium text-text-primary">
            I am Cca Arendra Nath Sharma, Founder & Director of Vitae Career Enterprises. I am a former Government officer who superannuated from the post of Deputy Director General (Engineering) in the Indian Broadcasting (Engineering) Service, 1987 batch, under the Ministry of Information and Broadcasting, Government of India.
          </p>
          <p className="body-text mb-6">
            I hail from Shravasti district in Uttar Pradesh, one of the backward regions of the country. Although I am satisfied with my professional journey, I can never forget the challenges I faced during my early years—especially the struggle to decide on a career path while growing up in a rural area with limited access to quality education and employment opportunities.
          </p>
          <p className="body-text">
            Unfortunately, even after four decades, the situation has not improved significantly. Students, youth, and their parents still struggle due to the absence of a proper platform. With this in mind, I aim to establish a well-equipped and accessible forum for such underserved communities to receive proper guidance at a reasonable cost.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="order-1 md:order-2 bg-bg-surface p-2 rounded-3xl border border-border-subtle shadow-md"
        >
          <div className="aspect-[3/4] w-full bg-border-subtle rounded-2xl overflow-hidden relative">
             <img 
              src="/photo (3).jpeg" 
              alt="Cca Arendra Nath Sharma" 
              className="w-full h-full object-cover object-top" 
              onError={(e) => { e.currentTarget.src = "https://picsum.photos/seed/portrait/600/800"; }}
            />
          </div>
        </motion.div>
      </section>
    </div>
  );
}
