import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Check, Sparkles, Crown, Zap, Gift, Clock } from "lucide-react";
import { Button } from "./ui/button";

interface PricingProps {
  onRSVPClick: () => void;
}

export function Pricing({ onRSVPClick }: PricingProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const pricingPlans = [
    {
      name: "Early Bird",
      subtitle: "Limited Time Offer",
      price: "₹2,999",
      originalPrice: "₹4,999",
      icon: Zap,
      badge: "Save 40%",
      badgeColor: "from-orange-500 to-red-500",
      gradient: "from-orange-500 to-red-500",
      popular: false,
      features: [
        "Full Day Access",
        "Networking Lunch",
        "Event Materials",
        "Certificate of Participation",
        "Access to Expo Zone",
        "Digital Brochure"
      ],
      deadline: "Offer ends December 15, 2025"
    },
    {
      name: "VIP Pass",
      subtitle: "Premium Experience",
      price: "₹7,999",
      originalPrice: "₹9,999",
      icon: Crown,
      badge: "Most Popular",
      badgeColor: "from-green-500 to-emerald-500",
      gradient: "from-green-500 to-emerald-500",
      popular: true,
      features: [
        "Everything in Early Bird",
        "Priority Seating",
        "VIP Networking Lounge",
        "Meet & Greet with Speakers",
        "Premium Lunch & Refreshments",
        "Event Swag Kit",
        "LinkedIn Feature",
        "Post-Event Resources"
      ]
    },
    {
      name: "Standard",
      subtitle: "Regular Registration",
      price: "₹4,999",
      originalPrice: null,
      icon: Sparkles,
      badge: null,
      badgeColor: null,
      gradient: "from-blue-500 to-cyan-500",
      popular: false,
      features: [
        "Full Day Access",
        "Networking Lunch",
        "Event Materials",
        "Certificate of Participation",
        "Access to Expo Zone",
        "Digital Brochure",
        "B2B Networking Sessions"
      ]
    }
  ];

  return (
    <section id="pricing" ref={ref} className="py-12 md:py-20 lg:py-32 relative overflow-hidden" style={{ 
      background: 'linear-gradient(180deg, #0a1628 0%, #042A52 50%, #0a1628 100%)'
    }}>
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute top-20 right-20 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: 'var(--green)' }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-20 left-20 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ backgroundColor: '#34d058' }}
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.4, 0.2, 0.4]
          }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-8 md:mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full mb-4 md:mb-6 backdrop-blur-md"
            style={{ 
              backgroundColor: 'rgba(47, 160, 68, 0.15)',
              border: '1px solid rgba(47, 160, 68, 0.3)'
            }}
            whileHover={{ scale: 1.05 }}
          >
            <Gift className="w-4 md:w-5 h-4 md:h-5" style={{ color: 'var(--green)' }} />
            <span className="text-sm md:text-base" style={{ color: 'var(--green)', fontFamily: 'var(--font-heading)', fontWeight: '700' }}>
              Special Launch Pricing
            </span>
          </motion.div>
          
          <h2 
            className="mb-4 md:mb-6 px-4"
            style={{ 
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 5vw, 3.5rem)',
              color: 'white',
              fontWeight: '800',
              lineHeight: '1.2'
            }}
          >
            Choose Your Experience
          </h2>
          
          <p 
            className="text-base md:text-lg lg:text-xl max-w-3xl mx-auto px-4"
            style={{ color: 'rgba(255, 255, 255, 0.8)' }}
          >
            Early bird pricing available for a limited time. Save up to 40% on registration!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto px-4">
          {pricingPlans.map((plan, index) => {
            const Icon = plan.icon;
            const isCenter = index === 1;
            
            return (
              <motion.div
                key={index}
                className={`relative ${isCenter ? 'md:col-span-2 lg:col-span-1' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <motion.div
                  className={`h-full backdrop-blur-xl rounded-xl md:rounded-2xl lg:rounded-3xl p-5 md:p-6 lg:p-8 border-2 relative overflow-visible group ${
                    plan.popular ? 'shadow-2xl' : ''
                  }`}
                  style={{ 
                    backgroundColor: plan.popular ? 'rgba(47, 160, 68, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                    borderColor: plan.popular ? 'var(--green)' : 'rgba(255, 255, 255, 0.1)'
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    borderColor: 'var(--green)'
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Animated background gradient */}
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-20"
                    style={{ 
                      background: `linear-gradient(135deg, var(--green) 0%, #34d058 100%)`
                    }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Badge */}
                  {plan.badge && (
                    <motion.div
                      className={`absolute -top-3 md:-top-4 left-1/2 transform -translate-x-1/2 px-4 md:px-6 py-1.5 md:py-2 rounded-full bg-gradient-to-r ${plan.badgeColor} shadow-lg whitespace-nowrap`}
                      initial={{ y: -20, opacity: 0 }}
                      animate={isInView ? { y: 0, opacity: 1 } : {}}
                      transition={{ delay: 0.3 + index * 0.2 }}
                    >
                      <span className="text-white text-xs md:text-sm" style={{ fontFamily: 'var(--font-heading)', fontWeight: '700' }}>
                        {plan.badge}
                      </span>
                    </motion.div>
                  )}

                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                      className={`w-12 md:w-14 lg:w-16 h-12 md:h-14 lg:h-16 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-5 lg:mb-6 bg-gradient-to-br ${plan.gradient} shadow-lg`}
                      whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="w-6 md:w-7 lg:w-8 h-6 md:h-7 lg:h-8 text-white" />
                    </motion.div>

                    {/* Plan name */}
                    <h3 
                      className="mb-1 md:mb-2"
                      style={{ 
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
                        color: 'white',
                        fontWeight: '700'
                      }}
                    >
                      {plan.name}
                    </h3>
                    <p className="mb-4 md:mb-5 lg:mb-6 text-sm md:text-base" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                      {plan.subtitle}
                    </p>

                    {/* Price */}
                    <div className="mb-5 md:mb-6">
                      <div className="flex items-baseline gap-2 md:gap-3 mb-1 md:mb-2 flex-wrap">
                        <span 
                          style={{ 
                            fontFamily: 'var(--font-heading)',
                            fontSize: 'clamp(2rem, 6vw, 3rem)',
                            color: 'white',
                            fontWeight: '800',
                            lineHeight: '1'
                          }}
                        >
                          {plan.price}
                        </span>
                        {plan.originalPrice && (
                          <span 
                            className="line-through"
                            style={{ 
                              fontSize: 'clamp(1.125rem, 3vw, 1.5rem)',
                              color: 'rgba(255, 255, 255, 0.4)',
                              fontFamily: 'var(--font-heading)'
                            }}
                          >
                            {plan.originalPrice}
                          </span>
                        )}
                      </div>
                      {plan.deadline && (
                        <div className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm" style={{ color: 'var(--green)' }}>
                          <Clock className="w-3.5 md:w-4 h-3.5 md:h-4 flex-shrink-0" />
                          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: '600' }}>
                            {plan.deadline}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 md:space-y-4 mb-6 md:mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          className="flex items-start gap-2 md:gap-3"
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.4 + index * 0.1 + featureIndex * 0.05 }}
                        >
                          <div 
                            className="w-5 md:w-6 h-5 md:h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                            style={{ backgroundColor: 'rgba(47, 160, 68, 0.2)' }}
                          >
                            <Check className="w-3.5 md:w-4 h-3.5 md:h-4" style={{ color: 'var(--green)' }} />
                          </div>
                          <span className="text-sm md:text-base" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                            {feature}
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* CTA Button */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        onClick={onRSVPClick}
                        className="w-full py-5 md:py-6 gap-2 relative overflow-hidden group text-sm md:text-base"
                        style={{ 
                          background: plan.popular 
                            ? 'linear-gradient(135deg, var(--green) 0%, #34d058 100%)'
                            : 'rgba(255, 255, 255, 0.1)',
                          color: 'white',
                          borderRadius: '10px',
                          border: plan.popular ? 'none' : '1px solid rgba(255, 255, 255, 0.2)',
                          boxShadow: plan.popular ? '0 10px 40px rgba(47, 160, 68, 0.4)' : 'none'
                        }}
                      >
                        <motion.div
                          className="absolute inset-0"
                          style={{ 
                            background: plan.popular 
                              ? 'linear-gradient(135deg, #34d058 0%, var(--green) 100%)'
                              : 'rgba(47, 160, 68, 0.2)'
                          }}
                          initial={{ opacity: 0 }}
                          whileHover={{ opacity: 1 }}
                        />
                        <span className="relative z-10" style={{ fontFamily: 'var(--font-heading)', fontWeight: '700' }}>
                          {plan.popular ? 'Get VIP Access' : 'Register Now'}
                        </span>
                        <Sparkles className="w-4 md:w-5 h-4 md:h-5 relative z-10" />
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional info */}
        <motion.div
          className="mt-8 md:mt-12 lg:mt-16 text-center max-w-3xl mx-auto px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
        >
          <div 
            className="p-4 md:p-5 lg:p-6 rounded-xl md:rounded-2xl backdrop-blur-md"
            style={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <p className="text-base md:text-lg mb-2" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>
              <strong>Group Discounts Available!</strong>
            </p>
            <p className="text-sm md:text-base" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
              Register 5 or more participants and get an additional 15% off. 
              Contact us at <a href="mailto:Partner@MaxDSA.com" className="underline hover:no-underline" style={{ color: 'var(--green)' }}>Partner@MaxDSA.com</a> for group rates.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
