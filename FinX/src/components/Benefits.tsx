import { motion } from "motion/react";
import { Building2, Users, TrendingUp, Target, Handshake, Award, Lightbulb, Network } from "lucide-react";
import { Card } from "./ui/card";

export function Benefits() {
  const bankBenefits = [
    {
      icon: Users,
      title: "Direct Access to 300+ Active Channel Partners",
      description: "Connect with a vast network of verified DSAs and channel partners actively seeking business opportunities."
    },
    {
      icon: Lightbulb,
      title: "Showcase New Products & Partnership Models",
      description: "Platform to introduce innovative financial products and explore new collaboration frameworks."
    },
    {
      icon: Handshake,
      title: "Build Trust & Deepen Regional Market Presence",
      description: "Strengthen relationships and establish strong foothold in high-potential Tier 2 and Tier 3 markets."
    },
    {
      icon: Target,
      title: "Accelerate JFM Quarter Business Targets",
      description: "Strategic timing to boost business conversions during the crucial January-February-March quarter."
    }
  ];

  const partnerBenefits = [
    {
      icon: Building2,
      title: "Exposure to Multiple Banks & NBFCs",
      description: "Meet representatives from leading financial institutions including HDFC, ICICI, IDFC, Kotak, and more under one roof."
    },
    {
      icon: Network,
      title: "Strengthen Business Relationships",
      description: "Network with banking professionals and build lasting partnerships that drive mutual growth."
    },
    {
      icon: Award,
      title: "Learn Compliance Updates",
      description: "Stay updated with the latest regulatory changes, compliance requirements, and industry best practices."
    },
    {
      icon: TrendingUp,
      title: "Explore New Sourcing Avenues",
      description: "Discover new product lines, commission structures, and business opportunities to expand your portfolio."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="benefits" className="py-16 md:py-20 lg:py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5" style={{ 
        backgroundImage: 'radial-gradient(circle at 2px 2px, #042A52 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />

      <div className="container mx-auto px-4 relative">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 
            className="mb-4"
            style={{ 
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
              color: 'var(--navy)'
            }}
          >
            Why Participate in FinX 2026?
          </h2>
          <p className="text-lg text-muted-foreground">
            Unlock unprecedented opportunities for growth, collaboration, and market expansion
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-7xl mx-auto">
          {/* For Banks & NBFCs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div 
              className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full"
              style={{ backgroundColor: 'var(--muted-bg)' }}
            >
              <Building2 className="w-5 h-5" style={{ color: 'var(--green)' }} />
              <span 
                className="font-semibold"
                style={{ color: 'var(--navy)' }}
              >
                For Banks & NBFCs
              </span>
            </div>

            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {bankBenefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.div key={index} variants={itemVariants}>
                    <Card
                      className="p-5 transition-all hover:shadow-lg hover:-translate-y-1 group"
                      style={{ 
                        boxShadow: 'var(--shadow-card)',
                        borderRadius: 'var(--radius-card)'
                      }}
                    >
                      <div className="flex gap-4">
                        <motion.div 
                          className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center transition-colors"
                          style={{ backgroundColor: 'var(--muted-bg)' }}
                          whileHover={{ 
                            backgroundColor: 'var(--green)',
                            scale: 1.1,
                            rotate: 5
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          <Icon className="w-6 h-6 transition-colors group-hover:text-white" style={{ color: 'var(--green)' }} />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <h3 
                            className="mb-2"
                            style={{ 
                              fontFamily: 'var(--font-heading)',
                              color: 'var(--navy)'
                            }}
                          >
                            {benefit.title}
                          </h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {benefit.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* For Channel Partners */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div 
              className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full"
              style={{ backgroundColor: 'var(--muted-bg)' }}
            >
              <Users className="w-5 h-5" style={{ color: 'var(--green)' }} />
              <span 
                className="font-semibold"
                style={{ color: 'var(--navy)' }}
              >
                For Channel Partners
              </span>
            </div>

            <motion.div 
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              {partnerBenefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <motion.div key={index} variants={itemVariants}>
                    <Card
                      className="p-5 transition-all hover:shadow-lg hover:-translate-y-1 group"
                      style={{ 
                        boxShadow: 'var(--shadow-card)',
                        borderRadius: 'var(--radius-card)'
                      }}
                    >
                      <div className="flex gap-4">
                        <motion.div 
                          className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center transition-colors"
                          style={{ backgroundColor: 'var(--muted-bg)' }}
                          whileHover={{ 
                            backgroundColor: 'var(--green)',
                            scale: 1.1,
                            rotate: -5
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          <Icon className="w-6 h-6 transition-colors group-hover:text-white" style={{ color: 'var(--green)' }} />
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <h3 
                            className="mb-2"
                            style={{ 
                              fontFamily: 'var(--font-heading)',
                              color: 'var(--navy)'
                            }}
                          >
                            {benefit.title}
                          </h3>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {benefit.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>
        </div>

        {/* Call to action */}
        <motion.div
          className="text-center mt-12 md:mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card 
            className="p-8 max-w-4xl mx-auto"
            style={{ 
              boxShadow: 'var(--shadow-card)',
              borderRadius: 'var(--radius-card)',
              background: 'linear-gradient(135deg, #042A52 0%, #063d73 100%)'
            }}
          >
            <h3 
              className="mb-3 text-white"
              style={{ 
                fontFamily: 'var(--font-heading)',
                fontSize: 'var(--text-h3)'
              }}
            >
              Join 300+ Industry Leaders
            </h3>
            <p className="text-lg mb-6 opacity-90" style={{ color: 'white' }}>
              Be part of India's first large-scale Tier 2 city banking event. Network, learn, and grow together.
            </p>
            <motion.div
              className="flex flex-wrap gap-6 justify-center text-white"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <div className="text-center">
                <motion.div 
                  className="text-3xl mb-1"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--green)' }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                >
                  300+
                </motion.div>
                <div className="text-sm opacity-90">Channel Partners</div>
              </div>
              <div className="text-center">
                <motion.div 
                  className="text-3xl mb-1"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--green)' }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
                >
                  20+
                </motion.div>
                <div className="text-sm opacity-90">Banks & NBFCs</div>
              </div>
              <div className="text-center">
                <motion.div 
                  className="text-3xl mb-1"
                  style={{ fontFamily: 'var(--font-heading)', color: 'var(--green)' }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                >
                  8hrs
                </motion.div>
                <div className="text-sm opacity-90">of Networking</div>
              </div>
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
