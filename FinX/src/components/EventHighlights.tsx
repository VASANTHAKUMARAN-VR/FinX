import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Users, TrendingUp, BookOpen, Award, Briefcase } from "lucide-react";
import { Card } from "./ui/card";

export function EventHighlights() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const objectives = [
    {
      icon: Users,
      title: "Networking Platform",
      description: "Connect with industry leaders, decision-makers, and innovators"
    },
    {
      icon: TrendingUp,
      title: "Business Enablement",
      description: "Discover new opportunities and strategic partnerships"
    },
    {
      icon: BookOpen,
      title: "Knowledge Exchange",
      description: "Learn from experts and share best practices"
    },
    {
      icon: Award,
      title: "Brand Visibility",
      description: "Showcase your solutions to key stakeholders"
    },
    {
      icon: Briefcase,
      title: "Ecosystem Development",
      description: "Build a thriving financial services community"
    }
  ];

  return (
    <section id="about" ref={ref} className="py-20 md:py-32" style={{ backgroundColor: 'white' }}>
      <div className="container mx-auto px-4">
        {/* About Section */}
        <motion.div 
          className="max-w-4xl mx-auto text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block px-4 py-2 rounded-full mb-6"
            style={{ 
              backgroundColor: 'rgba(47, 160, 68, 0.1)',
              color: 'var(--green)'
            }}
          >
            About the Event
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
            Bridging Financial Institutions<br/>
            & Market Intermediaries
          </h2>
          
          <p 
            className="text-xl leading-relaxed mb-6"
            style={{ color: 'var(--dark-text)', opacity: 0.8 }}
          >
            The Banking & Channel Partners Meet is a unique initiative aimed at connecting 
            <strong> Bankers, NBFCs, Fintechs, and Channel Partners</strong> under one platform 
            to promote collaboration, networking, and business growth.
          </p>

          <p 
            className="text-lg leading-relaxed"
            style={{ color: 'var(--dark-text)', opacity: 0.7 }}
          >
            The event will serve as a bridge between financial institutions and market intermediaries, 
            enabling mutual understanding of products, processes, and growth opportunities.
          </p>
        </motion.div>

        {/* Objectives Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-20"
        >
          <h3 
            className="text-center mb-12"
            style={{ 
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              color: 'var(--navy)',
              fontWeight: '700'
            }}
          >
            Event Objectives
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {objectives.map((objective, index) => {
              const Icon = objective.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <Card 
                    className="p-6 h-full transition-all border-l-4 relative overflow-hidden group cursor-pointer"
                    style={{ 
                      borderLeftColor: 'var(--green)',
                      borderRadius: '12px'
                    }}
                  >
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100"
                      style={{ 
                        background: 'linear-gradient(135deg, rgba(47, 160, 68, 0.05) 0%, rgba(4, 42, 82, 0.05) 100%)'
                      }}
                      transition={{ duration: 0.3 }}
                    />
                    <div className="flex flex-col gap-4 relative z-10">
                      <motion.div 
                        className="w-14 h-14 rounded-xl flex items-center justify-center"
                        style={{ 
                          backgroundColor: 'rgba(4, 42, 82, 0.05)'
                        }}
                        whileHover={{ 
                          scale: 1.1, 
                          rotate: [0, -10, 10, -10, 0],
                          backgroundColor: 'var(--green)'
                        }}
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="w-7 h-7 group-hover:text-white transition-colors" style={{ color: 'var(--navy)' }} />
                      </motion.div>
                      <div>
                        <h4 
                          className="mb-2"
                          style={{ 
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.25rem',
                            color: 'var(--navy)',
                            fontWeight: '600'
                          }}
                        >
                          {objective.title}
                        </h4>
                        <p style={{ color: 'var(--dark-text)', opacity: 0.7 }}>
                          {objective.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Event Activities */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-6xl mx-auto"
        >
          <h3 
            className="text-center mb-12"
            style={{ 
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
              color: 'var(--navy)',
              fontWeight: '700'
            }}
          >
            Event Activities
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { title: "Inaugural Session", emoji: "🎤" },
              { title: "Panel Discussions", emoji: "💬" },
              { title: "Product Showcases & Expo Zone", emoji: "🏢" },
              { title: "B2B Networking Session", emoji: "🤝" },
              { title: "Awards & Recognition Ceremony", emoji: "🏆" }
            ].map((activity, index) => (
              <motion.div
                key={index}
                className="text-center p-6 rounded-2xl"
                style={{ 
                  background: 'linear-gradient(135deg, rgba(4, 42, 82, 0.05) 0%, rgba(47, 160, 68, 0.05) 100%)',
                  border: '1px solid rgba(4, 42, 82, 0.1)'
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(47, 160, 68, 0.1)' }}
              >
                <div className="text-4xl mb-3">{activity.emoji}</div>
                <h4 
                  className="text-sm"
                  style={{ 
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--navy)',
                    fontWeight: '600'
                  }}
                >
                  {activity.title}
                </h4>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
