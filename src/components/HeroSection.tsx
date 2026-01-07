import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, Zap, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { useNavigate } from 'react-router-dom';
import AnimatedBackground from './AnimatedBackground';
import ParticleField from './ParticleField';

const HeroSection = () => {
  const navigate = useNavigate();

  const scrollToWeather = () => {
    const weatherSection = document.getElementById('weather');
    weatherSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Enhanced Animated Background */}
      <AnimatedBackground />
      
      {/* Particle effects */}
      <ParticleField />

      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background/60 z-[5]" />

      {/* Content */}
      <motion.div 
        className="relative z-20 container mx-auto px-4 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="max-w-5xl mx-auto">
          {/* Animated Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 bg-background/90 backdrop-blur-xl px-5 py-2.5 rounded-full shadow-elevated mb-8 border border-border/50"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="w-4 h-4 text-secondary" />
            </motion.div>
            <span className="text-sm font-semibold bg-gradient-to-r from-primary to-leaf bg-clip-text text-transparent">
              AI-Powered Weather Prediction for Farmers
            </span>
          </motion.div>

          {/* Main Heading with gradient text */}
          <motion.h1 
            variants={itemVariants}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 leading-tight"
          >
            Predict Tomorrow's
            <motion.span 
              className="block mt-2"
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{
                backgroundImage: 'linear-gradient(90deg, hsl(var(--primary)), hsl(var(--secondary)), hsl(var(--leaf)), hsl(var(--primary)))',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Weather Today
            </motion.span>
          </motion.h1>

          {/* Subheading */}
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Leveraging cutting-edge <span className="text-primary font-semibold">GAN technology</span> to generate 
            synthetic weather predictions, helping farmers make 
            <span className="text-secondary font-semibold"> informed decisions</span> for better crop yields.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="hero" size="xl" onClick={scrollToWeather} className="group relative overflow-hidden">
                <span className="relative z-10 flex items-center gap-2">
                  <Zap className="w-5 h-5 transition-transform group-hover:rotate-12" />
                  Explore Weather
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary via-leaf to-primary"
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{ opacity: 0.3 }}
                />
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="glass" size="xl" onClick={() => navigate('/gan-documentation')}>
                Learn About GAN
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats with animated counters */}
          <motion.div 
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 md:gap-12 max-w-xl mx-auto"
          >
            {[
              { value: '10+', label: 'Locations', icon: TrendingUp },
              { value: '95%', label: 'Accuracy', icon: Zap },
              { value: '24/7', label: 'Updates', icon: Sparkles },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="relative group"
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative bg-background/60 backdrop-blur-sm rounded-2xl p-4 border border-border/50">
                  <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                  <p className="font-display text-3xl md:text-4xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <a href="#weather" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group">
            <span className="text-xs font-medium tracking-wider uppercase">Scroll to explore</span>
            <motion.div
              className="w-10 h-10 rounded-full border-2 border-current flex items-center justify-center group-hover:border-primary group-hover:text-primary transition-colors"
              whileHover={{ scale: 1.1 }}
            >
              <ArrowDown className="w-5 h-5" />
            </motion.div>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
