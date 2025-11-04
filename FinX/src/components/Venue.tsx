import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { MapPin, Calendar, Clock, Navigation } from "lucide-react";
import { Button } from "./ui/button";

export function Venue() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="venue" ref={ref} className="py-20 md:py-32" style={{ backgroundColor: 'white' }}>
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
            Location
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
            Event Venue
          </h2>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <motion.div
            className="grid lg:grid-cols-2 gap-8 items-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Venue Details */}
            <div className="space-y-8">
              <div>
                <h3 
                  className="mb-4"
                  style={{ 
                    fontFamily: 'var(--font-heading)',
                    fontSize: '2rem',
                    color: 'var(--navy)',
                    fontWeight: '700'
                  }}
                >
                  Coimbatore
                </h3>
                <p 
                  className="text-lg mb-2"
                  style={{ color: 'var(--dark-text)', opacity: 0.8 }}
                >
                  Exact venue to be decided
                </p>
                <p 
                  className="text-sm"
                  style={{ color: 'var(--dark-text)', opacity: 0.6 }}
                >
                  Details will be shared with registered participants
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Calendar, label: "Date", value: "January 07, 2026" },
                  { icon: Clock, label: "Time", value: "10:00 AM - 5:00 PM" },
                  { icon: MapPin, label: "City", value: "Coimbatore, Tamil Nadu" }
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={index}
                      className="flex items-start gap-4 p-4 rounded-2xl"
                      style={{ 
                        background: 'linear-gradient(135deg, rgba(4, 42, 82, 0.02) 0%, rgba(47, 160, 68, 0.02) 100%)',
                        border: '1px solid rgba(4, 42, 82, 0.1)'
                      }}
                      whileHover={{ 
                        backgroundColor: 'rgba(47, 160, 68, 0.05)',
                        scale: 1.02
                      }}
                    >
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: 'var(--navy)' }}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm mb-1" style={{ color: 'var(--dark-text)', opacity: 0.6 }}>
                          {item.label}
                        </p>
                        <p 
                          style={{ 
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.1rem',
                            color: 'var(--navy)',
                            fontWeight: '600'
                          }}
                        >
                          {item.value}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="w-full gap-2 py-6"
                  style={{ 
                    backgroundColor: 'var(--green)',
                    color: 'white',
                    borderRadius: '12px'
                  }}
                  onClick={() => window.open('https://maps.google.com/?q=Coimbatore', '_blank')}
                >
                  <Navigation className="w-5 h-5" />
                  View on Map
                </Button>
              </motion.div>
            </div>

            {/* Map Placeholder */}
            <motion.div
              className="rounded-3xl overflow-hidden border h-[500px]"
              style={{ borderColor: 'rgba(4, 42, 82, 0.1)' }}
              whileHover={{ scale: 1.02 }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d250646.51492474285!2d76.7337672!3d11.0168445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f971cb5%3A0x2fc1c81e183ed282!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Coimbatore Location Map"
              />
            </motion.div>
          </motion.div>

          {/* Additional Info */}
          <motion.div
            className="mt-12 p-8 rounded-3xl text-center"
            style={{ 
              background: 'linear-gradient(135deg, rgba(4, 42, 82, 0.05) 0%, rgba(47, 160, 68, 0.05) 100%)',
              border: '1px solid rgba(4, 42, 82, 0.1)'
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p 
              className="text-lg"
              style={{ color: 'var(--dark-text)', opacity: 0.8 }}
            >
              <strong>Note:</strong> Complete venue details, including accommodation recommendations and travel information, 
              will be shared with all registered participants via email.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
