import { useRef } from "react"
import { motion, useScroll, useTransform, useSpring } from "framer-motion"
import { ArrowRight, ChevronRight, Sparkles, ChevronDown } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "../ui/button"
import { TiltCard } from "../ui/TiltCard"
import { HeroBackground } from "../3d/HeroBackground"

export function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  
  // Parallax scroll effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  // Smooth out the scroll progress for floating elements
  const smoothY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })
  
  // Parallax transforms based on scroll (will-change ensures hardware acceleration)
  const textY = useTransform(smoothY, [0, 1], ["0%", "80%"])
  const opacity = useTransform(smoothY, [0, 0.8], [1, 0])
  const heroObjectY = useTransform(smoothY, [0, 1], ["0%", "-30%"])
  const heroObjectRotateX = useTransform(smoothY, [0, 1], ["0deg", "12deg"])

  return (
    <section ref={containerRef} className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden perspective-[2000px] min-h-screen flex items-center justify-center">
      {/* ThreeJS Background Layer */}
      <HeroBackground />

      {/* CSS Fallback/Base Background layer for mobile optimization */}
      <div className="absolute inset-0 -z-10 bg-background pointer-events-none">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] opacity-40" />
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-secondary/30 rounded-full blur-[100px] opacity-40" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)] z-[-1]" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative text-center w-full z-10 flex flex-col items-center">
        <motion.div
          style={{ y: textY, opacity, willChange: "transform, opacity" }}
          className="flex flex-col items-center relative z-20 w-full mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, type: "spring" }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/80 backdrop-blur-md border border-border text-sm font-medium mb-8 shadow-sm hover:bg-secondary transition-colors cursor-pointer"
          >
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Introducing NovaSaaS 4.0</span>
            <div className="w-px h-4 bg-border mx-1" />
            <Link to="/register" className="flex items-center text-primary font-semibold hover:underline">
              Experience the 3D Engine <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight max-w-5xl mx-auto mb-6 bg-clip-text text-transparent bg-gradient-to-br from-foreground via-foreground/90 to-muted-foreground drop-shadow-sm"
          >
            Intelligence that drives your business forward
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground/90 max-w-2xl mx-auto mb-10 leading-relaxed font-medium backdrop-blur-[2px]"
          >
            The all-in-one analytics platform powered by advanced AI. Uncover insights, predict trends, and outpace the competition with zero configuration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full"
          >
            <Link to="/register" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base shadow-xl shadow-primary/20 rounded-xl">
                Start free trial <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href="#features" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base bg-background/50 backdrop-blur-xl rounded-xl border-border/50 hover:bg-secondary/30">
                Explore platform
              </Button>
            </a>
          </motion.div>
        </motion.div>

        {/* 3D Dashboard Mockup layer */}
        <motion.div
          initial={{ opacity: 0, y: 150, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.2, type: "spring", bounce: 0.4, delay: 0.2 }}
          style={{ y: heroObjectY, rotateX: heroObjectRotateX, transformStyle: "preserve-3d", willChange: "transform" }}
          className="relative mx-auto max-w-5xl z-10 perspective-[2000px] w-full"
        >
          <TiltCard className="rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] border border-primary/20 bg-card/40 backdrop-blur-2xl p-2 md:p-4 perspective-[2000px]">
             {/* The Dashboard Interface Simulation */}
            <div className="rounded-xl overflow-hidden bg-background/80 border border-border/20 aspect-[16/9] relative perspective-[2000px] shadow-inner">
               {/* 3D Floating Elements inside the Dashboard */}
               <motion.div 
                 animate={{ y: [0, -10, 0] }} 
                 transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                 className="absolute top-[10%] left-[5%] w-[30%] h-[35%] bg-card rounded-lg border border-border shadow-xl p-4 flex flex-col z-20 backdrop-blur-md"
               >
                 <div className="h-3 w-1/2 bg-muted-foreground/30 rounded mb-4" />
                 <div className="flex-1 w-full flex items-end gap-1">
                   {[30, 50, 20, 70, 40, 90, 60, 100].map((h, i) => (
                     <div key={i} className="flex-1 bg-primary/80 rounded-t" style={{ height: `${h}%` }} />
                   ))}
                 </div>
               </motion.div>
               
               <motion.div 
                 animate={{ y: [0, 15, 0] }} 
                 transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                 className="absolute bottom-[10%] right-[5%] w-[45%] h-[40%] bg-card rounded-lg border border-border shadow-2xl p-4 z-30 backdrop-blur-md"
               >
                 <div className="flex items-center justify-between mb-4">
                   <div className="h-3 w-1/3 bg-muted-foreground/30 rounded" />
                   <div className="h-4 w-12 bg-emerald-500/20 text-emerald-500 rounded-full text-[8px] flex items-center justify-center font-bold">+24%</div>
                 </div>
                 <div className="w-full h-full relative">
                   <svg viewBox="0 0 100 50" className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                     <path d="M0,50 C20,50 30,10 50,30 C70,50 80,5 100,20 L100,50 L0,50 Z" fill="url(#gradient)" className="opacity-20" />
                     <path d="M0,50 C20,50 30,10 50,30 C70,50 80,5 100,20" fill="none" stroke="currentColor" strokeWidth="2" className="text-primary drop-shadow-[0_0_8px_rgba(var(--primary),0.5)]" />
                     <defs>
                       <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                         <stop offset="0%" stopColor="currentColor" className="text-primary" />
                         <stop offset="100%" stopColor="transparent" />
                       </linearGradient>
                     </defs>
                   </svg>
                 </div>
               </motion.div>

               <motion.div 
                 animate={{ y: [0, -8, 0], x: [0, 5, 0] }} 
                 transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 2 }}
                 className="absolute top-[20%] right-[30%] w-[15%] h-[20%] bg-card rounded-lg border border-border shadow-lg p-3 flex flex-col items-center justify-center z-20 backdrop-blur-md"
               >
                 <div className="h-8 w-8 rounded-full bg-primary/20 mb-2 flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-primary" />
                 </div>
                 <div className="h-2 w-3/4 bg-muted-foreground/30 rounded mb-1" />
                 <div className="h-2 w-1/2 bg-muted-foreground/20 rounded" />
               </motion.div>

               <div className="absolute inset-x-0 bottom-0 top-[20%] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:2rem_2rem] border-t border-border/20 z-0 opacity-50" />
            </div>
          </TiltCard>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1.5, duration: 1 }}
           className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-50 hover:text-primary transition-colors text-muted-foreground"
        >
          <span className="text-xs uppercase tracking-widest font-semibold">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <ChevronDown className="h-5 w-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
