'use client';

import { useState, useRef, useEffect } from 'react';
import { FileText, FileEdit, Check, Sparkles, Loader2 } from 'lucide-react';
import { WeatherData, ForecastData } from '../types/weather';
import { generatePDFReport, generateDOCXReport } from '../services/reportGenerator';

interface ReportExportProps {
  weatherData: WeatherData;
  forecastData: ForecastData | null;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  color: string;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
}

export default function ReportExport({ weatherData, forecastData }: ReportExportProps) {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isGeneratingDOCX, setIsGeneratingDOCX] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  const handlePDFExport = async () => {
    if (isGeneratingPDF || isGeneratingDOCX) return;
    setIsGeneratingPDF(true);
    
    // Simulate compilation delay for high-performance interactive feedback
    setTimeout(() => {
      try {
        generatePDFReport(weatherData);
        setIsGeneratingPDF(false);
        setShowCelebration(true);
        setTimeout(() => setShowCelebration(false), 3000);
      } catch (err) {
        console.error('Failed to export PDF:', err);
        setIsGeneratingPDF(false);
      }
    }, 850);
  };

  const handleDOCXExport = async () => {
    if (isGeneratingPDF || isGeneratingDOCX) return;
    setIsGeneratingDOCX(true);

    // Simulate compilation delay for high-performance interactive feedback
    setTimeout(async () => {
      try {
        await generateDOCXReport(weatherData);
        setIsGeneratingDOCX(false);
        setShowCelebration(true);
        setTimeout(() => setShowCelebration(false), 3000);
      } catch (err) {
        console.error('Failed to export DOCX:', err);
        setIsGeneratingDOCX(false);
      }
    }, 850);
  };

  useEffect(() => {
    if (!showCelebration) {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#4F7CFF', '#7C5CFF', '#5EEAD4', '#FFB457', '#ec4899', '#38bdf8'];
    const particles: Particle[] = [];

    for (let i = 0; i < 100; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height * 0.85,
        size: Math.random() * 5 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedX: (Math.random() - 0.5) * 16,
        speedY: (Math.random() * -15) - 5,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        opacity: 1
      });
    }

    particlesRef.current = particles;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const activeParticles = particlesRef.current;

      for (let i = activeParticles.length - 1; i >= 0; i--) {
        const p = activeParticles[i];
        p.x += p.speedX;
        p.y += p.speedY;
        p.speedY += 0.35;
        p.speedX *= 0.98;
        p.rotation += p.rotationSpeed;
        p.opacity -= 0.015;

        if (p.opacity <= 0) {
          activeParticles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }

      if (activeParticles.length > 0) {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    animate();

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [showCelebration]);

  return (
    <>
      <div 
        className="glass-panel p-8 border border-white/10 dark:border-white/8 w-full relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8 rounded-[32px] shadow-lg shadow-black/20 animate-fade-in transition-all duration-300 hover:translate-y-[-2px] hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.55)]"
        style={{ background: 'rgba(15, 23, 42, 0.72)' }}
      >
        {/* Decorative background glow for container */}
        <div className="absolute top-0 left-0 w-36 h-36 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-36 h-36 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>

        {/* Left Side Label & Icon */}
        <div className="flex flex-col sm:flex-row items-start gap-5 w-full lg:w-auto z-10">
          <div className="p-3.5 bg-gradient-to-tr from-indigo-500/15 to-purple-500/15 border border-indigo-500/30 text-indigo-300 rounded-[20px] shadow-sm flex-shrink-0 flex items-center justify-center">
            <Sparkles className="h-6 w-6 text-indigo-400 dark:text-indigo-300 animate-pulse" />
          </div>
          <div className="flex flex-col text-left">
            <h4 className="text-lg md:text-xl font-semibold text-white tracking-tight select-none">
              Export Meteorological Travel Reports
            </h4>
            <p className="text-xs md:text-sm text-white/80 font-normal mt-1 leading-relaxed max-w-xl select-none">
              Generate premium PDF and DOCX weather reports with real-time meteorological insights, travel conditions, coordinates, and climate summaries.
            </p>
          </div>
        </div>

        {/* Dual Export Buttons Section */}
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto z-10 flex-shrink-0 items-center justify-center">
          {/* Download PDF button */}
          <button
            type="button"
            onClick={handlePDFExport}
            disabled={isGeneratingPDF || isGeneratingDOCX}
            className="w-full sm:w-auto h-[52px] px-8 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-sm transition-all duration-300 cursor-pointer disabled:opacity-75 flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg hover:shadow-indigo-500/25 hover:scale-[1.03] active:scale-[0.97] border border-white/10"
          >
            {isGeneratingPDF ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-white" />
                <span>Compiling PDF...</span>
              </>
            ) : showCelebration ? (
              <>
                <Check className="h-4 w-4 text-emerald-300 animate-bounce" />
                <span>Report Compiled!</span>
              </>
            ) : (
              <>
                <FileText className="h-4 w-4" />
                <span>Download PDF Report</span>
              </>
            )}
          </button>

          {/* Download DOCX button */}
          <button
            type="button"
            onClick={handleDOCXExport}
            disabled={isGeneratingPDF || isGeneratingDOCX}
            className="w-full sm:w-auto h-[52px] px-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm transition-all duration-300 cursor-pointer disabled:opacity-75 flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg hover:shadow-cyan-500/25 hover:scale-[1.03] active:scale-[0.97] border border-white/10"
          >
            {isGeneratingDOCX ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin text-white" />
                <span>Generating DOCX...</span>
              </>
            ) : showCelebration ? (
              <>
                <Check className="h-4 w-4 text-emerald-300 animate-bounce" />
                <span>Report Compiled!</span>
              </>
            ) : (
              <>
                <FileEdit className="h-4 w-4" />
                <span>Download DOCX Report</span>
              </>
            )}
          </button>
        </div>
      </div>

      {showCelebration && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-50 w-full h-full"
        />
      )}
    </>
  );
}
