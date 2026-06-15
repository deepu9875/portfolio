import { useEffect, useRef } from 'react';

interface ParticleBgProps {
  isDarkMode: boolean;
}

export default function ParticleBg({ isDarkMode }: ParticleBgProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    // Re-adjust size on resize
    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.clientWidth || window.innerWidth;
        height = canvas.height = canvas.parentElement.clientHeight || window.innerHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    // Particles array
    const particlesArray: Particle[] = [];
    const numberOfParticles = Math.min(Math.floor((width * height) / 9000), 120);

    class Particle {
      x: number;
      y: number;
      directionX: number;
      directionY: number;
      size: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.directionX = (Math.random() - 0.5) * 0.8;
        this.directionY = (Math.random() - 0.5) * 0.8;
        this.size = Math.random() * 2 + 1;
        const isPink = Math.random() > 0.5;
        if (isPink) {
          this.color = isDarkMode
            ? `rgba(255, 122, 144, ${Math.random() * 0.3 + 0.15})` // Pastel Pink
            : `rgba(255, 122, 144, ${Math.random() * 0.15 + 0.08})`;
        } else {
          this.color = isDarkMode
            ? `rgba(94, 150, 255, ${Math.random() * 0.3 + 0.15})` // Pastel Blue
            : `rgba(94, 150, 255, ${Math.random() * 0.15 + 0.08})`;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      update() {
        if (this.x > width || this.x < 0) {
          this.directionX = -this.directionX;
        }
        if (this.y > height || this.y < 0) {
          this.directionY = -this.directionY;
        }
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
      }
    }

    // Initialize particles
    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle());
    }

    // Connect particles with lines
    function connect() {
      if (!ctx) return;
      const maxDistance = 140;
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a + 1; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const alpha = (1 - distance / maxDistance) * (isDarkMode ? 0.15 : 0.08);
            ctx.strokeStyle = isDarkMode
              ? `rgba(162, 210, 255, ${alpha})` // Light pastel blue links
              : `rgba(255, 183, 197, ${alpha})`; // Light pastel pink links
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
      }
      connect();
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDarkMode]);

  return (
    <canvas
      id="particles-canvas"
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
    />
  );
}
