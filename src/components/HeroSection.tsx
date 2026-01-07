import { ArrowDown, Cloud, Sun, Droplets } from 'lucide-react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate();

  const scrollToWeather = () => {
    const weatherSection = document.getElementById('weather');
    weatherSection?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-sky">
        {/* Animated clouds */}
        <div className="absolute top-20 left-10 animate-float opacity-60">
          <Cloud className="w-24 h-24 text-background/80" fill="currentColor" />
        </div>
        <div className="absolute top-32 right-20 animate-float animation-delay-200 opacity-50">
          <Cloud className="w-16 h-16 text-background/70" fill="currentColor" />
        </div>
        <div className="absolute top-40 left-1/3 animate-float animation-delay-400 opacity-40">
          <Cloud className="w-20 h-20 text-background/60" fill="currentColor" />
        </div>
        
        {/* Sun */}
        <div className="absolute top-24 right-1/4 animate-pulse-soft">
          <div className="relative">
            <div className="absolute inset-0 bg-secondary/30 rounded-full blur-3xl w-32 h-32 -translate-x-1/2 -translate-y-1/2" />
            <Sun className="w-20 h-20 text-secondary" />
          </div>
        </div>

        {/* Ground/Field gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-leaf/30 via-leaf/10 to-transparent" />
        
        {/* Wheat field illustration */}
        <div className="absolute bottom-0 left-0 right-0 h-48">
          <div className="relative w-full h-full overflow-hidden">
            {/* Multiple layers of wheat stalks */}
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="absolute bottom-0 animate-sway"
                style={{
                  left: `${(i / 30) * 100}%`,
                  animationDelay: `${i * 100}ms`,
                  height: `${60 + Math.random() * 40}%`,
                }}
              >
                <div className="w-1 h-full bg-gradient-to-t from-earth via-wheat to-wheat/80 rounded-full" />
                <div className="absolute top-0 -translate-y-2 -translate-x-1">
                  <div className="w-3 h-6 bg-wheat rounded-full rotate-12" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-background/80 backdrop-blur-md px-4 py-2 rounded-full shadow-soft mb-8 animate-slide-up">
            <Droplets className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium text-foreground">AI-Powered Weather Prediction for Farmers</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-6 animate-slide-up animation-delay-100">
            Predict Tomorrow's
            <span className="block text-gradient">Weather Today</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up animation-delay-200">
            Leveraging GAN technology to generate synthetic weather predictions, 
            helping farmers make informed decisions for better crop yields.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up animation-delay-300">
            <Button variant="hero" size="xl" onClick={scrollToWeather}>
              <Sun className="w-5 h-5" />
              Explore Weather
            </Button>
            <Button variant="glass" size="xl" onClick={() => navigate('/gan-documentation')}>
              Learn About GAN
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-16 max-w-lg mx-auto animate-slide-up animation-delay-400">
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-foreground">10+</p>
              <p className="text-sm text-muted-foreground">Locations</p>
            </div>
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-foreground">95%</p>
              <p className="text-sm text-muted-foreground">Accuracy</p>
            </div>
            <div className="text-center">
              <p className="font-display text-3xl font-bold text-foreground">24/7</p>
              <p className="text-sm text-muted-foreground">Updates</p>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <a href="#weather" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <span className="text-xs font-medium">Scroll to explore</span>
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
