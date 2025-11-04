import { motion } from "motion/react";
import { Calendar, Clock, MapPin, ArrowRight, Sparkles, Users, Award, Zap, TrendingUp, Building2 } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeroProps {
  onRSVPClick: () => void;
  onDownloadClick: () => void;
}

export function Hero({ onRSVPClick, onDownloadClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback 
          src="https://images.unsplash.com/photo-1592698765727-387c9464cd7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBiYW5raW5nJTIwbWVldGluZ3xlbnwxfHx8fDE3NjIyNjMwOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Banking and Finance - FinX Conclave"
          className="w-full h-full object-cover"
        />
        
        {/* Premium Multi-layer Gradient Overlay */}
        <div className="absolute inset-0" style={{ 
          background: `
            linear-gradient(135deg, 
              rgba(0, 20, 40, 0.95) 0%, 
              rgba(10, 35, 66, 0.88) 25%,
              rgba(15, 52, 96, 0.82) 50%,
              rgba(8, 47, 73, 0.85) 75%,
              rgba(0, 30, 60, 0.92) 100%
            )
          `
        }} />
        
        {/* Subtle Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />

        {/* Premium Gradient Accent Top */}
        <div 
          className="absolute inset-x-0 top-0 h-96"
          style={{
            background: 'linear-gradient(180deg, rgba(47, 160, 68, 0.15) 0%, transparent 100%)'
          }}
        />
      </div>

      {/* Animated geometric accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Enhanced Floating particles with finance colors */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{ 
              width: i % 3 === 0 ? '3px' : '2px',
              height: i % 3 === 0 ? '3px' : '2px',
              backgroundColor: i % 3 === 0 ? '#FFD700' : i % 3 === 1 ? 'var(--green)' : '#60A5FA',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.4
            }}
            animate={{
              y: [0, -40, 0],
              opacity: [0.2, 0.7, 0.2],
              scale: [1, 1.8, 1]
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}

        {/* Premium gradient orbs */}
        <motion.div 
          className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full blur-3xl"
          style={{ 
            background: 'radial-gradient(circle, rgba(47, 160, 68, 0.25) 0%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 60, 0],
            y: [0, 40, 0]
          }}
          transition={{ duration: 25, repeat: Infinity }}
        />

        <motion.div 
          className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{ 
            background: 'radial-gradient(circle, rgba(96, 165, 250, 0.2) 0%, transparent 70%)'
          }}
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -40, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />

        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.03) 50%, transparent 100%)',
          }}
          animate={{
            x: ['-100%', '200%']
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'linear'
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-8 md:py-16 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl mx-auto text-center">
            {/* Premium Animated Badge */}
            <motion.div 
              className="inline-flex items-center gap-2 md:gap-3 px-5 md:px-7 py-2.5 md:py-3.5 rounded-full backdrop-blur-xl border-2 relative overflow-hidden group cursor-pointer mb-6 md:mb-8"
              style={{ 
                backgroundColor: 'rgba(47, 160, 68, 0.12)',
                borderColor: 'rgba(47, 160, 68, 0.4)',
                boxShadow: '0 8px 32px rgba(47, 160, 68, 0.25), inset 0 1px 1px rgba(255, 255, 255, 0.1)'
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.05, borderColor: 'rgba(47, 160, 68, 0.6)' }}
            >
              <motion.div
                className="absolute inset-0"
                style={{ 
                  background: 'linear-gradient(90deg, transparent 0%, rgba(47, 160, 68, 0.25) 50%, transparent 100%)'
                }}
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              />
              <Building2 className="w-4 md:w-5 h-4 md:h-5" style={{ color: 'var(--green)' }} />
              <span className="relative flex h-2 md:h-3 w-2 md:w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: 'var(--green)' }}></span>
                <span className="relative inline-flex rounded-full h-2 md:h-3 w-2 md:w-3" style={{ backgroundColor: 'var(--green)' }}></span>
              </span>
              <span className="text-xs md:text-sm tracking-wide" style={{ color: 'var(--green)', fontFamily: 'var(--font-heading)', fontWeight: '700' }}>
                JANUARY 07, 2026 • COIMBATORE
              </span>
            </motion.div>

            {/* Main Headline with Enhanced Typography */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mb-6 md:mb-8"
            >
              <h1 
                className="leading-tight mb-4 md:mb-6"
                style={{ 
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.5rem, 10vw, 7rem)',
                  color: 'white',
                  lineHeight: '1.05',
                  fontWeight: '800',
                  letterSpacing: '-0.04em',
                  textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
                }}
              >
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  FinX Conclave
                </motion.span>
                <br/>
                <motion.span 
                  style={{ 
                    background: 'linear-gradient(135deg, #FFD700 0%, var(--green) 30%, #34d058 60%, #4ade80 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    position: 'relative',
                    display: 'inline-block'
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  & Awards 2026
                </motion.span>
              </h1>

              <motion.p 
                className="text-lg md:text-2xl lg:text-3xl mb-4 md:mb-5"
                style={{ 
                  fontFamily: 'var(--font-heading)',
                  color: 'rgba(255, 255, 255, 0.95)',
                  fontWeight: '600',
                  letterSpacing: '0.01em'
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
              >
                Bank – NBFC – Channel Partners
              </motion.p>

              <motion.div
                className="flex items-center justify-center gap-2 md:gap-3 mb-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.1 }}
              >
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ 
                      rotate: [0, 15, -15, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1
                    }}
                  >
                    <TrendingUp className="w-5 md:w-7 h-5 md:h-7 flex-shrink-0" style={{ color: '#FFD700' }} />
                  </motion.div>
                </div>
                <p 
                  className="text-base md:text-xl lg:text-2xl italic"
                  style={{ 
                    color: 'var(--green)',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: '600',
                    textShadow: '0 2px 10px rgba(47, 160, 68, 0.5)'
                  }}
                >
                  "Collaborate. Connect. Create Growth."
                </p>
              </motion.div>
            </motion.div>

            {/* Enhanced Stats with Premium Styling */}
            <motion.div 
              className="grid grid-cols-3 gap-3 md:gap-5 max-w-2xl mx-auto mb-8 md:mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.8 }}
            >
              {[
                { icon: Users, value: "500+", label: "Attendees", color: "#60A5FA" },
                { icon: Award, value: "15+", label: "Awards", color: "#FFD700" },
                { icon: TrendingUp, value: "50+", label: "Speakers", color: "var(--green)" }
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    className="backdrop-blur-xl rounded-2xl p-4 md:p-5 border-2 relative overflow-hidden group"
                    style={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.06)',
                      borderColor: 'rgba(255, 255, 255, 0.15)',
                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.1)'
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ 
                      scale: 1.08,
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      borderColor: stat.color,
                      boxShadow: `0 12px 40px ${stat.color}40, inset 0 1px 1px rgba(255, 255, 255, 0.2)`
                    }}
                    transition={{ delay: 1.4 + index * 0.1 }}
                  >
                    {/* Animated background gradient */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100"
                      style={{
                        background: `linear-gradient(135deg, ${stat.color}10 0%, transparent 100%)`
                      }}
                      transition={{ duration: 0.3 }}
                    />
                    
                    <Icon className="w-6 md:w-7 h-6 md:h-7 mb-2 md:mb-3 mx-auto relative z-10" style={{ color: stat.color }} />
                    <div className="text-2xl md:text-4xl mb-1 relative z-10" style={{ 
                      color: 'white', 
                      fontFamily: 'var(--font-heading)', 
                      fontWeight: '800',
                      textShadow: `0 2px 10px ${stat.color}60`
                    }}>
                      {stat.value}
                    </div>
                    <div className="text-xs md:text-sm relative z-10" style={{ 
                      color: 'rgba(255, 255, 255, 0.75)',
                      fontWeight: '500'
                    }}>
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Enhanced Event Details Cards */}
            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 mb-8 md:mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
            >
              {[
                { icon: Calendar, label: "January 07, 2026", color: "#60A5FA" },
                { icon: MapPin, label: "Coimbatore", color: "var(--green)" }
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={index}
                    className="backdrop-blur-xl rounded-2xl p-4 md:p-5 border-2 group"
                    style={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      borderColor: 'rgba(255, 255, 255, 0.2)',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.2)'
                    }}
                    whileHover={{ 
                      scale: 1.05,
                      backgroundColor: 'rgba(255, 255, 255, 0.12)',
                      borderColor: item.color,
                      boxShadow: `0 12px 32px ${item.color}40`
                    }}
                  >
                    <div className="flex items-center gap-3 md:gap-4">
                      <motion.div 
                        className="w-10 md:w-12 h-10 md:h-12 rounded-xl flex items-center justify-center flex-shrink-0 relative overflow-hidden"
                        style={{ 
                          backgroundColor: item.color,
                          boxShadow: `0 4px 16px ${item.color}60`
                        }}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <Icon className="w-5 md:w-6 h-5 md:h-6 text-white relative z-10" />
                      </motion.div>
                      <span className="text-sm md:text-base text-white" style={{ 
                        fontFamily: 'var(--font-heading)', 
                        fontWeight: '700',
                        letterSpacing: '0.01em'
                      }}>
                        {item.label}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Premium CTAs */}
            <motion.div 
              className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7, duration: 0.8 }}
            >
              <motion.div 
                whileHover={{ scale: 1.05, y: -3 }} 
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  onClick={onRSVPClick}
                  className="gap-2 md:gap-3 px-8 md:px-10 py-6 md:py-8 text-base md:text-lg relative overflow-hidden group w-full sm:w-auto"
                  style={{ 
                    background: 'linear-gradient(135deg, var(--green) 0%, #34d058 50%, #2ea043 100%)',
                    color: 'white',
                    borderRadius: '14px',
                    boxShadow: '0 20px 60px rgba(47, 160, 68, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.1) inset',
                    border: 'none'
                  }}
                >
                  <motion.div
                    className="absolute inset-0"
                    style={{ 
                      background: 'linear-gradient(135deg, #34d058 0%, var(--green) 50%, #1a7f37 100%)'
                    }}
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  />
                  
                  {/* Shimmer effect */}
                  <motion.div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.3) 50%, transparent 100%)',
                    }}
                    animate={{
                      x: ['-200%', '200%']
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1
                    }}
                  />
                  
                  <Sparkles className="w-5 md:w-6 h-5 md:h-6 relative z-10" />
                  <span className="relative z-10" style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', letterSpacing: '0.02em' }}>
                    Register Now
                  </span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="relative z-10"
                  >
                    <ArrowRight className="w-5 md:w-6 h-5 md:h-6" />
                  </motion.div>
                </Button>
              </motion.div>
              
              <motion.div 
                whileHover={{ scale: 1.05, y: -3 }} 
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto"
              >
                <Button
                  size="lg"
                  variant="outline"
                  onClick={onDownloadClick}
                  className="gap-2 md:gap-3 px-8 md:px-10 py-6 md:py-8 text-base md:text-lg backdrop-blur-xl relative overflow-hidden group w-full sm:w-auto"
                  style={{ 
                    borderColor: 'rgba(255, 255, 255, 0.4)',
                    borderWidth: '2px',
                    color: 'white',
                    borderRadius: '14px',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 1px rgba(255, 255, 255, 0.1)'
                  }}
                >
                  <motion.div
                    className="absolute inset-0"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)' }}
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  />
                  <span className="relative z-10" style={{ fontFamily: 'var(--font-heading)', fontWeight: '700', letterSpacing: '0.02em' }}>
                    Download Brochure
                  </span>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Enhanced Animated scroll indicator */}
      <motion.div 
        className="absolute bottom-6 md:bottom-10 left-1/2 transform -translate-x-1/2 hidden md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 12, 0] }}
        transition={{ delay: 2, y: { duration: 2.5, repeat: Infinity } }}
      >
        <div className="flex flex-col items-center gap-2">
          <p className="text-xs md:text-sm text-white/70 tracking-wide" style={{ fontFamily: 'var(--font-heading)', fontWeight: '500' }}>
            Scroll to explore
          </p>
          <div 
            className="w-6 md:w-7 h-10 md:h-12 border-2 rounded-full p-1.5"
            style={{ 
              borderColor: 'rgba(255, 255, 255, 0.4)',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)'
            }}
          >
            <motion.div 
              className="w-2 h-2 rounded-full mx-auto"
              style={{ backgroundColor: 'var(--green)' }}
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
