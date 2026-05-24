import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, ChevronDown } from 'lucide-react';

export default function Hero({ darkMode }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.speedY = (Math.random() - 0.5) * 0.6;
        this.opacity = Math.random() * 0.6 + 0.1;
        this.color = Math.random() > 0.5 ? '91,46,255' : '0,212,255';
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
          this.reset();
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 120; i++) {
      particles.push(new Particle());
    }

    const connectParticles = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.strokeStyle = `rgba(91,46,255,${0.1 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      connectParticles();
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden animated-bg">
      {/* Particles */}
      <canvas ref={canvasRef} id="particles-canvas" />

      {/* Floating Orbs */}
      <div className="orb w-96 h-96 bg-primary/30 top-1/4 -left-32" style={{ animationDelay: '0s' }} />
      <div className="orb w-80 h-80 bg-accent/20 bottom-1/4 -right-24" style={{ animationDelay: '3s' }} />
      <div className="orb w-64 h-64 bg-primary/20 top-3/4 left-1/3" style={{ animationDelay: '6s' }} />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(91,46,255,0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(91,46,255,0.4) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-screen">
          {/* Left Content */}
          <div className="pt-20 lg:pt-24">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 rounded-full px-5 py-2 mb-8"
            >
              <div className="w-2 h-2 bg-accent rounded-full animate-ping-slow" />
              <span className="text-accent text-sm font-semibold font-heading">Trusted SaaS Partner in India</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-white leading-tight mb-6"
            >
              Smart SaaS Solutions for{' '}
              <span className="gradient-text">FMCG & Automobile</span>{' '}
              Industries
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-300 leading-relaxed mb-10 max-w-xl"
            >
              Empowering distributors, retailers, sales teams, and businesses with modern digital platforms. Built in Indore, deployed worldwide.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <button onClick={() => scrollTo('#contact')} className="btn-primary text-base">
                Request Demo <ArrowRight size={18} />
              </button>
              <button onClick={() => scrollTo('#contact')} className="btn-outline text-base">
                Contact Us
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-6"
            >
              {[
                { num: '10+', label: 'Products' },
                { num: '50+', label: 'Clients' },
                { num: '5+', label: 'Years Exp.' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-black font-heading gradient-text">{stat.num}</div>
                  <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="animate-float">
              {/* Outer glow */}
              <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl" />

              {/* Main dashboard mockup */}
              <div className="relative glass-card border border-primary/30 p-6 shadow-glow-purple">
                {/* Top bar */}
                <div className="flex items-center gap-2 mb-5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <div className="flex-1 h-6 bg-white/10 rounded-lg ml-2 flex items-center px-3">
                    <span className="text-xs text-gray-400">dashboard.kgfnextuesoftware.in</span>
                  </div>
                </div>

                {/* Dashboard content */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[
                    { label: 'Orders', val: '1,284', color: 'from-primary/60 to-primary/20', icon: '📦' },
                    { label: 'Revenue', val: '₹4.2L', color: 'from-accent/60 to-accent/20', icon: '💰' },
                    { label: 'Retailers', val: '328', color: 'from-purple-500/60 to-purple-500/20', icon: '🏪' },
                  ].map((c) => (
                    <div key={c.label} className={`bg-gradient-to-br ${c.color} rounded-xl p-3 border border-white/10`}>
                      <div className="text-lg mb-1">{c.icon}</div>
                      <div className="text-white font-bold text-sm">{c.val}</div>
                      <div className="text-gray-300 text-xs">{c.label}</div>
                    </div>
                  ))}
                </div>

                {/* Fake chart */}
                <div className="bg-white/5 rounded-xl p-4 mb-4">
                  <div className="text-xs text-gray-400 mb-3">Sales Performance</div>
                  <div className="flex items-end gap-2 h-20">
                    {[40, 65, 45, 80, 60, 90, 70, 85, 50, 75, 95, 65].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t-sm"
                        style={{
                          height: `${h}%`,
                          background: i === 10
                            ? 'linear-gradient(180deg, #00D4FF, #5B2EFF)'
                            : 'rgba(91,46,255,0.4)',
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Recent orders */}
                <div className="space-y-2">
                  {[
                    { name: 'Rajesh Distributors', amount: '₹12,500', status: 'Delivered' },
                    { name: 'Singh Enterprises', amount: '₹8,200', status: 'Pending' },
                    { name: 'MP Traders Co.', amount: '₹21,000', status: 'Processing' },
                  ].map((order) => (
                    <div key={order.name} className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2">
                      <span className="text-xs text-gray-300">{order.name}</span>
                      <span className="text-xs font-semibold text-white">{order.amount}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        order.status === 'Delivered' ? 'bg-green-500/20 text-green-400' :
                        order.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>{order.status}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -right-8 top-8 glass-card px-4 py-3 border border-accent/30"
              >
                <div className="text-xs text-gray-400">Live Sales</div>
                <div className="text-accent font-bold text-sm">+24% ↑</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                className="absolute -left-8 bottom-16 glass-card px-4 py-3 border border-primary/30"
              >
                <div className="text-xs text-gray-400">GPS Tracked</div>
                <div className="text-primary font-bold text-sm">12 Agents</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => scrollTo('#about')}
      >
        <span className="text-xs text-gray-400">Scroll to explore</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="text-primary" size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
}
