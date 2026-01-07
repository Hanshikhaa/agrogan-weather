import { motion, AnimatePresence } from 'framer-motion';
import { Cloud, Leaf, Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#weather', label: 'Weather' },
    { href: '#prediction', label: 'GAN Prediction' },
    { href: '#about', label: 'About' },
  ];

  return (
    <motion.header 
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
    >
      <div className="mx-4 mt-4">
        <div className="bg-background/70 backdrop-blur-xl rounded-2xl border border-border/50 shadow-soft">
          <div className="container mx-auto px-6">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <motion.div 
                className="flex items-center gap-3 cursor-pointer group"
                whileHover={{ scale: 1.02 }}
                onClick={() => navigate('/')}
              >
                <div className="relative">
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <Leaf className="w-9 h-9 text-primary" />
                  </motion.div>
                  <motion.div
                    className="absolute -top-1 -right-1"
                    animate={{ y: [-2, 2, -2] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Cloud className="w-4 h-4 text-accent" />
                  </motion.div>
                </div>
                <div>
                  <h1 className="font-display text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    AgroGan
                  </h1>
                  <p className="text-[10px] text-muted-foreground -mt-1 tracking-[0.2em] uppercase">
                    Synthetic Weather
                  </p>
                </div>
              </motion.div>

              {/* Desktop Navigation */}
              <nav className="hidden md:flex items-center gap-1">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className="relative px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-xl group"
                    whileHover={{ scale: 1.05 }}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {item.label}
                    <motion.span
                      className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary rounded-full origin-left"
                      initial={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  </motion.a>
                ))}
              </nav>

              {/* CTA Button */}
              <motion.div 
                className="hidden md:block"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <Button 
                  variant="golden" 
                  size="sm" 
                  onClick={() => navigate('/python-backend')}
                  className="group"
                >
                  <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                  Setup Backend
                </Button>
              </motion.div>

              {/* Mobile Menu Toggle */}
              <motion.button
                className="md:hidden p-2 rounded-xl hover:bg-muted transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                whileTap={{ scale: 0.95 }}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
              {isMenuOpen && (
                <motion.nav
                  className="md:hidden py-4 border-t border-border/50"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex flex-col gap-1">
                    {navItems.map((item, index) => (
                      <motion.a
                        key={item.href}
                        href={item.href}
                        className="text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted px-4 py-3 rounded-xl transition-colors"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                      </motion.a>
                    ))}
                    <Button 
                      variant="golden" 
                      size="sm" 
                      className="mt-2"
                      onClick={() => {
                        navigate('/python-backend');
                        setIsMenuOpen(false);
                      }}
                    >
                      <Sparkles className="w-4 h-4" />
                      Setup Backend
                    </Button>
                  </div>
                </motion.nav>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
