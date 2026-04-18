import React from 'react';
import { websiteData } from '../../data/websiteData';
import { Compass, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-bg-surface py-12 border-t border-border-subtle mt-auto">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 md:gap-12 mb-12">
          
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-3 group mb-4">
              <div className="w-8 h-8 bg-text-primary text-white rounded-lg flex items-center justify-center group-hover:bg-accent-primary transition-colors shadow-sm">
                <Compass size={18} />
              </div>
              <span className="font-sans font-bold text-xl tracking-tight text-text-primary">
                VITAE<span className="text-accent-primary">CAREERS</span>
              </span>
            </Link>
            <p className="body-text text-sm mb-6 max-w-xs block">
              We, Vitae Career Enterprises cater career counselling services mainly in Lucknow and Balrampur (UP).
            </p>
            <div className="flex gap-4">
              <a href={websiteData.meta.socials.facebook} target="_blank" rel="noreferrer" className="text-text-muted hover:text-accent-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href={websiteData.meta.socials.twitter} target="_blank" rel="noreferrer" className="text-text-muted hover:text-accent-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href={websiteData.meta.socials.instagram} target="_blank" rel="noreferrer" className="text-text-muted hover:text-accent-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href={websiteData.meta.socials.linkedin} target="_blank" rel="noreferrer" className="text-text-muted hover:text-accent-primary transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-text-primary mb-4 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-3 body-text text-sm">
              {websiteData.nav.map(item => (
                <li key={item.label}>
                  <Link to={item.path} className="hover:text-accent-primary transition-colors">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-text-primary mb-4 uppercase tracking-widest text-sm">Contact Info</h4>
            <div className="body-text text-sm space-y-3">
              <p><strong>Phone:</strong> {websiteData.meta.phone}</p>
              <p><strong>Email:</strong> {websiteData.meta.email}</p>
              <p><strong>Address:</strong> {websiteData.meta.address}</p>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-border-subtle flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-sm font-sans text-center md:text-left">
            © {new Date().getFullYear()} VitaeCareers. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm font-sans">
            <a href="#" className="text-text-secondary hover:text-accent-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-text-secondary hover:text-accent-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
