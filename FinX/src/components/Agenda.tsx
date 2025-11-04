import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Clock, Coffee, Users, Award, Utensils, Mic } from "lucide-react";

export function Agenda() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const agendaItems = [
    {
      time: "10:00 AM",
      title: "Inaugural Session",
      icon: Mic,
      gradient: "from-blue-500 to-blue-600"
    },
    {
      time: "11:00 AM",
      title: "Panel Discussions",
      icon: Users,
      gradient: "from-purple-500 to-purple-600"
    },
    {
      time: "12:30 PM",
      title: "Networking Lunch",
      icon: Utensils,
      gradient: "from-orange-500 to-orange-600"
    },
    {
      time: "2:00 PM",
      title: "Product Showcases & Expo",
      icon: Coffee,
      gradient: "from-green-500 to-green-600"
    },
    {
      time: "3:30 PM",
      title: "B2B Networking Session",
      icon: Users,
      gradient: "from-cyan-500 to-cyan-600"
    },
    {
      time: "4:30 PM",
      title: "Awards & Recognition",
      icon: Award,
      gradient: "from-yellow-500 to-yellow-600"
    }
  ];

  return (
    <section id="agenda" ref={ref} className="py-20 md:py-32" style={{ backgroundColor: 'white' }}>
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block px-4 py-2 rounded-full mb-6"
            style={{ 
              backgroundColor: 'rgba(4, 42, 82, 0.05)',
              color: 'var(--navy)'
            }}
          >
            Event Schedule
          </motion.div>
          
          <h2 
            className="mb-6"
            style={{ 
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              color: 'var(--navy)',
              fontWeight: '700',
              lineHeight: '1.2'
            }}
          >
            Event Agenda
          </h2>
          
          <p 
            className="text-xl max-w-3xl mx-auto"
            style={{ color: 'var(--dark-text)', opacity: 0.8 }}
          >
            A full day of learning, networking, and collaboration
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div 
              className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 md:-ml-px"
              style={{ backgroundColor: 'rgba(4, 42, 82, 0.1)' }}
            />

            <div className="space-y-8">
              {agendaItems.map((item, index) => {
                const Icon = item.icon;
                const isEven = index % 2 === 0;
                
                return (
                  <motion.div
                    key={index}
                    className="relative"
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className={`flex items-center gap-4 md:gap-8 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                      {/* Content */}
                      <div className={`flex-1 ${isEven ? 'md:text-right md:pr-8' : 'md:pl-8'} pl-16 md:pl-0`}>
                        <motion.div
                          className="inline-block p-6 rounded-2xl backdrop-blur-sm border cursor-pointer relative overflow-hidden group"
                          style={{ 
                            background: 'linear-gradient(135deg, rgba(4, 42, 82, 0.02) 0%, rgba(47, 160, 68, 0.02) 100%)',
                            borderColor: 'rgba(4, 42, 82, 0.1)'
                          }}
                          whileHover={{ 
                            scale: 1.05,
                            y: -5,
                            borderColor: 'var(--green)',
                            boxShadow: '0 15px 30px rgba(47, 160, 68, 0.2)'
                          }}
                        >
                          <motion.div
                            className="absolute inset-0 opacity-0 group-hover:opacity-100"
                            style={{ 
                              background: 'linear-gradient(135deg, rgba(47, 160, 68, 0.1) 0%, rgba(4, 42, 82, 0.05) 100%)'
                            }}
                            transition={{ duration: 0.3 }}
                          />
                          <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-2" style={{ justifyContent: isEven ? 'flex-end' : 'flex-start' }}>
                              <Clock className="w-4 h-4" style={{ color: 'var(--green)' }} />
                              <span 
                                className="text-sm"
                                style={{ 
                                  fontFamily: 'var(--font-heading)',
                                  color: 'var(--green)',
                                  fontWeight: '600'
                                }}
                              >
                                {item.time}
                              </span>
                            </div>
                            <h4 
                              style={{ 
                                fontFamily: 'var(--font-heading)',
                                fontSize: '1.25rem',
                                color: 'var(--navy)',
                                fontWeight: '700'
                              }}
                            >
                              {item.title}
                            </h4>
                          </div>
                        </motion.div>
                      </div>

                      {/* Icon in center */}
                      <motion.div 
                        className={`absolute left-8 md:left-1/2 md:-ml-8 w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${item.gradient} shadow-lg z-10 cursor-pointer`}
                        whileHover={{ 
                          scale: 1.2,
                          rotate: [0, -10, 10, -10, 0],
                          boxShadow: '0 15px 30px rgba(47, 160, 68, 0.4)'
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </motion.div>

                      {/* Spacer for alternating layout */}
                      <div className="flex-1 hidden md:block" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
