import { Cloud, Leaf, Github, Mail, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer id="about" className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="relative">
                <Leaf className="w-8 h-8 text-primary-foreground" />
                <Cloud className="w-4 h-4 text-accent absolute -top-1 -right-1" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold">AgroGan</h3>
                <p className="text-xs text-muted-foreground/60 -mt-1">SYNTHETIC WEATHER</p>
              </div>
            </div>
            <p className="text-muted-foreground/80 mb-6 max-w-sm">
              Empowering farmers with AI-driven weather predictions using cutting-edge 
              GAN technology for better agricultural decisions.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 bg-background/10 rounded-lg flex items-center justify-center hover:bg-background/20 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-background/10 rounded-lg flex items-center justify-center hover:bg-background/20 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-muted-foreground/80 hover:text-background transition-colors">Home</a></li>
              <li><a href="#weather" className="text-muted-foreground/80 hover:text-background transition-colors">Weather</a></li>
              <li><a href="#prediction" className="text-muted-foreground/80 hover:text-background transition-colors">GAN Prediction</a></li>
              <li><a href="#about" className="text-muted-foreground/80 hover:text-background transition-colors">About</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/gan-documentation" className="text-muted-foreground/80 hover:text-background transition-colors flex items-center gap-1">
                  GAN Documentation <ExternalLink className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link to="/dataset-info" className="text-muted-foreground/80 hover:text-background transition-colors flex items-center gap-1">
                  Dataset Info <ExternalLink className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link to="/api-reference" className="text-muted-foreground/80 hover:text-background transition-colors flex items-center gap-1">
                  API Reference <ExternalLink className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link to="/python-backend" className="text-muted-foreground/80 hover:text-background transition-colors flex items-center gap-1">
                  Python Backend <ExternalLink className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground/60">
            © 2024 AgroGan. Built for farmers, powered by AI.
          </p>
          <p className="text-sm text-muted-foreground/60">
            Frontend ready for GAN backend integration
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
