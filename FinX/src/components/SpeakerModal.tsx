import { motion, AnimatePresence } from "motion/react";
import { X, Linkedin, Twitter, Mail, Briefcase, Award, Building2 } from "lucide-react";
import { Button } from "./ui/button";
import { useEffect } from "react";

interface Speaker {
  name: string;
  title: string;
  company: string;
  image: string;
  bio: string;
  expertise: string[];
  achievements: string[];
  linkedin?: string;
  twitter?: string;
  email?: string;
}

interface SpeakerModalProps {
  speaker: Speaker | null;
  isOpen: boolean;
  onClose: () => void;
}

export function SpeakerModal({ speaker, isOpen, onClose }: SpeakerModalProps) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!speaker) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal Container with Scroll */}
          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="min-h-full flex items-center justify-center p-4">
              <motion.div
                className="relative w-full max-w-4xl my-8"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div
                  className="relative rounded-3xl overflow-hidden shadow-2xl"
                  style={{ backgroundColor: 'white' }}
                >
                  {/* Close Button */}
                  <motion.button
                    className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ 
                      backgroundColor: 'rgba(0, 0, 0, 0.5)',
                      backdropFilter: 'blur(10px)'
                    }}
                    onClick={onClose}
                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(0, 0, 0, 0.7)' }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="w-5 h-5 text-white" />
                  </motion.button>

                  {/* Header with Image */}
                  <div className="relative h-64 md:h-80 overflow-hidden">
                    <div 
                      className="absolute inset-0"
                      style={{ 
                        background: 'linear-gradient(135deg, var(--navy) 0%, #1a4d7a 100%)'
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        className="relative"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-white shadow-xl">
                          <img
                            src={speaker.image}
                            alt={speaker.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <motion.div
                          className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: 'var(--green)' }}
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Award className="w-6 h-6 text-white" />
                        </motion.div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 md:p-8">
                    <motion.div
                      className="text-center mb-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h3 
                        className="mb-2"
                        style={{ 
                          fontFamily: 'var(--font-heading)',
                          fontSize: 'clamp(1.5rem, 4vw, 2rem)',
                          color: 'var(--navy)',
                          fontWeight: '700'
                        }}
                      >
                        {speaker.name}
                      </h3>
                      <div className="flex flex-col items-center gap-2 mb-4">
                        <p 
                          className="text-lg"
                          style={{ 
                            color: 'var(--green)',
                            fontFamily: 'var(--font-heading)',
                            fontWeight: '600'
                          }}
                        >
                          {speaker.title}
                        </p>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Building2 className="w-4 h-4" />
                          <span>{speaker.company}</span>
                        </div>
                      </div>

                      {/* Social Links */}
                      <div className="flex items-center justify-center gap-3">
                        {speaker.linkedin && (
                          <motion.a
                            href={speaker.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: 'rgba(4, 42, 82, 0.1)' }}
                            whileHover={{ 
                              scale: 1.1,
                              backgroundColor: 'var(--green)'
                            }}
                          >
                            <Linkedin className="w-5 h-5" style={{ color: 'var(--navy)' }} />
                          </motion.a>
                        )}
                        {speaker.twitter && (
                          <motion.a
                            href={speaker.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: 'rgba(4, 42, 82, 0.1)' }}
                            whileHover={{ 
                              scale: 1.1,
                              backgroundColor: 'var(--green)'
                            }}
                          >
                            <Twitter className="w-5 h-5" style={{ color: 'var(--navy)' }} />
                          </motion.a>
                        )}
                        {speaker.email && (
                          <motion.a
                            href={`mailto:${speaker.email}`}
                            className="w-10 h-10 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: 'rgba(4, 42, 82, 0.1)' }}
                            whileHover={{ 
                              scale: 1.1,
                              backgroundColor: 'var(--green)'
                            }}
                          >
                            <Mail className="w-5 h-5" style={{ color: 'var(--navy)' }} />
                          </motion.a>
                        )}
                      </div>
                    </motion.div>

                    {/* Bio */}
                    <motion.div
                      className="mb-6"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <h4 
                        className="flex items-center gap-2 mb-3"
                        style={{ 
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.25rem',
                          color: 'var(--navy)',
                          fontWeight: '600'
                        }}
                      >
                        <Briefcase className="w-5 h-5" style={{ color: 'var(--green)' }} />
                        Biography
                      </h4>
                      <p className="text-gray-700 leading-relaxed">
                        {speaker.bio}
                      </p>
                    </motion.div>

                    {/* Expertise */}
                    {speaker.expertise && speaker.expertise.length > 0 && (
                      <motion.div
                        className="mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        <h4 
                          className="mb-3"
                          style={{ 
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.25rem',
                            color: 'var(--navy)',
                            fontWeight: '600'
                          }}
                        >
                          Areas of Expertise
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {speaker.expertise.map((item, index) => (
                            <motion.span
                              key={index}
                              className="px-4 py-2 rounded-full text-sm"
                              style={{ 
                                backgroundColor: 'rgba(47, 160, 68, 0.1)',
                                color: 'var(--green)',
                                fontFamily: 'var(--font-heading)',
                                fontWeight: '600'
                              }}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.6 + index * 0.05 }}
                              whileHover={{ scale: 1.05 }}
                            >
                              {item}
                            </motion.span>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* Achievements */}
                    {speaker.achievements && speaker.achievements.length > 0 && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                      >
                        <h4 
                          className="flex items-center gap-2 mb-3"
                          style={{ 
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.25rem',
                            color: 'var(--navy)',
                            fontWeight: '600'
                          }}
                        >
                          <Award className="w-5 h-5" style={{ color: 'var(--green)' }} />
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {speaker.achievements.map((achievement, index) => (
                            <motion.li
                              key={index}
                              className="flex items-start gap-3 text-gray-700"
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.8 + index * 0.05 }}
                            >
                              <div 
                                className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                                style={{ backgroundColor: 'var(--green)' }}
                              />
                              <span>{achievement}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
