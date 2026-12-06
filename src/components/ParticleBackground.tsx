import { useRef, useEffect } from 'react';

const CONNECTION_DISTANCE = 150;
const CONNECTION_DISTANCE_SQ = CONNECTION_DISTANCE * CONNECTION_DISTANCE;
const MOVE_SPEED = 0.2;
const PARTICLE_COLOR = 'rgba(0, 0, 0, 0.2)';
const LINE_COLOR = 'rgba(0, 0, 0, 0.08)';

export function ParticleBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const prefersReducedMotion =
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number | null = null;
        let isAnimating = false;
        let width = window.innerWidth;
        let height = window.innerHeight;

        const particleCount = width < 768 ? 35 : 70;
        const particles: Particle[] = [];

        const resizeCanvas = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas, { passive: true });

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle(width, height, MOVE_SPEED));
        }

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // Batch all connection edges into a single stroke
            ctx.beginPath();
            ctx.strokeStyle = LINE_COLOR;
            ctx.lineWidth = 1;
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.update(width, height);
                for (let j = i + 1; j < particles.length; j++) {
                    const other = particles[j];
                    const dx = p.x - other.x;
                    const dy = p.y - other.y;
                    if (dx * dx + dy * dy < CONNECTION_DISTANCE_SQ) {
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(other.x, other.y);
                    }
                }
            }
            ctx.stroke();

            // Batch all particles into a single fill
            ctx.beginPath();
            ctx.fillStyle = PARTICLE_COLOR;
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                ctx.moveTo(p.x + p.size, p.y);
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            }
            ctx.fill();

            animationFrameId = requestAnimationFrame(animate);
        };

        const startAnimation = () => {
            if (!isAnimating && !document.hidden) {
                isAnimating = true;
                animate();
            }
        };

        const stopAnimation = () => {
            if (isAnimating) {
                isAnimating = false;
                if (animationFrameId !== null) {
                    cancelAnimationFrame(animationFrameId);
                    animationFrameId = null;
                }
            }
        };

        const handleVisibilityChange = () => {
            if (document.hidden) {
                stopAnimation();
            } else {
                startAnimation();
            }
        };
        document.addEventListener('visibilitychange', handleVisibilityChange);

        let observer: IntersectionObserver | null = null;
        if ('IntersectionObserver' in window) {
            observer = new IntersectionObserver(
                (entries) => {
                    for (const entry of entries) {
                        if (entry.isIntersecting) {
                            startAnimation();
                        } else {
                            stopAnimation();
                        }
                    }
                },
                { threshold: 0.01 }
            );
            observer.observe(canvas);
        } else {
            startAnimation();
        }

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            observer?.disconnect();
            stopAnimation();
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none z-0"
        />
    );
}

class Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;

    constructor(width: number, height: number, speed: number) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * speed;
        this.vy = (Math.random() - 0.5) * speed;
        this.size = Math.random() * 2 + 1;
    }

    update(width: number, height: number) {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }
}
