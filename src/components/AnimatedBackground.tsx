import { motion } from 'framer-motion';
import { Cloud, Sun } from 'lucide-react';

const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky/30 via-sky/10 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-secondary/20 via-transparent to-transparent" />
      
      {/* Animated sun with rays */}
      <motion.div
        className="absolute top-16 right-[20%]"
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <div className="relative">
          {/* Sun rays */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 w-32 h-1 bg-gradient-to-r from-secondary/60 to-transparent origin-left"
              style={{ 
                rotate: `${i * 30}deg`,
                translateX: '20px',
                translateY: '-50%'
              }}
              animate={{ opacity: [0.3, 0.6, 0.3], scaleX: [0.8, 1, 0.8] }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                delay: i * 0.2
              }}
            />
          ))}
          <div className="absolute inset-0 bg-secondary/20 rounded-full blur-3xl w-40 h-40 -translate-x-1/2 -translate-y-1/2" />
          <Sun className="w-24 h-24 text-secondary drop-shadow-lg" />
        </div>
      </motion.div>

      {/* Floating clouds with parallax effect */}
      <motion.div
        className="absolute top-20 left-[5%]"
        animate={{ 
          x: [0, 30, 0],
          y: [0, -10, 0]
        }}
        transition={{ 
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <Cloud className="w-32 h-32 text-background/90 drop-shadow-md" fill="currentColor" />
      </motion.div>
      
      <motion.div
        className="absolute top-32 right-[40%]"
        animate={{ 
          x: [0, -20, 0],
          y: [0, 15, 0]
        }}
        transition={{ 
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      >
        <Cloud className="w-20 h-20 text-background/70 drop-shadow-sm" fill="currentColor" />
      </motion.div>

      <motion.div
        className="absolute top-48 left-[30%]"
        animate={{ 
          x: [0, 40, 0],
          y: [0, -5, 0]
        }}
        transition={{ 
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5
        }}
      >
        <Cloud className="w-16 h-16 text-background/50" fill="currentColor" />
      </motion.div>

      {/* Ground gradient with texture */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3">
        <div className="absolute inset-0 bg-gradient-to-t from-leaf/40 via-leaf/15 to-transparent" />
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 20px, rgba(76,153,51,0.1) 20px, rgba(76,153,51,0.1) 21px)`
        }} />
      </div>
      
      {/* Animated wheat field with more depth */}
      <div className="absolute bottom-0 left-0 right-0 h-56">
        <div className="relative w-full h-full overflow-hidden">
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bottom-0"
              style={{
                left: `${(i / 40) * 100}%`,
                height: `${50 + Math.random() * 50}%`,
                zIndex: Math.random() > 0.5 ? 1 : 0,
              }}
              animate={{
                rotate: [-3, 3, -3],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.05,
              }}
            >
              <div className="w-1.5 h-full bg-gradient-to-t from-earth via-wheat to-wheat/90 rounded-full shadow-sm" />
              <motion.div 
                className="absolute top-0 -translate-y-2 -translate-x-1"
                animate={{ rotate: [-5, 5, -5] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.03 }}
              >
                <div className="w-4 h-7 bg-gradient-to-t from-wheat to-secondary/80 rounded-full rotate-12 shadow-sm" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating orbs for depth */}
      <motion.div
        className="absolute top-1/3 left-[10%] w-64 h-64 rounded-full bg-gradient-to-br from-primary/10 to-transparent blur-3xl"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-1/2 right-[15%] w-48 h-48 rounded-full bg-gradient-to-br from-secondary/10 to-transparent blur-3xl"
        animate={{ 
          scale: [1.2, 1, 1.2],
          opacity: [0.4, 0.2, 0.4]
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
    </div>
  );
};

export default AnimatedBackground;
