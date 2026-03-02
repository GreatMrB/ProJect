'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Github, Disc, Share2 , Twitter, Menu, X } from 'lucide-react'; 

const navLinks = [
  { name: 'Smart Contracts', href: '#' },
  { name: 'Services', href: '#' },
  { name: 'Solutions', href: '#' },
  { name: 'Roadmap', href: '#' },
  { name: 'Whitepaper', href: '#' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/20 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
       
        <div className="text-xl font-bold tracking-tighter text-white uppercase">
          Site Name
        </div>

        
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-[11px] uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors font-light"
            >
              {link.name}
            </Link>
          ))}
        </nav>

       
        <div className="hidden md:flex items-center gap-5 text-white/60">
          <a href="#" className="hover:text-white transition-transform hover:scale-110">
            <Github size={18} strokeWidth={1.5} />
          </a>
          <a href="#" className="hover:text-white transition-transform hover:scale-110">
            <Disc size={18} strokeWidth={1.5} />
          </a>
          <a href="#" className="hover:text-white transition-transform hover:scale-110">
            <Share2 size={18} strokeWidth={1.5} />
          </a>
          <a href="#" className="hover:text-white transition-transform hover:scale-110">
            <Twitter size={18} strokeWidth={1.5} />
          </a>
        </div>

        
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

    
      {isOpen && (
        <div className="md:hidden bg-[#050505] border-b border-white/10 px-6 py-8 flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-sm uppercase tracking-widest text-gray-300"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex gap-6 pt-6 border-t border-white/5">
            <Github size={20} />
            <Disc size={20} />
            <Share2 size={20} />
            <Twitter size={20} />
          </div>
        </div>
      )}
    </header>
  );
}