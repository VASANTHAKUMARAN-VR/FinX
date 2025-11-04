import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Building2, Landmark, TrendingUp, Users, FileText, Shield, Home, Newspaper } from "lucide-react";

export function TargetAudience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const audiences = [
    { icon: Landmark, title: "Bankers", gradient: "from-blue-500 to-blue-600" },
    { icon: TrendingUp, title: "FinTech Companies", gradient: "from-green-500 to-green-600" },
    { icon: Building2, title: "NBFC Employees", gradient: "from-purple-500 to-purple-600" },
    { icon: Users, title: "Channel Partners", gradient: "from-orange-500 to-orange-600" },
    { icon: Users, title: "Banking Vendors", gradient: "from-cyan-500 to-cyan-600" },
    { icon: FileText, title: "Chartered Accountants", gradient: "from-indigo-500 to-indigo-600" },
    { icon: FileText, title: "Company Secretary", gradient: "from-pink-500 to-pink-600" },
    { icon: Shield, title: "GST Professionals", gradient: "from-red-500 to-red-600" },
    { icon: Landmark, title: "Regulator Bodies", gradient: "from-yellow-500 to-yellow-600" },
    { icon: Users, title: "Industry Associations", gradient: "from-teal-500 to-teal-600" },
    { icon: Shield, title: "Insurance Professionals", gradient: "from-violet-500 to-violet-600" },
    { icon: Home, title: "Real Estate Professionals", gradient: "from-emerald-500 to-emerald-600" },
    { icon: Newspaper, title: "Business Media Houses", gradient: "from-rose-500 to-rose-600" }
  ];

  return (
    <section id="audience" ref={ref} className="py-20 md:py-32" style={{ backgroundColor: 'var(--light-bg)' }}>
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
              backgroundColor: 'rgba(47, 160, 68, 0.1)',
              color: 'var(--green)'
            }}
          >
            Who Should Attend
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
            Target Audience
          </h2>
          
          <p 
            className="text-xl max-w-3xl mx-auto"
            style={{ color: 'var(--dark-text)', opacity: 0.8 }}
          >
            Join a diverse community of financial services professionals, innovators, and decision-makers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
          {audiences.map((audience, index) => {
            const Icon = audience.icon;
            return (
              <motion.div
                key={index}
                className="group relative overflow-hidden rounded-xl p-6 backdrop-blur-sm border transition-all cursor-pointer"
                style={{ 
                  backgroundColor: 'white',
                  borderColor: 'rgba(4, 42, 82, 0.1)'
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ 
                  y: -12,
                  scale: 1.05,
                  borderColor: 'var(--green)',
                  boxShadow: '0 20px 40px rgba(47, 160, 68, 0.2)'
                }}
              >
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  style={{ 
                    background: 'linear-gradient(135deg, rgba(47, 160, 68, 0.05) 0%, rgba(4, 42, 82, 0.05) 100%)'
                  }}
                  transition={{ duration: 0.3 }}
                />
                <div className="relative z-10 flex flex-col items-center text-center gap-3">
                  <motion.div 
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${audience.gradient} shadow-lg`}
                    whileHover={{ 
                      rotate: [0, -10, 10, -10, 0],
                      scale: 1.1
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h4 
                    className="text-sm"
                    style={{ 
                      fontFamily: 'var(--font-heading)',
                      color: 'var(--navy)',
                      fontWeight: '600'
                    }}
                  >
                    {audience.title}
                  </h4>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
