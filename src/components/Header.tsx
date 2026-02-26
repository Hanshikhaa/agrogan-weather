import { motion, AnimatePresence } from 'framer-motion';
import { Cloud, Leaf, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/weather', label: 'Weather' },
    { href: '/gan-prediction', label: 'GAN Prediction' },
    { href: '/crop-calendar', label: 'Crop Calendar' },
    { href: '/pest-alerts', label: 'Pest Alerts' },
    { href: '/crop-doctor', label: 'Crop Doctor' },
    { href: '/market-prices', label: 'Market Prices' },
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
              <nav className="hidden lg:flex items-center gap-1">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.href}
                    onClick={() => navigate(item.href)}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors rounded-xl ${
                      location.pathname === item.href
                        ? 'text-primary'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    {item.label}
                    {location.pathname === item.href && (
                      <motion.span
                        className="absolute bottom-1 left-3 right-3 h-0.5 bg-primary rounded-full"
                        layoutId="activeNav"
                      />
                    )}
                  </motion.button>
                ))}
              </nav>

              {/* Mobile Menu Toggle */}
              <motion.button
                className="lg:hidden p-2 rounded-xl hover:bg-muted transition-colors"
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
                  className="lg:hidden py-4 border-t border-border/50"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex flex-col gap-1">
                    {navItems.map((item, index) => (
                      <motion.button
                        key={item.href}
                        onClick={() => { navigate(item.href); setIsMenuOpen(false); }}
                        className={`text-left text-sm font-medium px-4 py-3 rounded-xl transition-colors ${
                          location.pathname === item.href
                            ? 'text-primary bg-primary/10'
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                        }`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        {item.label}
                      </motion.button>
                    ))}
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
