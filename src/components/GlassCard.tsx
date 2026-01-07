import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

const GlassCard = ({ children, className, hover = true, glow = false, ...props }: GlassCardProps) => {
  return (
    <motion.div
      className={cn(
        "relative backdrop-blur-xl bg-card/70 rounded-3xl border border-border/30",
        "shadow-[0_8px_32px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.2)]",
        hover && "transition-all duration-300 hover:shadow-[0_16px_48px_rgba(0,0,0,0.15),inset_0_1px_0_rgba(255,255,255,0.3)]",
        hover && "hover:-translate-y-1",
        glow && "after:absolute after:inset-0 after:rounded-3xl after:bg-gradient-to-r after:from-primary/20 after:via-transparent after:to-secondary/20 after:opacity-0 after:transition-opacity hover:after:opacity-100",
        className
      )}
      whileHover={hover ? { scale: 1.02 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      {...props}
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

export default GlassCard;
