import { motion } from "motion/react";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, Globe } from "lucide-react";
import logoImage from "figma:asset/0113c230408e51f7f7ded4f558a3e2d7194f0501.png";

export function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--navy)', color: 'white' }}>
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded" style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}>
                <div className="flex items-center gap-1.5">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: 'var(--green)' }}>
                    <span style={{ fontSize: '14px', fontWeight: '800' }}>F</span>
                  </div>
                  <span className="tracking-wide" style={{ fontSize: '18px', fontWeight: '700' }}>FinX</span>
                </div>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed mb-4">
              Bank – NBFC – Channel Partners Conclave & Awards 2026
            </p>
            <p className="text-xs opacity-70 italic">
              "Collaborate. Connect. Create Growth."
            </p>
          </motion.div>

          {/* Event Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Event Details
            </h4>
            <div className="space-y-2 text-sm opacity-80">
              <p>Date: January 07, 2026</p>
              <p>Time: 10:00 AM - 5:00 PM</p>
              <p>Venue: Coimbatore</p>
              <p>(Exact venue to be decided)</p>
            </div>
          </motion.div>

          {/* Organizer Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Contact Organizer
            </h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm">
                <Building2 className="w-4 h-4 flex-shrink-0 mt-0.5 opacity-80" />
                <div>
                  <p className="opacity-90 mb-1">Max DSA Business Services Pvt. Ltd.</p>
                  <p className="text-xs opacity-70">4A, Sreevatsa Appt, Patel Road, RamNagar, Coimbatore</p>
                </div>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <Mail className="w-4 h-4 flex-shrink-0 mt-0.5 opacity-80" />
                <a href="mailto:partner@maxdsa.com" className="opacity-90 hover:opacity-100 hover:underline">
                  partner@maxdsa.com
                </a>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <Phone className="w-4 h-4 flex-shrink-0 mt-0.5 opacity-80" />
                <a href="tel:+919003912395" className="opacity-90 hover:opacity-100 hover:underline">
                  +91 90039 12395
                </a>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <Globe className="w-4 h-4 flex-shrink-0 mt-0.5 opacity-80" />
                <a href="https://www.maxdsa.com" target="_blank" rel="noopener noreferrer" className="opacity-90 hover:opacity-100 hover:underline">
                  www.maxdsa.com
                </a>
              </div>
            </div>
          </motion.div>

          {/* Quick Links & Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Connect With Us
            </h4>
            <div className="flex gap-3 mb-6">
              <a 
                href="https://www.linkedin.com/company/finx-banking-conclave/" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors hover:bg-white/20"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="https://x.com/finxawards" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors hover:bg-white/20"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="https://www.facebook.com/finxawards" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors hover:bg-white/20"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://www.instagram.com/finxawards" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors hover:bg-white/20"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
            <div className="space-y-2 text-sm">
              <a href="#agenda" className="block opacity-80 hover:opacity-100 hover:underline">
                Event Agenda
              </a>
              <a href="#speakers" className="block opacity-80 hover:opacity-100 hover:underline">
                Chief Guest & Speakers
              </a>
              <a href="#venue" className="block opacity-80 hover:opacity-100 hover:underline">
                Venue & Travel
              </a>
              <a href="#sponsors" className="block opacity-80 hover:opacity-100 hover:underline">
                Partner Institutions
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div 
          className="pt-8 border-t border-white/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-70">
            <p>© 2026 FinX Conclave & Awards. Organized by MaxDSA.com • Powered by BankNbfc.com & Banker's Welfare Association</p>
            <div className="flex gap-4">
              <a href="#" className="hover:opacity-100 hover:underline">Privacy Policy</a>
              <a href="#" className="hover:opacity-100 hover:underline">Terms & Conditions</a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

const Building2 = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
  </svg>
);
