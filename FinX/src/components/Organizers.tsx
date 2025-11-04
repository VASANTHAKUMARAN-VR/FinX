import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Building2, Users, Award, Handshake } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Organizers() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const organizers = [
    {
      name: "MaxDSA.com",
      role: "Powered By",
      description: "Leading Business Services Platform",
      logo: "https://images.unsplash.com/photo-1707075891545-41b982930351?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjB0ZWNobm9sb2d5JTIwY29tcGFueXxlbnwxfHx8fDE3NjIyNTA1ODB8MA&ixlib=rb-4.1.0&q=80&w=400",
      icon: Building2,
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      name: "BankNbfc.com",
      role: "Co-Organizer",
      description: "Financial Services Network",
      logo: "https://images.unsplash.com/photo-1760555960699-dc19c4104301?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5raW5nJTIwaW5zdGl0dXRpb258ZW58MXx8fHwxNzYyMjUwNTgwfDA&ixlib=rb-4.1.0&q=80&w=400",
      icon: Handshake,
      gradient: "from-green-500 to-emerald-500"
    },
    {
      name: "Banker's Welfare Association",
      role: "Association Partner",
      description: "Banking Community Network",
      logo: "https://images.unsplash.com/photo-1698047682091-782b1e5c6536?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBwYXJ0bmVyc2hpcHxlbnwxfHx8fDE3NjIxNDcwNTV8MA&ixlib=rb-4.1.0&q=80&w=400",
      icon: Users,
      gradient: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <section ref={ref} className="py-16 md:py-24 relative overflow-hidden" style={{ 
      background: 'linear-gradient(180deg, white 0%, rgba(4, 42, 82, 0.02) 100%)'
    }}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-20 right-20 w-64 h-64 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: 'var(--green)' }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-20 left-20 w-64 h-64 rounded-full opacity-10 blur-3xl"
          style={{ backgroundColor: 'var(--navy)' }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.1, 0.2]
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-6 backdrop-blur-md"
            style={{ 
              backgroundColor: 'rgba(47, 160, 68, 0.1)',
              border: '1px solid rgba(47, 160, 68, 0.2)'
            }}
            whileHover={{ scale: 1.05 }}
          >
            <Award className="w-5 h-5" style={{ color: 'var(--green)' }} />
            <span style={{ color: 'var(--green)', fontFamily: 'var(--font-heading)', fontWeight: '700' }}>
              Event Organizers
            </span>
          </motion.div>
          
          <h2 
            className="mb-4 md:mb-6"
            style={{ 
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 5vw, 3rem)',
              color: 'var(--navy)',
              fontWeight: '700',
              lineHeight: '1.2'
            }}
          >
            Organized By
          </h2>
          
          <p 
            className="text-lg md:text-xl max-w-3xl mx-auto"
            style={{ color: 'var(--dark-text)', opacity: 0.8 }}
          >
            Bringing together industry leaders and innovators
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {organizers.map((org, index) => {
            const Icon = org.icon;
            return (
              <motion.div
                key={index}
                className="group relative"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <motion.div
                  className="relative h-full backdrop-blur-sm rounded-3xl p-6 md:p-8 border-2 overflow-hidden"
                  style={{ 
                    backgroundColor: 'white',
                    borderColor: 'rgba(4, 42, 82, 0.1)'
                  }}
                  whileHover={{ 
                    y: -10,
                    scale: 1.03,
                    borderColor: 'var(--green)',
                    boxShadow: '0 20px 60px rgba(47, 160, 68, 0.15)'
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Hover gradient overlay */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100"
                    style={{ 
                      background: `linear-gradient(135deg, rgba(47, 160, 68, 0.05) 0%, rgba(4, 42, 82, 0.05) 100%)`
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  <div className="relative z-10 flex flex-col items-center text-center">
                    {/* Logo/Icon */}
                    <motion.div
                      className="relative mb-6"
                      whileHover={{ scale: 1.05, rotate: [0, -5, 5, -5, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <div 
                        className="w-24 h-24 md:w-28 md:h-28 rounded-2xl overflow-hidden border-4 border-white shadow-xl relative"
                      >
                        <ImageWithFallback
                          src={org.logo}
                          alt={org.name}
                          className="w-full h-full object-cover"
                        />
                        <div 
                          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity"
                          style={{ backgroundColor: 'var(--green)' }}
                        />
                      </div>
                      {/* Decorative icon badge */}
                      <motion.div
                        className={`absolute -bottom-2 -right-2 w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${org.gradient} shadow-lg`}
                        animate={{ 
                          rotate: [0, 360],
                        }}
                        transition={{ 
                          duration: 20,
                          repeat: Infinity,
                          ease: 'linear'
                        }}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </motion.div>
                    </motion.div>

                    {/* Role Badge */}
                    <motion.div
                      className="inline-block px-4 py-2 rounded-full mb-4 text-sm"
                      style={{ 
                        backgroundColor: 'rgba(47, 160, 68, 0.1)',
                        color: 'var(--green)',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: '700'
                      }}
                      whileHover={{ scale: 1.05 }}
                    >
                      {org.role}
                    </motion.div>

                    {/* Name */}
                    <h3 
                      className="mb-3"
                      style={{ 
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(1.25rem, 3vw, 1.5rem)',
                        color: 'var(--navy)',
                        fontWeight: '700'
                      }}
                    >
                      {org.name}
                    </h3>

                    {/* Description */}
                    <p 
                      className="text-sm md:text-base"
                      style={{ color: 'var(--dark-text)', opacity: 0.7 }}
                    >
                      {org.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Partnership Message */}
        <motion.div
          className="mt-12 md:mt-16 text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <div 
            className="p-6 md:p-8 rounded-2xl backdrop-blur-md"
            style={{ 
              backgroundColor: 'rgba(4, 42, 82, 0.03)',
              border: '1px solid rgba(4, 42, 82, 0.1)'
            }}
          >
            <p className="text-base md:text-lg mb-3" style={{ color: 'var(--navy)' }}>
              <strong>Interested in Partnership?</strong>
            </p>
            <p className="text-sm md:text-base" style={{ color: 'var(--dark-text)', opacity: 0.8 }}>
              Contact us at{' '}
              <a 
                href="mailto:Partner@MaxDSA.com" 
                className="underline transition-colors"
                style={{ color: 'var(--green)', fontWeight: '600' }}
              >
                Partner@MaxDSA.com
              </a>
              {' '}for sponsorship and partnership opportunities
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
