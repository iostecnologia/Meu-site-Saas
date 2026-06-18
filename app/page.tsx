'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Building2, 
  Cpu, 
  Layers, 
  LineChart, 
  ShieldAlert, 
  Zap, 
  ArrowUpRight, 
  Check, 
  Sparkles, 
  Send, 
  Monitor, 
  Server, 
  Database, 
  Activity, 
  Sliders, 
  Info, 
  Smartphone, 
  Laptop, 
  Compass, 
  X,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Portfolio structure with original Google User Content image links
interface Project {
  id: string;
  title: string;
  category: 'Fintech' | 'E-Commerce' | 'Healthtech' | 'IoT';
  client: string;
  image: string;
  stats: string;
  description: string;
  tech: string[];
}

const PROJECTS_DATA: Project[] = [
  {
    id: 'neovault',
    title: 'NeoVault Core Banking',
    category: 'Fintech',
    client: 'NeoVault S.A.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoSk6Zqx6ctmSAiiDCUofu-LssaPwvTq8tqI4Eao26mxc8c0YZDPOVMk6Q-Caf-2pj9F6kvTq3GuEmLALOUVIQDzmqneTj-OX9hMxFH3jNKo3qK2xgOOowfpwES_3CFh9Ufv7z2u4UKFdZTOPHxbSlt9JXIN_-ctya4Rg2_3R0pDxZ9eNNodmP1xy9JdaGqp12eUZEu8B__L2S_ohfLOw833INCp6rr7G-uq9lyM1TVSuJ2HF9E_ugCJMQexwm5FerTSLGyRltmR0',
    stats: '1.2ms Latency / HSM Core',
    description: 'Plataforma de processamento de cartões e custódia web3 sob arquitetura serverless distribuída com replicação multi-região.',
    tech: ['Next.js', 'Go', 'gRPC', 'PostgreSQL Redundant']
  },
  {
    id: 'luxeos',
    title: 'Luxe Engine OS',
    category: 'E-Commerce',
    client: 'Luxe International',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbkJ6ltdrrayhjafV3QD3nrEJy-Mz8hv3Yq-tX5WItI5ijBeGwO8HB0W9xBayZSA9y5lGrnCX1RiaNtn-MyU-firI2QXoJVYJZ-B9b1eqfznzl_AxPxaUIslzn3wMD1faUPrh7FJImAh8txZ2UgUoCfc8RIgxbXqHfVZn4oygKk9Xh4bEr3AJk7bf0xHh5JWv5GbBDqCbg4OGWgPFzQVnHy7ZYZPCntIggG1S9s1R0JBg_bcZglr9bq4EBv5e5pvD3qkoqUdAbZNU',
    stats: '0.4s Largest Contentful Paint',
    description: 'Vitrine headless global com inventário em tempo real conectado a ERPs suíços e renderização estática incremental sob demanda.',
    tech: ['React Server Components', 'GraphQL', 'Vercel Edge']
  },
  {
    id: 'bionode',
    title: 'BioNode Bio-simulações',
    category: 'Healthtech',
    client: 'BioNode Labs',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDB5pC-IM8qz8SfdMjAeq5r4fZJ7OtKngNvfbeXuSWSsrg01zZSrKYLOaXck79WCckCaW9nkbTZsrF5s_TgTkfGjUi2XcIZO7OGvohUXBp8BkC73KuP829pG8kFTe8Xg15-nraSR-9WGcuM64T3f4mPNIiX70PPPskZlqfgfjp2dKCPcQVKuvusQhCnEpuWEMUon4XceOEcdw68CqdH6M8AJD02vmyBBebUCPc_Omsb6aJg2rV_DWmEHfRXH81SuNYkGR_FDOG8ac',
    stats: '99.999% Webpack WebGL Uptime',
    description: 'Painel de análises laboratoriais microscópicas. Mapeamento celular tridimensional acoplado a LLMs locais para diagnósticos precoces.',
    tech: ['TypeScript', 'Three.js', 'AI Edge Models']
  },
  {
    id: 'forge',
    title: 'Forge Heavy IoT',
    category: 'IoT',
    client: 'Forge Heavy Industries',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSIuO_pEmlmS3vBFWuYjTTjWVDBuYLwpirQb2AxHdjwjQd27WjfpVw7KTxj7815ru5KfdlhbQ6qaHOJJDdvK840qzQIXIdMGXTgOb6BDV_OAts8M7ZsUc4SaRSyyTFskOzawZSNMHCO0hvcBjzfv4Zm94vy2ZcFYDO4l2kxypCBLyEXw-qajjmu6zgSFEv0bxrl8BkQoSyfZwT_qj2iI_bktkgBAWbl08QkpJQ3WnxTyVIcBDYYbJ7VDdrHddgsVqcxBFdJVkprY0',
    stats: '500,000 Eventos/s Processados',
    description: 'Infraestrutura de controle industrial e contêineres e telemetria de sensores de temperatura extrema em fundição automatizada.',
    tech: ['Rust Client', 'MQTT Brokers', 'Docker clusters']
  }
];

