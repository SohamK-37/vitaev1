import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Brain, Briefcase, GraduationCap, Map, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CareerAssessment() {
  const cards = [
    {
      title: "Career Analysis for 2nd to 7th class",
      desc: "It will help you to find out Multiple Intelligence of the Student",
      icon: <Users className="w-10 h-10 text-accent-primary mb-4" />
    },
    {
      title: "Career Analysis for 8th, 9th & 10th Class",
      desc: "It will help you to find out most suitable career path and subjects",
      icon: <Map className="w-10 h-10 text-accent-primary mb-4" />
    },
    {
      title: "Career Analysis for 11th & 12th Class",
      desc: "It will help you to find out most suitable career path and career road map with detailed execution plan",
      icon: <GraduationCap className="w-10 h-10 text-accent-primary mb-4" />
    },
    {
      title: "Career Analysis for Graduates",
      desc: "It will help you to find out Most Suitable Career path and Career Road map with detailed execution plan",
      icon: <Brain className="w-10 h-10 text-accent-primary mb-4" />
    },
    {
      title: "Career Analysis for Professionals",
      desc: "Early and Mid career counselling for professionals with detailed execution plan",
      icon: <Briefcase className="w-10 h-10 text-accent-primary mb-4" />
    }
  ];

  return (
    <div className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h1 className="display-headline mb-4">Psychometric Career Assessment</h1>
        <p className="body-text max-w-2xl mx-auto">
          Explore Your True Potential with structured analysis designed for every stage of your life.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {cards.map((card, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel p-8 rounded-2xl flex flex-col"
          >
            {card.icon}
            <h2 className="subsection-title mb-4 bg-accent-tertiary/40 inline-inline rounded-md px-2 py-1">{card.title}</h2>
            <p className="body-text flex-1">{card.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Pricing Section */}
      <div className="bg-white rounded-3xl border border-border-subtle shadow-sm p-8 md:p-12">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="section-title text-3xl">Career Counselling Charges</h2>
            <div className="mb-6">
              <span className="text-sm font-bold tracking-widest uppercase text-text-muted">Individual Candidate Fee</span>
              <div className="text-4xl font-extrabold text-accent-primary mt-2">Rs. 2000</div>
            </div>
            <p className="body-text mb-4">For each candidate in the group mentioned above, this fee includes:</p>
            <ul className="space-y-3 mb-6 body-text">
              <li className="flex items-center gap-3"><div className="w-2 h-2 bg-accent-primary rounded-full" /> A pre-counselling session</li>
              <li className="flex items-center gap-3"><div className="w-2 h-2 bg-accent-primary rounded-full" /> A psychometric career assessment</li>
              <li className="flex items-center gap-3"><div className="w-2 h-2 bg-accent-primary rounded-full" /> A comprehensive career assessment report (20+ pages)</li>
              <li className="flex items-center gap-3"><div className="w-2 h-2 bg-accent-primary rounded-full" /> A detailed session to discuss the report</li>
            </ul>
            <p className="text-sm text-text-secondary bg-bg-base p-4 rounded-lg">
              An <strong>additional Rs. 500</strong> will be charged for each extra meeting beyond the initial sessions.
            </p>
          </div>
          <div className="flex flex-col justify-center bg-bg-elevated p-8 border border-border-default rounded-2xl text-center">
             <h3 className="subsection-title mb-4">Discounts For Group Career Counselling</h3>
             <p className="body-text mb-8">
               Special discounts are available for group counselling sessions conducted in schools and colleges.
             </p>
             <p className="text-xs text-text-muted italic mb-8">*Terms and conditions apply.</p>
             <a 
               href="https://vitaecareer.edumilestones.com" 
               target="_blank" 
               rel="noopener noreferrer"
               className="bg-accent-secondary text-white font-bold py-4 px-6 rounded-lg shadow-sm transition hover:bg-accent-primary flex items-center justify-center gap-3"
               onClick={() => confirm("You are being redirected to an external website. Are you sure you want to continue?")}
             >
               Explore Your True Potential <ArrowRight size={18} />
             </a>
             <a 
               href="/Ayush_Sharma_report.pdf" 
               target="_blank" 
               className="mt-4 text-accent-neutral hover:underline font-bold text-sm"
             >
               View Our Sample Report (PDF)
             </a>
          </div>
        </div>
      </div>
    </div>
  );
}
