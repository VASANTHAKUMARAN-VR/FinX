import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Linkedin, MousePointerClick } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { SpeakerModal } from "./SpeakerModal";

export function Speakers() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedSpeaker, setSelectedSpeaker] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const speakers = [
    {
      name: "Mr. Atanu Chakraborty",
      role: "Chief Guest",
      title: "Former Secretary, Government of India",
      company: "Government of India",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBidXNpbmVzcyUyMGV4ZWN1dGl2ZXxlbnwxfHx8fDE3NjIyMzYzMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      linkedin: "#",
      bio: "A distinguished civil servant with over 35 years of experience in finance, banking, and economic policy. Mr. Chakraborty has played a pivotal role in shaping India's economic framework and has been instrumental in several key financial reforms. His expertise spans across public finance, fiscal management, and institutional development.",
      expertise: ["Public Finance", "Economic Policy", "Financial Reforms", "Institutional Development", "Fiscal Management"],
      achievements: [
        "Former Chairman of Pension Fund Regulatory and Development Authority (PFRDA)",
        "Former Finance Secretary, Government of India",
        "Led major fiscal and pension reforms in India",
        "Recipient of several national honors for public service",
        "Key architect of India's pension system modernization"
      ]
    },
    {
      name: "Arun Kumar Manickam",
      role: "Founder & CEO",
      title: "MaxDSA Business Services",
      company: "MaxDSA Business Services",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyMHx8YnVzaW5lc3MlMjBsZWFkZXJ8ZW58MXx8fHwxNzYyMjM2MzIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      linkedin: "#",
      bio: "Visionary entrepreneur and fintech leader with over 15 years of experience in building scalable business solutions. Arun has been at the forefront of digital transformation in the NBFC and banking sectors, helping organizations leverage technology for growth and efficiency. His innovative approach has helped establish MaxDSA as a leading business services platform.",
      expertise: ["FinTech Innovation", "Digital Transformation", "Business Strategy", "Channel Partner Networks", "NBFC Solutions"],
      achievements: [
        "Founded MaxDSA and grew it to serve 1000+ partners",
        "Pioneer in digital DSA platform solutions",
        "Facilitated over ₹5000 Cr in loan disbursements",
        "Featured speaker at major fintech conferences",
        "Recognized as Young Entrepreneur of the Year 2023"
      ]
    },
    {
      name: "R Padmanabhan",
      role: "Chief Strategy Officer",
      title: "MaxDSA Business Services",
      company: "MaxDSA Business Services",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NjIyMzYzMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      linkedin: "#",
      bio: "Strategic thought leader with extensive experience in financial services and business development. Padmanabhan specializes in creating growth strategies for fintech companies and has been instrumental in driving MaxDSA's expansion into new markets. His deep understanding of the NBFC ecosystem and channel partner dynamics has been crucial to the company's success.",
      expertise: ["Strategic Planning", "Business Development", "Market Expansion", "Partnership Management", "Financial Services"],
      achievements: [
        "Led MaxDSA's expansion to 15+ states across India",
        "Established strategic partnerships with 50+ NBFCs and banks",
        "Designed innovative channel partner engagement models",
        "20+ years of experience in financial services",
        "Published thought leader in fintech journals"
      ]
    }
  ];

  const handleSpeakerClick = (speaker: any) => {
    setSelectedSpeaker(speaker);
    setIsModalOpen(true);
  };

  return (
    <>
      <section id="speakers" ref={ref} className="py-20 md:py-32" style={{ backgroundColor: 'var(--light-bg)' }}>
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
              Meet Our Speakers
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
              Industry Leaders & Visionaries
            </h2>
            
            <p 
              className="text-xl max-w-3xl mx-auto"
              style={{ color: 'var(--dark-text)', opacity: 0.8 }}
            >
              Learn from the best minds in banking, finance, and technology
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {speakers.map((speaker, index) => (
              <motion.div
                key={index}
                className="group relative cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => handleSpeakerClick(speaker)}
              >
                <motion.div
                  className="relative rounded-2xl overflow-hidden shadow-lg"
                  style={{ backgroundColor: 'white' }}
                  whileHover={{ y: -10, scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Click indicator */}
                  <motion.div
                    className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md"
                    style={{ 
                      backgroundColor: 'rgba(47, 160, 68, 0.9)',
                      opacity: 0
                    }}
                    whileHover={{ opacity: 1 }}
                  >
                    <MousePointerClick className="w-5 h-5 text-white" />
                  </motion.div>

                  {/* Hover overlay */}
                  <motion.div
                    className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ 
                      background: 'linear-gradient(180deg, transparent 0%, rgba(4, 42, 82, 0.8) 100%)'
                    }}
                  >
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <p className="text-sm mb-2" style={{ fontFamily: 'var(--font-heading)', fontWeight: '600' }}>
                        Click to view full profile
                      </p>
                    </div>
                  </motion.div>

                  {/* Image */}
                  <div className="aspect-[4/5] overflow-hidden">
                    <ImageWithFallback
                      src={speaker.image}
                      alt={speaker.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <div 
                      className="inline-block px-3 py-1 rounded-full mb-3 text-xs"
                      style={{ 
                        backgroundColor: 'rgba(47, 160, 68, 0.1)',
                        color: 'var(--green)',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: '700'
                      }}
                    >
                      {speaker.role}
                    </div>
                    <h3 
                      className="mb-2"
                      style={{ 
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.25rem',
                        color: 'var(--navy)',
                        fontWeight: '700'
                      }}
                    >
                      {speaker.name}
                    </h3>
                    <p 
                      className="mb-4"
                      style={{ 
                        color: 'var(--dark-text)',
                        opacity: 0.7
                      }}
                    >
                      {speaker.title}
                    </p>
                    <motion.a
                      href={speaker.linkedin}
                      className="inline-flex items-center gap-2 text-sm"
                      style={{ 
                        color: 'var(--green)',
                        fontFamily: 'var(--font-heading)',
                        fontWeight: '600'
                      }}
                      whileHover={{ scale: 1.05 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Linkedin className="w-4 h-4" />
                      Connect
                    </motion.a>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.p
            className="text-center mt-12 text-lg"
            style={{ color: 'var(--dark-text)', opacity: 0.7 }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 0.7 } : {}}
            transition={{ delay: 0.8 }}
          >
            <strong>Click on any speaker</strong> to view their full profile and achievements
          </motion.p>
        </div>
      </section>

      <SpeakerModal
        speaker={selectedSpeaker}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
