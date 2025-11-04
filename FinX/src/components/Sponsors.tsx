import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Mail, Building2 } from "lucide-react";
import { Button } from "./ui/button";

export function Sponsors() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const organizers = [
    { name: "MaxDSA.com", role: "Organizer" },
    { name: "BankNbfc.com", role: "Powered by" },
    { name: "Banker's Welfare Association", role: "Partner" }
  ];

  // Duplicate the array for seamless loop
  const scrollingLogos = [...organizers, ...organizers, ...organizers];

  return (
    <section id="sponsors" ref={ref} className="py-20 md:py-32" style={{ backgroundColor: 'white' }}>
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
            Partners & Organizers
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
            Event Organizers
          </h2>
        </motion.div>

        {/* Auto-scrolling organizers */}
        <div className="relative overflow-hidden mb-20">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
          
          <motion.div 
            className="flex gap-8"
            animate={{
              x: [0, -1400]
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear"
              }
            }}
          >
            {scrollingLogos.map((org, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-96 p-8 rounded-2xl border backdrop-blur-sm"
                style={{ 
                  backgroundColor: 'rgba(4, 42, 82, 0.02)',
                  borderColor: 'rgba(4, 42, 82, 0.1)'
                }}
              >
                <div className="flex items-center gap-4">
                  <div 
                    className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'var(--navy)' }}
                  >
                    <Building2 className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h4 
                      style={{ 
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.25rem',
                        color: 'var(--navy)',
                        fontWeight: '700',
                        marginBottom: '4px'
                      }}
                    >
                      {org.name}
                    </h4>
                    <p className="text-sm" style={{ color: 'var(--green)' }}>
                      {org.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Become a Sponsor CTA */}
        <motion.div
          className="max-w-4xl mx-auto text-center rounded-3xl p-12"
          style={{ 
            background: 'linear-gradient(135deg, rgba(4, 42, 82, 0.05) 0%, rgba(47, 160, 68, 0.05) 100%)',
            border: '2px solid rgba(4, 42, 82, 0.1)'
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ backgroundColor: 'var(--green)' }}>
            <Mail className="w-10 h-10 text-white" />
          </div>
          
          <h3 
            className="mb-4"
            style={{ 
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.5rem, 4vw, 2rem)',
              color: 'var(--navy)',
              fontWeight: '700'
            }}
          >
            Become a Sponsor
          </h3>
          
          <p className="text-lg mb-8" style={{ color: 'var(--dark-text)', opacity: 0.8 }}>
            Partner with us to reach key decision-makers and showcase your brand to a targeted audience of financial services professionals
          </p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              size="lg"
              className="gap-2 px-8 py-6 text-lg"
              style={{ 
                backgroundColor: 'var(--navy)',
                color: 'white',
                borderRadius: '12px'
              }}
              onClick={() => window.location.href = 'mailto:Partner@MaxDSA.com'}
            >
              <Mail className="w-5 h-5" />
              Contact: Partner@MaxDSA.com
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
