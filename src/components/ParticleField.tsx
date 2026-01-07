import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  type: 'leaf' | 'pollen' | 'rain';
}

const ParticleField = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles: Particle[] = [];
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
      const types: Particle['type'][] = ['leaf', 'pollen', 'rain'];
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 4 + 2,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: Math.random() * 0.5 + 0.2,
        opacity: Math.random() * 0.5 + 0.2,
        type: types[Math.floor(Math.random() * types.length)],
      });
    }

    const getParticleColor = (type: Particle['type']) => {
      switch (type) {
        case 'leaf': return 'rgba(76, 153, 51, ';
        case 'pollen': return 'rgba(218, 165, 32, ';
        case 'rain': return 'rgba(100, 180, 220, ';
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        ctx.beginPath();
        
        if (particle.type === 'leaf') {
          ctx.ellipse(particle.x, particle.y, particle.size * 2, particle.size, Math.sin(Date.now() / 1000 + particle.x) * 0.5, 0, Math.PI * 2);
        } else if (particle.type === 'rain') {
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(particle.x + particle.speedX * 5, particle.y + particle.size * 3);
          ctx.strokeStyle = getParticleColor(particle.type) + particle.opacity + ')';
          ctx.stroke();
        } else {
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        }
        
        if (particle.type !== 'rain') {
          ctx.fillStyle = getParticleColor(particle.type) + particle.opacity + ')';
          ctx.fill();
        }

        particle.x += particle.speedX + Math.sin(Date.now() / 2000 + particle.y * 0.01) * 0.3;
        particle.y += particle.speedY;

        if (particle.y > canvas.height) {
          particle.y = -10;
          particle.x = Math.random() * canvas.width;
        }
        if (particle.x > canvas.width) particle.x = 0;
        if (particle.x < 0) particle.x = canvas.width;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-10"
      style={{ mixBlendMode: 'overlay' }}
    />
  );
};

export default ParticleField;
