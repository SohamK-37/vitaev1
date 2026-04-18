import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Blog() {
  const blogs = [
    {
      title: "Who Is the Most Deserving Candidate for Psychometric-Based Career Counselling?",
      subtitle: "A Brilliant Student from an Affluent Class or a Weak Student from a Poor Family?",
      date: "March 2026",
      readTime: "7 min read",
      author: "Vitae Careers Team",
      image: "/final.png",
      excerpt: "Career counselling has evolved far beyond marksheets, ranks, and social perceptions. With the advent of psychometric-based career counselling, students today can discover their aptitude, personality traits, interests, and work styles..."
    },
    {
      title: "Why Career Counselling is Important in Today's Era",
      subtitle: "Navigating the Maze of Opportunities",
      date: "June 06, 2025",
      readTime: "8 min read",
      author: "Vitae Careers Team",
      image: "/Gemini_Generated_Image_1l2slj1l2slj1l2s.png",
      excerpt: "In a rapidly evolving world, choosing a career path has become more complex than ever before. Gone are the days when a few traditional options dominated the landscape..."
    },
    {
      title: "The Importance of Psychometric Assessment in Career Counselling",
      subtitle: "Understanding Self for Informed Decisions",
      date: "June 07, 2025",
      readTime: "10 min read",
      author: "Vitae Careers Team",
      image: "/Gemini_Generated_Image_lff38clff38clff3.png",
      excerpt: "In the intricate journey of career exploration, self-awareness is paramount. While introspection and discussions can provide valuable insights, they often scratch only the surface..."
    },
    {
      title: "New-Age Global Careers for STEM Students",
      subtitle: "Beyond the basics",
      date: "July 2025",
      readTime: "5 min read",
      author: "Director, Vitae Career Enterprises",
      image: "https://picsum.photos/seed/stem/800/400",
      excerpt: "In today's interconnected world, the landscape of careers for STEM students is rapidly evolving. No longer limited to traditional engineering, students have access to a spectrum of new-age careers..."
    }
  ];

  return (
    <div className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h1 className="display-headline mb-4">Blog & Insights</h1>
        <p className="body-text text-lg max-w-2xl mx-auto">
          Read our latest articles on psychometric assessments, career planning, and educational counseling.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {blogs.map((blog, idx) => (
          <motion.article 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel flex flex-col rounded-3xl overflow-hidden group cursor-pointer"
          >
            <div className="h-[250px] overflow-hidden bg-bg-elevated relative">
              <img 
                src={blog.image} 
                alt={blog.title} 
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" 
                loading="lazy"
                onError={(e) => { e.currentTarget.src = "https://picsum.photos/seed/blog/800/400"; }}
              />
            </div>
            <div className="p-8 flex flex-col flex-1">
              <div className="flex items-center gap-4 text-xs font-bold text-text-muted tracking-widest uppercase mb-4">
                <span>{blog.date}</span>
                <span className="w-1 h-1 rounded-full bg-border-strong" />
                <span>{blog.readTime}</span>
              </div>
              <h2 className="text-2xl font-bold text-text-primary mb-2 line-clamp-2">{blog.title}</h2>
              <p className="text-sm font-semibold text-accent-primary mb-4">{blog.subtitle}</p>
              <p className="body-text mb-8 flex-1 line-clamp-3">{blog.excerpt}</p>
              
              <div className="flex items-center justify-between mt-auto">
                <span className="text-sm font-bold text-text-primary">{blog.author}</span>
                <span className="text-accent-primary group-hover:translate-x-2 transition-transform">
                  <ArrowRight size={20} />
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
