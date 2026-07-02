import { useEffect, useRef } from 'react';

interface InteractiveParticlesProps {
  pattern: 'leaf' | 'wave' | 'wall' | 'flame' | 'cursed' | 'sparks' | 'stars' | 'cyber' | 'blood' | 'aurora';
  primaryColor: string;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  color: string;
  angle?: number;
  spin?: number;
  life?: number;
  maxLife?: number;
}

export default function InteractiveParticles({ pattern, primaryColor }: InteractiveParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initializer
    const maxParticles = 60;
    
    const createParticle = (init = false): Particle => {
      const x = Math.random() * canvas.width;
      const y = init ? Math.random() * canvas.height : (pattern === 'wave' || pattern === 'flame' || pattern === 'cursed' || pattern === 'sparks' ? canvas.height + 20 : -20);
      let size = Math.random() * 4 + 1;
      
      let speedX = Math.random() * 1 - 0.5;
      let speedY = Math.random() * 1.5 + 0.5; // default moving down
      
      let color = primaryColor;
      let angle = Math.random() * Math.PI * 2;
      let spin = Math.random() * 0.02 - 0.01;
      let maxLife = Math.random() * 200 + 100;
      
      if (pattern === 'flame') {
        speedY = -(Math.random() * 2 + 1); // move up
        speedX = Math.random() * 2 - 1;
        color = `hsl(${Math.random() * 25 + 5}, 100%, ${Math.random() * 30 + 50}%)`; // fiery orange-red
      } else if (pattern === 'wave') {
        speedY = -(Math.random() * 1.5 + 0.5); // move up
        speedX = Math.random() * 0.6 - 0.3;
        color = `rgba(14, 165, 233, ${Math.random() * 0.3 + 0.2})`; // ocean bubbles
      } else if (pattern === 'cursed') {
        speedY = -(Math.random() * 0.8 + 0.4);
        speedX = Math.random() * 1.2 - 0.6;
        color = `rgba(168, 85, 247, ${Math.random() * 0.4 + 0.1})`; // purple aura
      } else if (pattern === 'leaf') {
        speedY = Math.random() * 1 + 0.5;
        speedX = Math.sin(angle) * 1.2; // swaying
        color = Math.random() > 0.5 ? '#f97316' : '#ea580c'; // autumn orange/dark orange
      } else if (pattern === 'wall') {
        speedY = Math.random() * 0.6 + 0.2;
        speedX = Math.random() * 0.4 - 0.2;
        color = `rgba(120, 113, 108, ${Math.random() * 0.3 + 0.2})`; // grey dust
      } else if (pattern === 'stars') {
        speedY = 0;
        speedX = 0;
        color = `rgba(255, 255, 255, ${Math.random() * 0.8})`; // glowing stars
      } else if (pattern === 'blood') {
        speedY = Math.random() * 3 + 2; // fast drip
        speedX = 0;
        color = '#b91c1c';
      } else if (pattern === 'cyber') {
        speedY = Math.random() * 2 + 1;
        speedX = 0;
        color = '#06b6d4'; // grid cyan
      } else if (pattern === 'sparks') {
        speedY = -(Math.random() * 2.5 + 1); // rise quickly
        speedX = Math.random() * 2 - 1; // erratic horizontal
        color = Math.random() > 0.5 ? '#f59e0b' : '#f97316'; // gold/orange sparks
        maxLife = Math.random() * 80 + 40;
      } else if (pattern === 'aurora') {
        speedY = Math.random() * 0.2 - 0.1; // slow vertical drift
        speedX = Math.random() * 0.4 + 0.1; // slow horizontal drift
        color = `rgba(16, 185, 129, ${Math.random() * 0.15 + 0.05})`; // soft translucent green/teal
        size = Math.random() * 60 + 30; // large glowing curtains/blobs
        maxLife = Math.random() * 300 + 200;
      }

      return {
        x,
        y,
        size,
        speedX,
        speedY,
        opacity: Math.random() * 0.5 + 0.2,
        color,
        angle,
        spin,
        life: 0,
        maxLife
      };
    };

    // Populate particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push(createParticle(true));
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        
        ctx.save();
        ctx.beginPath();
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        // Custom shapes based on pattern
        if (pattern === 'leaf') {
          // Draw leaf shape
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle || 0);
          ctx.ellipse(0, 0, p.size * 2, p.size, 0, 0, Math.PI * 2);
          ctx.fill();
          p.angle = (p.angle || 0) + (p.spin || 0);
        } else if (pattern === 'cursed') {
          // Blur circle
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 5);
          gradient.addColorStop(0, p.color);
          gradient.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gradient;
          ctx.arc(p.x, p.y, p.size * 5, 0, Math.PI * 2);
          ctx.fill();
        } else if (pattern === 'wave') {
          // Hollow circle (bubble)
          ctx.arc(p.x, p.y, p.size * 2.5, 0, Math.PI * 2);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1;
          ctx.stroke();
        } else if (pattern === 'stars') {
          // Glowing star
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#ffffff';
          ctx.fill();
        } else if (pattern === 'aurora') {
          // Soft blending glow
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          gradient.addColorStop(0, p.color);
          gradient.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = gradient;
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (pattern === 'sparks') {
          // Glowing embers
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.color;
          ctx.fill();
        } else {
          // Basic circles
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();

        // Update Position
        p.x += p.speedX;
        p.y += p.speedY;
        p.life = (p.life || 0) + 1;

        if (pattern === 'leaf') {
          p.speedX = Math.sin(p.life / 30) * 0.8; // wave motion
        }

        // Boundary recycle
        let outOfBounds = false;
        if (pattern === 'wave' || pattern === 'flame' || pattern === 'cursed' || pattern === 'sparks') {
          outOfBounds = p.y < -20 || p.x < -20 || p.x > canvas.width + 20;
        } else if (pattern === 'stars' || pattern === 'aurora') {
          outOfBounds = p.life >= p.maxLife!;
        } else {
          outOfBounds = p.y > canvas.height + 20 || p.x < -20 || p.x > canvas.width + 20;
        }

        if (outOfBounds) {
          particles[i] = createParticle(false);
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [pattern, primaryColor]);

  return <canvas ref={canvasRef} className="particle-canvas" />;
}
