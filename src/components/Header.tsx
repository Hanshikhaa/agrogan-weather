import { Cloud, Leaf, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <Leaf className="w-8 h-8 text-primary animate-sway" />
              <Cloud className="w-4 h-4 text-accent absolute -top-1 -right-1" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-foreground">
                AgroGan
              </h1>
              <p className="text-[10px] text-muted-foreground -mt-1 tracking-wider">
                SYNTHETIC WEATHER
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#home" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              Home
            </a>
            <a href="#weather" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Weather
            </a>
            <a href="#prediction" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              GAN Prediction
            </a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              About
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button variant="golden" size="sm" onClick={() => navigate('/python-backend')}>
              Setup Backend
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border/50 animate-fade-in">
            <div className="flex flex-col gap-3">
              <a href="#home" className="text-sm font-medium text-foreground py-2">Home</a>
              <a href="#weather" className="text-sm font-medium text-muted-foreground py-2">Weather</a>
              <a href="#prediction" className="text-sm font-medium text-muted-foreground py-2">GAN Prediction</a>
              <a href="#about" className="text-sm font-medium text-muted-foreground py-2">About</a>
              <Button variant="golden" size="sm" className="mt-2" onClick={() => navigate('/python-backend')}>
                Setup Backend
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
