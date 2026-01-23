import { useState, useEffect } from 'react';
import { Logo } from '../common/Logo';
import { Button } from '../common/Button';
import { Link, useNavigate } from 'react-router-dom';

export const Navbar = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'How it Works', href: '#how-it-works' },
    { name: 'AI Doctor', href: '#ai-demo' },
    { name: 'Privacy', href: '#trust' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm' 
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-3 cursor-pointer group no-underline">
            <div className="relative w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm group-hover:shadow-md transition-shadow">
              <Logo className="h-8 w-8" />
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-1 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-primary transition-colors rounded-full hover:bg-gray-100"
              >
                {link.name}
              </a>
            ))}
            
            <div className="h-6 w-px bg-gray-200 mx-4"></div>
            
            <Button variant="primary" onClick={() => navigate('/auth/role-selection')} className="rounded-full shadow-lg hover:shadow-primary/30 transform hover:-translate-y-0.5">
              Get Early Access
            </Button>
          </div>

          {/* Mobile Join Button (Replaces Hamburger) */}
          <div className="md:hidden flex items-center gap-4">
            <Link
              to="/auth/role-selection"
              className="text-sm font-bold text-white bg-primary px-4 py-2 rounded-full shadow-lg hover:bg-primary-dark transition-colors"
            >
              Join Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
