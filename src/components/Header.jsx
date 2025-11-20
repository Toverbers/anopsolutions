import { Sparkles, Menu, X, ChevronRight, Rocket } from 'lucide-react';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';
import { useEffect } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuItems = [
    { href: "/", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#portfolio", label: "Our work" },
    { href: "#contact", label: "Contact" }
  ];

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const menuItemVariants = {
    closed: {
      opacity: 0,
      x: -20,
      transition: {
        duration: 0.2
      }
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <>
      <header 
      //className="sticky top-0 z-40 bg-blue-600 backdrop-blur-md border-b border-gray-200 h-20 px-5 md:px-10 flex items-center justify-between"
       className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/65 backdrop-blur-md shadow-lg border-b border-blue-100' 
            : 'bg-blue-600 backdrop-blur-md'
        }`}
      >
        <div className="w-full px-4 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 font-semibold text-xl">
            <Rocket className={`w-6 h-6 ${isScrolled ? 'text-blue-600' : 'text-white'}`} />
            <span className={`${isScrolled ? 'text-blue-600' : 'text-white'}`}>ANOP SOLUTIONS</span>
          </a>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-base font-semibold">
            {menuItems.map((item) => (
              <a 
                key={item.href}
                href={item.href} 
                //className="hover:underline hover:text-yellow-500 transition-colors duration-200"
                 className={` transition-all duration-300 ${
                    isScrolled 
                        ? 'text-blue-600' 
                        : 'text-white'
                    }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <a href="#contact">
              <button className="bg-yellow-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Start Your Project
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            className="md:hidden p-2 rounded-xl bg-yellow-500 hover:bg-yellow-700 transition-colors duration-200"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-6 w-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-6 w-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className={`md:hidden fixed top-[80px] left-0 right-0 z-30  ${isMenuOpen ? 'bg-white/65 backdrop-blur-md' : 'bg-white/95 backdrop-blur-md' } border-b border-gray-200`}
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
          >
            <motion.nav className="flex flex-col p-4 space-y-4">
              {menuItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  className="text-black text-lg font-semibold py-3 px-4 hover:bg-gray-50 rounded-lg transition-colors duration-200 hover:text-yellow-500"
                  variants={menuItemVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </motion.a>
              ))}
              
              {/* Mobile Buttons */}
              <motion.div 
                className="flex flex-col gap-3 pt-2"
                variants={menuItemVariants}
                initial="closed"
                animate="open"
                exit="closed"
                transition={{ delay: menuItems.length * 0.1 }}
              >
                <Button asChild size="lg" variant="outline" className="w-full justify-center">
                  <a href="#contact" onClick={() => setIsMenuOpen(false)}>Book intro</a>
                </Button>
                <Button asChild size="lg" className="w-full justify-center">
                  <a href="#contact" onClick={() => setIsMenuOpen(false)}>Work with us</a>
                </Button>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;