export default function Home() {
  // Navigation active state
  const [activeTab, setActiveTab] = useState('Home');

  // Interactive Live Dashboard telemetry state
  const [trafficSpike, setTrafficSpike] = useState(false);
  const [cacheOptimized, setCacheOptimized] = useState(false);
  const [requestsPerSec, setRequestsPerSec] = useState(254);
  const [avgLatency, setAvgLatency] = useState(14.8);
  const [cpuUsage, setCpuUsage] = useState(38);
  const [memoryUsage, setMemoryUsage] = useState(1.42);

  // Portfolio Filters
  const [selectedFilter, setSelectedFilter] = useState<'Todos' | 'Fintech' | 'E-Commerce' | 'Healthtech' | 'IoT'>('Todos');
  const [selectedProjectDetail, setSelectedProjectDetail] = useState<Project | null>(null);

  // Pricing Interval Toggle
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');

  // Contact Intake state
  const [contactForm, setContactForm] = useState({
    nome: '',
    email: '',
    empresa: '',
    escopo: 'High-Performance SaaS',
    planoInteresse: 'Pro Plan',
    mensagem: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // WebGL 2D Micro-particles background animation hooks
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Elegant particle system background inside canvas
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: string;
    }> = [];

    // Create sparse glowing particles
    for (let i = 0; i < 48; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        color: i % 2 === 0 ? 'rgba(168, 85, 247, 0.25)' : 'rgba(59, 130, 246, 0.25)' // Purple and Blue glow
      });
    }

    const resizeHandler = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resizeHandler);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw futuristic cyber grid lines background
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.015)';
      ctx.lineWidth = 1;

      const gridSize = 80;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Live drawing and updating particles
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce boundaries
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Glow circle shadow
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        ctx.shadowBlur = 0; // reset

        // Draw sparse soft logical vector links to neighbors
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 180) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${Math.max(0, 0.05 - dist / 1800)})`;
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeHandler);
    };
  }, []);

  // Update real-time mock telemetry calculations
  useEffect(() => {
    const timer = setInterval(() => {
      // Dynamic noise factors
      const baseReqs = trafficSpike ? 682 : 248;
      const noiseReqs = (Math.random() - 0.5) * 16;
      setRequestsPerSec(Math.round(baseReqs + noiseReqs));

      const baseLatency = cacheOptimized ? 3.8 : (trafficSpike ? 24.5 : 12.6);
      const noiseLatency = (Math.random() - 0.5) * 0.9;
      setAvgLatency(parseFloat((baseLatency + noiseLatency).toFixed(1)));

      const baseCpu = trafficSpike ? (cacheOptimized ? 58 : 84) : (cacheOptimized ? 24 : 36);
      const noiseCpu = (Math.random() - 0.5) * 4;
      setCpuUsage(Math.round(Math.min(99, Math.max(8, baseCpu + noiseCpu))));

      const baseMem = trafficSpike ? 2.14 : 1.34;
      const noiseMem = (Math.random() - 0.5) * 0.04;
      setMemoryUsage(parseFloat((baseMem + noiseMem).toFixed(2)));
    }, 1300);

    return () => clearInterval(timer);
  }, [trafficSpike, cacheOptimized]);

  const toggleTrafficSpike = () => {
    setTrafficSpike(!trafficSpike);
  };

  const toggleCacheOptimized = () => {
    setCacheOptimized(!cacheOptimized);
  };

  // Pre-fill selection based on Pricing
  const handleSelectPricing = (planName: string) => {
    setContactForm(prev => ({
      ...prev,
      planoInteresse: planName,
    }));
    document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Form submission simulated handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.nome || !contactForm.email) {
      alert('Por favor, preencha nome e e-mail.');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1200);
  };

  // Close success modal
  const resetSuccessState = () => {
    setSubmitSuccess(false);
    setContactForm({
      nome: '',
      email: '',
      empresa: '',
      escopo: 'High-Performance SaaS',
      planoInteresse: 'Pro Plan',
      mensagem: ''
    });
  };

  // Filtered portfolio lists
  const filteredProjects = selectedFilter === 'Todos' 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === selectedFilter);

  return (
    <div className="relative min-h-screen text-[#F3F4F6] font-sans selection:bg-purple-500/30 overflow-x-hidden">
      {/* Dynamic Ambient Background canvas */}
      <canvas 
        ref={canvasRef} 
        className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 bg-[#0A0A0B]"
        id="bg-neural-canvas"
      />

      {/* Decorative Radial glow spots */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-purple-900/10 blur-[130px] pointer-events-none -z-20" />
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] rounded-full bg-blue-900/10 blur-[160px] pointer-events-none -z-20" />
      <div className="absolute bottom-1/4 left-10 w-[450px] h-[450px] rounded-full bg-cyan-900/5 blur-[120px] pointer-events-none -z-20" />

      {/* TOP NAVIGATION BAR */}
      <header id="header-nav" className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#0A0A0B]/60 border-b border-[#1F2023]/60 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Glowing Tech Mark */}
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-500 shadow-lg shadow-purple-500/20">
              <Layers className="w-5 h-5 text-white" />
              <div className="absolute inset-0 rounded-lg bg-white/20 animate-pulse" />
            </div>
            <div>
              <span className="font-display text-xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-zinc-400">
                IOS <span className="text-purple-500">TECNOLOGIA</span>
              </span>
              <p className="text-[9px] text-zinc-500 tracking-widest uppercase font-mono">Infraestrutura e SaaS</p>
            </div>
          </div>

          {/* Desktop Navigation Paths */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: 'Soluções', href: '#solucoes' },
              { label: 'Live Telemetry', href: '#telemetry' },
              { label: 'Portfólio', href: '#portfolio' },
              { label: 'Preços', href: '#precos' },
              { label: 'Contato', href: '#contato' }
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setActiveTab(link.label)}
                className={`relative text-sm uppercase tracking-wider font-medium transition-colors duration-200 py-1 hover:text-white ${
                  activeTab === link.label ? 'text-white font-semibold' : 'text-zinc-400'
                }`}
              >
                {link.label}
                {activeTab === link.label && (
                  <motion.div 
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Prompt CTA button */}
          <div className="flex items-center gap-4">
            <a 
              href="#contato"
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-[#1E2024] bg-[#OF0F11]/80 hover:bg-[#1C1D21] text-xs uppercase tracking-wider font-semibold transition-all duration-300 hover:border-purple-500/40 text-zinc-300 hover:text-white"
            >
              Falar com Engenheiro
            </a>
            <a 
              href="#solucoes"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-xs uppercase tracking-wider font-bold transition-all duration-300 shadow-md shadow-purple-500/10 hover:shadow-purple-500/20"
            >
              Iniciar Arquitetura
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="hero" className="relative min-h-[90vh] flex items-center justify-center pt-10 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
            {/* Super Status Indicator Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#18191C]/90 border border-purple-500/20 shadow-inner">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[10px] sm:text-xs font-mono font-medium text-emerald-400 uppercase tracking-widest">
                Nova Geração de Engenharia Cloud-Native Ativa
              </span>
            </div>

            {/* Title Statement */}
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl leading-tight tracking-tight text-white">
              Arquitetura e <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-300 to-blue-400 font-extrabold">
                SaaS de Alta Performace
              </span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-zinc-400 max-w-xl leading-relaxed">
              Desenvolvemos aplicações digitais escaláveis de altíssima velocidade. Unimos design minimalista de classe mundial a arquiteturas elásticas e resilientes, entregando velocidade máxima no milissegundo de resposta.
            </p>

            {/* Interactive bullets metrics list */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6 mt-4 w-full max-w-lg pb-4 border-b border-[#1F2023]/60">
              <div className="flex items-start gap-2.5">
                <div className="p-1 rounded bg-purple-500/10 text-purple-400 mt-1">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Replicação Instantânea</h4>
                  <p className="text-xs text-zinc-500">Múltiplas regiões integradas</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <div className="p-1 rounded bg-blue-500/10 text-blue-400 mt-1">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Segurança Blindada</h4>
                  <p className="text-xs text-zinc-500">Zero-trust habilitado</p>
                </div>
              </div>
            </div>

            {/* CTA controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mt-2">
              <a 
                href="#contato"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:via-indigo-500 hover:to-blue-500 font-extrabold text-sm uppercase tracking-wider transition-all duration-300 text-white shadow-xl shadow-purple-500/20 group gap-2"
              >
                Desenhar Meu Escopo
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
              <a 
                href="#telemetry"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-[#111215] border border-[#232529] hover:bg-[#18191C] text-sm uppercase tracking-wider font-semibold text-zinc-300 hover:text-white transition-all duration-300"
              >
                Ver Telemetria Live
              </a>
            </div>
          </div>

          {/* HERO RIGHT: Interactive 3D/Code Matrix Deck Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[440px] aspect-square rounded-3xl p-[1px] bg-gradient-to-br from-purple-500/30 via-indigo-500/10 to-transparent">
              <div className="absolute inset-0 bg-[#0F0F11]/90 rounded-2xl -z-10" />
              <div className="w-full h-full lg:p-7 p-5 rounded-2xl flex flex-col justify-between overflow-hidden relative">
                
                {/* Tech scan lines decorative */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 blur-[60px] pointer-events-none rounded-full" />
                
                {/* Card Header UI template */}
                <div className="flex justify-between items-center pb-4 border-b border-[#1E2024]/60">
                  <div className="flex items-center gap-2.5">
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-400 px-2 py-0.5 rounded bg-[#1F2023]/60">sys_engine.v3</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[9px] font-mono font-medium text-emerald-400">SYNC ACTIVE</span>
                  </div>
                </div>

                {/* Dashboard micro charts and components */}
                <div className="flex-1 py-6 flex flex-col justify-center gap-5">
                  <div className="p-4 rounded-xl bg-[#141518] border border-[#212328] shadow-inner relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-1.5 text-zinc-600 group-hover:text-purple-400 transition-colors">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <p className="text-[10px] font-mono text-zinc-500 tracking-wider">MICROSERVICES DEPLOYMENT</p>
                    <h3 className="text-xl font-bold text-white mt-1">SaaS Core Node</h3>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">Vapor CDN</span>
                      <span className="text-xs font-mono text-emerald-400 font-bold">12ms response</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#141518] border border-[#212328] shadow-inner relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-1.5 text-zinc-600 group-hover:text-blue-400 transition-colors">
                      <Database className="w-4 h-4" />
                    </div>
                    <p className="text-[10px] font-mono text-zinc-500 tracking-wider">DATABASE OPTIMIZER</p>
                    <h3 className="text-xl font-bold text-white mt-1">Drizzle SQL Layer</h3>
                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">Multi-region write</span>
                      <span className="text-xs font-mono text-sky-400 font-bold">Consistent sync</span>
                    </div>
                  </div>
                </div>

                {/* Bottom interactive showcase ticker */}
                <div className="pt-4 border-t border-[#1E2024]/60 flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-500">Consonância de Rede</span>
                  <span className="text-purple-500 font-bold tracking-widest">99.999%</span>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CORE COMPETENCIES / SERVICES */}
      <section id="solucoes" className="py-24 border-t border-[#1F2023]/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-purple-500 uppercase mb-3">CONHECIMENTO INDUSTRIAL</h2>
            <h3 className="font-display font-bold text-3xl sm:text-5xl text-white">Nossas Competências de Engenharia</h3>
            <p className="text-zinc-400 mt-4 text-base">
              Desenvolvemos produtos customizados projetados sob regras rígidas de segurança, performance sob carga constante e alto nível estético.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Service card 1 */}
            <div className="group rounded-2xl border border-[#1E2024]/70 bg-[#0E0F11]/60 hover:bg-[#141518]/90 p-8 hover:border-purple-500/30 transition-all duration-300 hover:-translate-y-1 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-purple-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all mb-6">
                <Zap className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">SaaS de Alta Performance</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                Estruturas prontas para lidar com volumes em massa de requisições. Integramos Webhooks de alto débito e endpoints gRPC/REST em milissegundos.
              </p>
              <ul className="space-y-2.5 border-t border-[#1F2023]/60 pt-6">
                {['Armazenamento Distribuído', 'Renderização Server Components', 'Arquitetura Edge Middleware'].map(bullet => (
                  <li key={bullet} className="flex items-center gap-2 text-xs font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            {/* Service card 2 */}
            <div className="group rounded-2xl border border-[#1E2024]/70 bg-[#0E0F11]/60 hover:bg-[#141518]/90 p-8 hover:border-blue-500/30 transition-all duration-300 hover:-translate-y-1 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-blue-500 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all mb-6">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Desenvolvimento Web Premium</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                Interfaces refinadas com animações suaves de altíssima fidelidade. Combinamos design minimalista, usabilidade perfeita e nota máxima no Lighthouse.
              </p>
              <ul className="space-y-2.5 border-t border-[#1F2023]/60 pt-6">
                {['Uso Seguro de Framer Motion', 'Animações no Canvas Interativas', 'Design Responsivo Desktop-First'].map(bullet => (
                  <li key={bullet} className="flex items-center gap-2 text-xs font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            {/* Service card 3 */}
            <div className="group rounded-2xl border border-[#1E2024]/70 bg-[#0E0F11]/60 hover:bg-[#141518]/90 p-8 hover:border-emerald-500/30 transition-all duration-300 hover:-translate-y-1 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all mb-6">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Infraestrutura & Segurança</h3>
              <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                Configuramos topologias de rede, firewalls, isolamento VPN e bancos estruturados SQL redundantes para manter sua empresa online 365 dias.
              </p>
              <ul className="space-y-2.5 border-t border-[#1F2023]/60 pt-6">
                {['CI/CD Totalmente Pipelines', 'Isolamento Docker e VPN', 'Alertas com Telemetria Autônoma'].map(bullet => (
                  <li key={bullet} className="flex items-center gap-2 text-xs font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* LIVE TELEMETRY INTERACTIVE MONITOR */}
      <section id="telemetry" className="py-20 border-t border-[#1F2023]/60 bg-[#08080A]/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 flex flex-col items-start gap-5">
              <span className="text-xs font-mono font-bold tracking-widest text-[#CB3CFF] uppercase">COMANDO INTERATIVO</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">Console de Telemetria de Produção</h2>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Experimente o comportamento do cliente SaaS sob condições extremas. Utilize os switches do painel direito para simular cargas de rede pesadas ou aplicar estratégias de cache CDN inteligentes.
              </p>

              <div className="flex flex-wrap gap-3 mt-2 w-full">
                <div className="flex-1 min-w-[120px] p-3 rounded-lg bg-[#111215] border border-[#1E2024]/60 text-center">
                  <p className="text-[10px] text-zinc-500 font-mono">STATUS DO CLUSTER</p>
                  <p className="text-sm font-bold text-emerald-400 mt-1 uppercase">MÁXIMO (OK)</p>
                </div>
                <div className="flex-1 min-w-[120px] p-3 rounded-lg bg-[#111215] border border-[#1E2024]/60 text-center">
                  <p className="text-[10px] text-zinc-500 font-mono">API SLAS MET</p>
                  <p className="text-sm font-bold text-emerald-400 mt-1">100.00%</p>
                </div>
              </div>

              {/* Simulated Spike status message */}
              <div className="w-full">
                {trafficSpike && !cacheOptimized && (
                  <div className="p-3.5 rounded-lg bg-red-950/20 border border-red-500/30 text-xs text-red-300 flex items-center gap-3">
                    <ShieldAlert className="w-5 h-5 text-red-400 flex-shrink-0 animate-bounce" />
                    <span>ALERTA DE SEGURANÇA: Carga de requisições excedendo a margem base. Consumo de CPU em disparada.</span>
                  </div>
                )}
                {cacheOptimized && (
                  <div className="p-3.5 rounded-lg bg-emerald-950/20 border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-3">
                    <Sparkles className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    <span>CACHE OPTIMIZE ATIVO: Requisições respondidas na borda (Edge). Latência reduzida para menos de 5ms.</span>
                  </div>
                )}
                {!trafficSpike && !cacheOptimized && (
                  <div className="p-3.5 rounded-lg bg-[#121316] border border-[#23252A] text-xs text-zinc-400 flex items-center gap-3">
                    <Info className="w-5 h-5 text-purple-400 flex-shrink-0" />
                    <span>Cluster operando de forma nominal sob regras rotineiras sem alteridade detectada.</span>
                  </div>
                )}
              </div>
            </div>

            {/* Interactive Telemetry Widget Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#1E2024] bg-[#0E0F11] overflow-hidden shadow-2xl relative">
                
                {/* Header row styling */}
                <div className="px-6 py-4 border-b border-[#1E2024] bg-[#0A0A0B]/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                      <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                    </div>
                    <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider ml-1">Edge Server Telemetry</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="p-1 rounded bg-[#16171B] text-zinc-400">
                      <Sliders className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest hidden sm:inline">LIVE POLLING</span>
                  </div>
                </div>

                {/* Grid performance indicators with state attachments */}
                <div className="p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#0F1013]/90">
                  
                  <div className="p-3.5 rounded-xl bg-[#141518]/80 border border-[#23252A] shadow-inner text-left">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">REQS / SEC</span>
                    <div className="flex items-baseline gap-1.5 mt-1.5">
                      <span className={`text-2xl font-bold font-mono transition-colors duration-200 ${trafficSpike ? 'text-orange-400' : 'text-purple-400'}`}>
                        {requestsPerSec}
                      </span>
                      <span className="text-[9px] text-zinc-500 font-mono">req/s</span>
                    </div>
                    <p className="text-[9px] font-mono text-zinc-600 mt-1">Média nominal: 250</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#141518]/80 border border-[#23252A] shadow-inner text-left">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">LATÊNCIA</span>
                    <div className="flex items-baseline gap-1.5 mt-1.5">
                      <span className={`text-2xl font-bold font-mono transition-colors duration-200 ${avgLatency > 18 ? 'text-red-400' : (avgLatency < 5 ? 'text-emerald-400' : 'text-blue-400')}`}>
                        {avgLatency}
                      </span>
                      <span className="text-[9px] text-zinc-500 font-mono">ms</span>
                    </div>
                    <p className="text-[9px] font-mono text-zinc-600 mt-1">Acordo SLA: &lt; 25ms</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#141518]/80 border border-[#23252A] shadow-inner text-left">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">CONTA CPU</span>
                    <div className="flex items-baseline gap-1.5 mt-1.5">
                      <span className={`text-2xl font-bold font-mono transition-colors duration-200 ${cpuUsage > 75 ? 'text-red-500 animate-pulse' : 'text-white'}`}>
                        {cpuUsage}%
                      </span>
                    </div>
                    <p className="text-[9px] font-mono text-zinc-600 mt-1">Autoscaling a 85%</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#141518]/80 border border-[#23252A] shadow-inner text-left">
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">MEMÓRIA</span>
                    <div className="flex items-baseline gap-1.5 mt-1.5">
                      <span className="text-2xl font-bold font-mono text-zinc-100">{memoryUsage}</span>
                      <span className="text-[9px] text-zinc-500 font-mono">GB</span>
                    </div>
                    <p className="text-[9px] font-mono text-zinc-600 mt-1">Limite do pod: 4GB</p>
                  </div>

                </div>

                {/* Simple Custom Interactive Canvas/SVG micro-graph based on states */}
                <div className="px-6 py-4 bg-[#0A0A0B]/90 border-t border-[#1E2024] relative h-36 flex flex-col justify-end">
                  <div className="absolute top-3 left-6">
                    <p className="text-[9px] font-mono text-zinc-500">GRÁFICO DA LINHA DE RENDIMENTO EM TEMPO REAL (MOCK)</p>
                  </div>
                  
                  {/* Glowing Graph Wave SVG representation */}
                  <div className="w-full h-20 relative overflow-hidden">
                    <svg viewBox="0 0 400 100" className="w-full h-full text-purple-500/20 overflow-visible" preserveAspectRatio="none">
                      <path 
                        d={
                          trafficSpike 
                            ? "M 0 80 Q 50 15, 100 85 T 200 10 T 300 90 T 400 20" 
                            : (cacheOptimized 
                              ? "M 0 50 Q 50 48, 100 52 T 200 49 T 300 50 T 400 51"
                              : "M 0 60 Q 50 40, 100 70 T 200 50 T 300 65 T 400 55")
                        } 
                        fill="none" 
                        stroke={cacheOptimized ? "#34D399" : (trafficSpike ? "#F97316" : "#A855F7")} 
                        strokeWidth="2" 
                        className="transition-all duration-1000 ease-in-out"
                      />
                      {/* Sub-glowing layer */}
                      <path 
                        d={
                          trafficSpike 
                            ? "M 0 80 Q 50 15, 100 85 T 200 10 T 300 90 T 400 20 L 400 100 L 0 100 Z" 
                            : (cacheOptimized 
                              ? "M 0 50 Q 50 48, 100 52 T 200 49 T 300 50 T 400 51 L 400 100 L 0 100 Z"
                              : "M 0 60 Q 50 40, 100 70 T 200 50 T 300 65 T 400 55 L 400 100 L 0 100 Z")
                        } 
                        fill={cacheOptimized ? "rgba(52, 211, 153, 0.05)" : (trafficSpike ? "rgba(249, 115, 22, 0.05)" : "rgba(168, 85, 247, 0.05)")} 
                        className="transition-all duration-1000 ease-in-out"
                      />
                    </svg>

                    {/* Laser point line tracking indicator */}
                    <div 
                      className={`absolute right-1 w-2 h-2 rounded-full transition-all duration-300 ${
                        cacheOptimized ? 'bg-emerald-400 shadow-lg shadow-emerald-400' : (trafficSpike ? 'bg-orange-400 shadow-lg shadow-orange-400' : 'bg-purple-500 shadow-lg shadow-purple-500')
                      }`} 
                      style={{ bottom: cacheOptimized ? '48%' : (trafficSpike ? '78%' : '42%') }}
                    />
                  </div>

                  <div className="flex justify-between items-center mt-2 border-t border-[#1E2024]/40 pt-1.5">
                    <span className="text-[10px] font-mono text-zinc-600">t-30s</span>
                    <span className="text-[10px] font-mono text-zinc-600">Status Ativo</span>
                    <span className="text-[10px] font-mono text-zinc-600">Agora</span>
                  </div>
                </div>

                {/* Dashboard bottom interactive switches */}
                <div className="px-6 py-5 bg-[#0C0D10] border-t border-[#1E2024] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    <span className="text-xs text-zinc-400 font-medium">Controles do Simulador de Produção:</span>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {/* Spike Toggle switchbutton */}
                    <button
                      onClick={toggleTrafficSpike}
                      className={`flex items-center gap-2.5 px-4 py-2 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all border ${
                        trafficSpike 
                          ? 'bg-orange-950/40 text-orange-400 border-orange-500/30 shadow-inner' 
                          : 'bg-[#141518] hover:bg-[#1C1D21] text-zinc-400 border-[#23252A]'
                      }`}
                    >
                      <Activity className={`w-3.5 h-3.5 ${trafficSpike ? 'animate-bounce' : ''}`} />
                      {trafficSpike ? 'Simular Redução' : 'FORÇAR TRÁFEGO'}
                    </button>

                    {/* Cache Opt Toggle button */}
                    <button
                      onClick={toggleCacheOptimized}
                      className={`flex items-center gap-2.5 px-4 py-2 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider transition-all border ${
                        cacheOptimized 
                          ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/30' 
                          : 'bg-[#141518] hover:bg-[#1C1D21] text-zinc-400 border-[#23252A]'
                      }`}
                    >
                      <Zap className={`w-3.5 h-3.5 ${cacheOptimized ? 'text-emerald-400' : ''}`} />
                      {cacheOptimized ? 'Desligar Cache' : 'ATIVAR OPTIMIZER'}
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* PORTFOLIO SHOWCASE */}
      <section id="portfolio" className="py-24 border-t border-[#1F2023]/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <span className="text-xs font-mono font-bold tracking-widest text-[#448CFF] uppercase block mb-3">CONTRATOS DE DESTAQUE</span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl text-white">Nossas Soluções em Produção</h2>
              <p className="text-zinc-400 mt-2 max-w-xl text-sm sm:text-base">
                Explore os ecossistemas digitais de alta confiabilidade que projetamos para parceiros exigentes.
              </p>
            </div>

            {/* Filter buttons layout */}
            <div className="flex flex-wrap gap-2">
              {(['Todos', 'Fintech', 'E-Commerce', 'Healthtech', 'IoT'] as const).map(filter => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all uppercase tracking-wider border ${
                    selectedFilter === filter 
                      ? 'bg-[#191D26] text-blue-400 border-blue-500/30 shadow-inner' 
                      : 'bg-[#0E0F11] hover:bg-[#15161A] text-zinc-500 border-[#1F2023]/60'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Portfolio Bento Grid Layout (with absolute direct image links) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={project.id}
                  className="group rounded-2xl border border-[#1E2024] bg-[#0E0F11]/60 hover:bg-[#141518]/80 overflow-hidden shadow-xl transition-all duration-300 relative flex flex-col justify-between"
                >
                  {/* High quality Image Container wrapping the direct url */}
                  <div className="relative w-full h-[240px] overflow-hidden bg-[#0F1012]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient shadow inside image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-[#0A0A0B]/20 pointer-events-none" />
                    
                    {/* Category overlay tags */}
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-2.5 py-1 text-[9px] font-mono uppercase tracking-widest font-extrabold rounded bg-[#030303]/90 text-white border border-[#1E2024]/60">
                        {project.category}
                      </span>
                      <span className="px-2.5 py-1 text-[9px] font-mono tracking-widest font-bold rounded bg-purple-500/25 border border-purple-400/30 text-purple-200">
                        {project.stats}
                      </span>
                    </div>

                    <button 
                      onClick={() => setSelectedProjectDetail(project)}
                      className="absolute bottom-4 right-4 p-2.5 rounded-full bg-black/80 text-white cursor-pointer hover:bg-purple-600 transition-colors pointer-events-auto"
                      title="Ver detalhes técnicos"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Description Box */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-zinc-500 block uppercase tracking-wider mb-1">CLIENTE: {project.client}</span>
                      <h3 className="font-display font-bold text-xl text-white group-hover:text-purple-400 transition-colors">{project.title}</h3>
                      <p className="text-zinc-400 text-xs sm:text-sm mt-2 leading-relaxed mb-4">{project.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#1F2023]/40">
                      {project.tech.map(techItem => (
                        <span key={techItem} className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-[#1E2024]/50 border border-[#23252B] text-zinc-400">
                          {techItem}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* PORTFOLIO PROJECT COMPREHENSIVE DETAIL DRAWER/MODAL */}
      <AnimatePresence>
        {selectedProjectDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProjectDetail(null)}
              className="absolute inset-0 bg-[#030303]/80 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              className="relative w-full max-w-2xl bg-[#0F1013] border border-[#23252A] rounded-2xl overflow-hidden shadow-2xl z-10"
            >
              <button 
                onClick={() => setSelectedProjectDetail(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-[#1D1E22] hover:bg-neutral-800 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Cover directly */}
              <div className="relative w-full h-[220px]">
                <Image
                  src={selectedProjectDetail.image}
                  alt={selectedProjectDetail.title}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1013] via-transparent" />
                <div className="absolute bottom-4 left-6">
                  <span className="text-[10px] font-mono text-purple-400 font-bold uppercase tracking-widest bg-purple-950/60 border border-purple-500/30 px-2 py-0.5 rounded">
                    {selectedProjectDetail.category}
                  </span>
                  <h3 className="text-2xl font-bold font-display text-white mt-1.5">{selectedProjectDetail.title}</h3>
                </div>
              </div>

              {/* Specs detailed panel */}
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">Visão Geral do Caso</h4>
                  <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed">
                    {selectedProjectDetail.description} É construído do zero sob as diretrizes estenográficas do ecossistema Next.js com foco em integridade patrimonial de APIs nativas.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-y border-[#1E2024]/80 py-4">
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">TELEMETRIA EM PICO</span>
                    <p className="text-sm font-mono text-emerald-400 font-bold mt-1">{selectedProjectDetail.stats}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">PARCEIRO INTEGRADOR</span>
                    <p className="text-sm text-zinc-300 font-semibold mt-1">{selectedProjectDetail.client}</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">Tecnologias Mobilizadas</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProjectDetail.tech.map(tech => (
                      <span key={tech} className="px-3 py-1 bg-[#1A1C21] border border-[#2B2D35] rounded-md text-xs font-mono text-zinc-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button 
                    onClick={() => setSelectedProjectDetail(null)}
                    className="px-5 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs uppercase font-mono transition-colors text-zinc-300"
                  >
                    Fechar
                  </button>
                  <button 
                    onClick={() => {
                      setContactForm(prev => ({
                        ...prev,
                        escopo: `Projeto focado em ${selectedProjectDetail.title}`,
                        mensagem: `Gostaria de saber mais sobre uma arquitetura similar a ${selectedProjectDetail.title} para nossa empresa.`
                      }));
                      setSelectedProjectDetail(null);
                      document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-xs font-bold uppercase transition-transform"
                  >
                    Cotar Estrutura Similar
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* TIERED LICENSING PLANS / PRICING */}
      <section id="precos" className="py-24 border-t border-[#1F2023]/60 bg-[#08080A]/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase mb-3">INVESTIMENTO PREVISÍVEL</h2>
            <h3 className="font-display font-bold text-3xl sm:text-5xl text-white">Nossos Planos de Engenharia</h3>
            <p className="text-zinc-400 mt-4 text-sm sm:text-base">
              Selecione o plano ideal para as necessidades operacionais de sua empresa em termos de redundância e largura de banda de computação.
            </p>

            {/* Toggle Monthly/Yearly */}
            <div className="inline-flex items-center gap-2 mt-8 p-1.5 rounded-xl bg-[#0F1012] border border-[#1E2024]">
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                  billingPeriod === 'monthly' ? 'bg-purple-600 text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Cobrança Mensal
              </button>
              <button
                onClick={() => setBillingPeriod('yearly')}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 ${
                  billingPeriod === 'yearly' ? 'bg-purple-600 text-white' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                Cobrança Anual
                <span className="px-1 text-[8px] bg-emerald-500/20 text-emerald-400 rounded-sm border border-emerald-500/20">-15%</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            
            {/* Plan 1 - Start */}
            <div className="rounded-2xl border border-[#1E2024] bg-[#0E0F11]/90 p-8 flex flex-col justify-between hover:border-zinc-750 transition-colors duration-300">
              <div>
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest font-semibold block">START DECK</span>
                <h3 className="text-2xl font-bold text-white mt-1.5">Core Setup</h3>
                <p className="text-zinc-500 text-xs mt-2">Excelente para startups e validação.</p>

                {/* Price Display */}
                <div className="mt-6 flex items-baseline gap-1.5 text-white">
                  <span className="text-4xl font-extrabold font-display">
                    ${billingPeriod === 'monthly' ? '299' : '254'}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">/ mês</span>
                </div>
                {billingPeriod === 'yearly' && (
                  <p className="text-[10px] text-emerald-400 font-mono mt-1">Cobrado anualmente (~$3,048 USD)</p>
                )}

                <ul className="mt-8 space-y-4">
                  {[
                    'Instância Integrada Dedicada',
                    'Até 50,000 req/hora',
                    'Acesso Compartilhado CDN',
                    'Suporte Técnico por E-mail',
                    'Certificado SSL e Proteção Base'
                  ].map(feature => (
                    <li key={feature} className="flex items-center gap-3 text-xs text-zinc-400">
                      <span className="p-0.5 rounded-full bg-zinc-800 text-zinc-400">
                        <Check className="w-3 h-3" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => handleSelectPricing('Core Setup')}
                  className="w-full py-3 px-4 rounded-lg bg-[#141518] hover:bg-[#1C1D21] border border-[#232529] text-xs uppercase tracking-wider font-bold text-white transition-colors"
                >
                  Selecionar Core
                </button>
              </div>
            </div>

            {/* Plan 2 - Pro (Popular Tier) */}
            <div className="rounded-2xl border-2 border-purple-500 bg-[#121316]/90 p-8 flex flex-col justify-between hover:border-purple-400 transition-colors duration-300 relative">
              <div className="absolute top-0 right-8 -translate-y-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-[10px] font-mono tracking-widest font-extrabold uppercase text-white border border-purple-400 shadow-md">
                Mais Solicitado
              </div>

              <div>
                <span className="text-xs font-mono text-purple-400 uppercase tracking-widest font-bold block">PRO LEVEL</span>
                <h3 className="text-2xl font-bold text-white mt-1.5">Business Pod</h3>
                <p className="text-zinc-400 text-xs mt-2">Para marcas globais que precisam de resiliência total.</p>

                {/* Price Display */}
                <div className="mt-6 flex items-baseline gap-1.5 text-white">
                  <span className="text-4xl font-extrabold font-display">
                    ${billingPeriod === 'monthly' ? '899' : '764'}
                  </span>
                  <span className="text-xs font-mono text-purple-400">/ mês</span>
                </div>
                {billingPeriod === 'yearly' && (
                  <p className="text-[10px] text-emerald-400 font-mono mt-1">Cobrado anualmente (~$9,168 USD)</p>
                )}

                <ul className="mt-8 space-y-4">
                  {[
                    'Clusters Redundantes (Multi-region)',
                    'Até 500,000 req/minuto',
                    'Optimizer CDN Avançado Dedicado',
                    'Suporte VIP via Slack (24/7)',
                    'Banco PostgreSQL Isolado',
                    'Telemetry Console Exclusivo'
                  ].map(feature => (
                    <li key={feature} className="flex items-center gap-3 text-xs text-zinc-300">
                      <span className="p-0.5 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30">
                        <Check className="w-3 h-3" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => handleSelectPricing('Business Pod (Pro)')}
                  className="w-full py-3.5 px-4 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-xs uppercase tracking-wider font-extrabold text-white transition-transform duration-300 shadow-lg shadow-purple-500/10"
                >
                  Selecionar Business Pod
                </button>
              </div>
            </div>

            {/* Plan 3 - Corporate */}
            <div className="rounded-2xl border border-[#1E2024] bg-[#0E0F11]/90 p-8 flex flex-col justify-between hover:border-zinc-750 transition-colors duration-300">
              <div>
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest font-semibold block">CUSTOM DECK</span>
                <h3 className="text-2xl font-bold text-white mt-1.5">Enterprise OS</h3>
                <p className="text-zinc-500 text-xs mt-2">Customização total com acordos SLA rígidos.</p>

                {/* Price Display */}
                <div className="mt-6 flex items-baseline gap-1.5 text-white">
                  <span className="text-3xl font-extrabold font-display">Personalizado</span>
                </div>
                <p className="text-[10px] text-zinc-500 font-mono mt-1">Contrato sob medida.</p>

                <ul className="mt-8 space-y-4">
                  {[
                    'Ambiente Físico Isolado',
                    'Requisições Ilimitadas de Banda',
                    'Acordo de SLA formal de 99.999%',
                    'Arquiteto de Soluções Dedicado',
                    'Monitoramento de Ataques DDoS Proativo',
                    'Análises de Código de Terceiros inclusas'
                  ].map(feature => (
                    <li key={feature} className="flex items-center gap-3 text-xs text-zinc-400">
                      <span className="p-0.5 rounded-full bg-zinc-800 text-zinc-400">
                        <Check className="w-3 h-3" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => handleSelectPricing('Enterprise (Custom)')}
                  className="w-full py-3 px-4 rounded-lg bg-[#141518] hover:bg-[#1C1D21] border border-[#232529] text-xs uppercase tracking-wider font-bold text-white transition-colors"
                >
                  Consultar Engenharia
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* DETAILED TESTIMONIALS SECTION */}
      <section id="opinioes" className="py-24 border-t border-[#1F2023]/60 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase block mb-3">VALORES COMPROVADOS</span>
            <h2 className="font-display font-medium text-3xl sm:text-5xl text-white">Opinião de Quem Opera Conosco</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            
            <div className="p-8 rounded-2xl bg-[#0E0F11]/60 border border-[#1E2024]/80 flex flex-col justify-between">
              <div>
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed italic">
                  &quot;Antes da IOS Tecnologia, nossas APIs tinham picos perigosos de latência durante campanhas de mídia globais. No novo ecossistema integrado da IOS Tecnologia na borda, respondemos todos os dados em menos de 15ms. Inestimável.&quot;
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3.5 pt-6 border-t border-[#1F2023]/45">
                <div className="w-10 h-10 rounded-full bg-purple-700/25 flex items-center justify-center font-display font-bold text-xs text-purple-300 border border-purple-500/20">
                  AM
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Alexandre de Mello</h4>
                  <p className="text-[10px] text-zinc-500 font-mono text-left">Diretor de Infraestrutura - NeoVault</p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-[#0E0F11]/60 border border-[#1E2024]/80 flex flex-col justify-between">
              <div>
                <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed italic">
                  &quot;Temos um painel complexo tridimensional que exige processamento intenso de dados moleculares. A engenharia headless instalada roda perfeitamente sem falhas e oferece navegação leve e fluida para cientistas internacionais.&quot;
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3.5 pt-6 border-t border-[#1F2023]/45">
                <div className="w-10 h-10 rounded-full bg-blue-700/25 flex items-center justify-center font-display font-bold text-xs text-blue-300 border border-blue-500/20">
                  SM
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Dr. Sarah Martins</h4>
                  <p className="text-[10px] text-zinc-500 font-mono text-left">VP de Pesquisa - BioNode Labs</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* MODERN FUNCTIONAL CONTACT INTAKE */}
      <section id="contato" className="py-24 border-t border-[#1F2023]/60 relative bg-[#090A0C]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
            
            <div className="lg:col-span-5 flex flex-col items-start justify-center gap-6">
              <span className="text-xs font-mono font-bold tracking-widest text-purple-400 uppercase">SOLICITAR CONSULTORIA DE SISTEMA</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">Vamos Iniciar a Sua Infraestrutura?</h2>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Quer você precise otimizar uma aplicação Next.js existente ou orquestrar bancos redundantes em instâncias de nuvem, estamos prontos para atuar.
              </p>

              <div className="space-y-4 pt-4 text-xs font-mono text-left">
                <div className="flex items-center gap-3">
                  <span className="p-1 rounded bg-[#131418] text-purple-400">
                    <Check className="w-4 h-4" />
                  </span>
                  <span className="text-zinc-300">Resumos técnicos em até 24 horas</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="p-1 rounded bg-[#131418] text-purple-400">
                    <Check className="w-4 h-4" />
                  </span>
                  <span className="text-zinc-300">Auditoria prévia inclusa no escopo inicial</span>
                </div>
              </div>
            </div>

            {/* Input Form Column */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-10 rounded-2xl border border-[#1F2023] bg-[#0E0F11]/90 shadow-xl relative">
                
                <h3 className="font-display font-bold text-xl text-white mb-6">Formulário de Engenharia de Sistemas</h3>
                
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block mb-1.5 align-left text-left">Seu Nome *</label>
                      <input 
                        type="text" 
                        required
                        value={contactForm.nome}
                        onChange={(e) => setContactForm({...contactForm, nome: e.target.value})}
                        placeholder="Ex: Carlos Albuquerque"
                        className="w-full bg-[#141518]/90 border border-[#23252A] rounded-lg px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block mb-1.5 align-left text-left">E-mail Corporativo *</label>
                      <input 
                        type="email" 
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                        placeholder="Ex: carlos@empresa.com"
                        className="w-full bg-[#141518]/90 border border-[#23252A] rounded-lg px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block mb-1.5 align-left text-left">Nome da Empresa</label>
                      <input 
                        type="text" 
                        value={contactForm.empresa}
                        onChange={(e) => setContactForm({...contactForm, empresa: e.target.value})}
                        placeholder="Ex: Nexus Core Ltd"
                        className="w-full bg-[#141518]/90 border border-[#23252A] rounded-lg px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block mb-1.5 align-left text-left">Plano de Interesse</label>
                      <select 
                        value={contactForm.planoInteresse}
                        onChange={(e) => setContactForm({...contactForm, planoInteresse: e.target.value})}
                        className="w-full bg-[#141518]/90 border border-[#23252A] rounded-lg px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                      >
                        <option value="Core Setup">Core Setup ($299/mo)</option>
                        <option value="Business Pod (Pro)">Business Pod ($899/mo)</option>
                        <option value="Enterprise (Custom)">Enterprise (Custom Plan)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block mb-1.5 align-left text-left">Escopo do Serviço</label>
                    <input 
                      type="text" 
                      value={contactForm.escopo}
                      onChange={(e) => setContactForm({...contactForm, escopo: e.target.value})}
                      placeholder="Ex: Construir um Core Banking ou Otimizar CDN"
                      className="w-full bg-[#141518]/90 border border-[#23252A] rounded-lg px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block mb-1.5 align-left text-left">Informações Complementares</label>
                    <textarea 
                      rows={4}
                      value={contactForm.mensagem}
                      onChange={(e) => setContactForm({...contactForm, mensagem: e.target.value})}
                      placeholder="Quais são as metas operacionais ou desafios de latência?"
                      className="w-full bg-[#141518]/90 border border-[#23252A] rounded-lg px-4 py-4 text-xs sm:text-sm text-white focus:outline-none focus:border-purple-500 transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 px-6 rounded-lg bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:via-indigo-500 hover:to-blue-500 font-extrabold text-xs uppercase tracking-wider text-white transition-all duration-300 shadow-md shadow-purple-500/15 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                          Processando...
                        </>
                      ) : (
                        <>
                          Transmitir Pedido de Escopo
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </form>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FOOTER GENERAL */}
      <footer id="footer" className="bg-[#050506] border-t border-[#1F2023]/60 py-16 text-zinc-500 text-xs text-center relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-left mb-12">
            <div>
              <span className="font-display text-lg font-bold tracking-widest text-white">
                IOS <span className="text-purple-500">TECNOLOGIA</span>
              </span>
              <p className="mt-4 text-zinc-400 leading-relaxed max-w-xs">
                Aplicações escaláveis e arquiteturas de banco de dados robustas para o novo milênio corporativo. Built for ultimate response depth.
              </p>
            </div>
            <div>
              <h4 className="text-xs uppercase font-mono tracking-widest font-bold text-white mb-4">SaaS e Soluções</h4>
              <ul className="space-y-2">
                <li><a href="#solucoes" className="hover:text-white transition-colors">Core Pod Setup</a></li>
                <li><a href="#solucoes" className="hover:text-white transition-colors">Bancos PostgreSQL Isolados</a></li>
                <li><a href="#solucoes" className="hover:text-white transition-colors">Middleware Edge Routing</a></li>
                <li><a href="#solucoes" className="hover:text-white transition-colors">Auditoria Zero-Trust</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase font-mono tracking-widest font-bold text-white mb-4">Telemetria & SLAs</h4>
              <ul className="space-y-2">
                <li><a href="#telemetry" className="hover:text-white transition-colors">Console de Rede Integrada</a></li>
                <li><a href="#telemetry" className="hover:text-white transition-colors">Optimizer de Cache CDN</a></li>
                <li><a href="#telemetry" className="hover:text-white transition-colors">Uptime 99.999% SLA</a></li>
                <li><a href="#telemetry" className="hover:text-white transition-colors">Análise de DDoS Ativa</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase font-mono tracking-widest font-bold text-white mb-4">Corporativo</h4>
              <ul className="space-y-2">
                <li><a href="#portfolio" className="hover:text-white transition-colors">Portfólio de Casos</a></li>
                <li><a href="#precos" className="hover:text-white transition-colors">Tabela de Preços</a></li>
                <li><a href="#contato" className="hover:text-white transition-colors">Início de Escopo</a></li>
                <li><a href="#contato" className="hover:text-white transition-colors">Arquiteto Credenciado</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-10 border-t border-[#1E2024]/60">
            <p>&copy; {new Date().getFullYear()} IOS TECNOLOGIA. Todos os direitos reservados. Projetado para máxima confiabilidade.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-white transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-white transition-colors font-mono uppercase text-[10px] text-purple-400">STATUS: OPERACIONAL Nominais</a>
            </div>
          </div>

        </div>
      </footer>

      {/* FORM SUBMIT SUCCESS OVERLAY DIALOG */}
      <AnimatePresence>
        {submitSuccess && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={resetSuccessState}
              className="absolute inset-0 bg-[#030303]/90 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              className="relative w-full max-w-md bg-[#0F1013] border border-emerald-500/30 rounded-2xl p-8 text-center shadow-2xl z-10"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8" />
              </div>
              
              <h3 className="font-display font-extrabold text-2xl text-white">Transmissão Concluída!</h3>
              <p className="text-zinc-400 text-xs sm:text-sm mt-3 leading-relaxed">
                Suas informações de escopo para o plano <strong className="text-emerald-400">{contactForm.planoInteresse}</strong> foram compiladas com sucesso em nosso nó central. Um arquiteto de soluções entrará em contato em poucas horas.
              </p>

              {/* Display submitted scope summery */}
              <div className="mt-5 p-3 rounded-lg bg-[#141518] text-xs font-mono text-zinc-500 text-left border border-zinc-800">
                <p><span className="text-zinc-400">Nome:</span> {contactForm.nome}</p>
                <p><span className="text-zinc-400">E-mail:</span> {contactForm.email}</p>
                <p className="truncate"><span className="text-zinc-400">Escopo:</span> {contactForm.escopo}</p>
              </div>

              <div className="mt-8">
                <button
                  onClick={resetSuccessState}
                  className="w-full py-3.5 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-xs text-black font-extrabold uppercase tracking-wider transition-all shadow-md shadow-emerald-500/10"
                >
                  Confirmar e Retornar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
