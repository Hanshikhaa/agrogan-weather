import { motion } from 'framer-motion';
import { Cloud, Leaf, Github, Mail, ExternalLink, Heart, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <footer id="about" className="relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-foreground via-foreground to-foreground/95" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <motion.div
        className="absolute top-20 right-[10%] text-primary/10"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <Sparkles className="w-32 h-32" />
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-[5%] text-secondary/10"
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <Leaf className="w-24 h-24" />
      </motion.div>

      <motion.div 
        className="container mx-auto px-4 py-20 relative z-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <motion.div variants={itemVariants} className="md:col-span-2">
            <motion.div 
              className="flex items-center gap-3 mb-6"
              whileHover={{ x: 5 }}
            >
              <div className="relative">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Leaf className="w-10 h-10 text-primary" />
                </motion.div>
                <motion.div
                  className="absolute -top-1 -right-1"
                  animate={{ y: [-2, 2, -2] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Cloud className="w-5 h-5 text-accent" />
                </motion.div>
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-background">AgroGan</h3>
                <p className="text-xs text-muted-foreground/60 tracking-[0.2em] uppercase">Synthetic Weather</p>
              </div>
            </motion.div>
            <p className="text-muted-foreground/70 mb-8 max-w-sm leading-relaxed">
              Empowering farmers with AI-driven weather predictions using cutting-edge 
              GAN technology for better agricultural decisions.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: Github, href: '#' },
                { icon: Mail, href: '#' },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-12 h-12 bg-background/10 rounded-xl flex items-center justify-center text-background/70 hover:bg-primary hover:text-primary-foreground transition-all"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="font-display text-lg font-bold text-background mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Weather', 'GAN Prediction', 'About'].map((item) => (
                <li key={item}>
                  <motion.a 
                    href={`#${item.toLowerCase().replace(' ', '-')}`} 
                    className="text-muted-foreground/70 hover:text-background transition-colors flex items-center gap-2 group"
                    whileHover={{ x: 5 }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/50 group-hover:bg-primary transition-colors" />
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div variants={itemVariants}>
            <h4 className="font-display text-lg font-bold text-background mb-6">Resources</h4>
            <ul className="space-y-3">
              {[
                { label: 'GAN Documentation', to: '/gan-documentation' },
                { label: 'Dataset Info', to: '/dataset-info' },
                { label: 'API Reference', to: '/api-reference' },
                { label: 'Python Backend', to: '/python-backend' },
              ].map((item) => (
                <li key={item.label}>
                  <motion.div whileHover={{ x: 5 }}>
                    <Link 
                      to={item.to} 
                      className="text-muted-foreground/70 hover:text-background transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary/50 group-hover:bg-secondary transition-colors" />
                      {item.label}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div 
          variants={itemVariants}
          className="pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <p className="text-sm text-muted-foreground/50 flex items-center gap-2">
            © 2024 AgroGan. Built with
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-destructive fill-destructive" />
            </motion.span>
            for farmers
          </p>
          <p className="text-sm text-muted-foreground/50 flex items-center gap-2">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            Ready for GAN backend integration
          </p>
        </motion.div>
      </motion.div>
    </footer>
  );
};

export default Footer;
