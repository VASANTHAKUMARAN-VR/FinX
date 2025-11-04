import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Menu, X, Download, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import logoImage from "figma:asset/0113c230408e51f7f7ded4f558a3e2d7194f0501.png";

interface HeaderProps {
  onRSVPClick: () => void;
  onDownloadClick: () => void;
}

export function Header({ onRSVPClick, onDownloadClick }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  const headerBackground = useTransform(
    scrollY,
    [0, 100],
    ['rgba(4, 42, 82, 0)', 'rgba(4, 42, 82, 0.98)']
  );

  const headerShadow = useTransform(
    scrollY,
    [0, 100],
    ['0px 0px 0px rgba(0,0,0,0)', '0px 10px 30px rgba(4, 42, 82, 0.3)']
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Audience", href: "#audience" },
    { label: "Pricing", href: "#pricing" },
    { label: "Agenda", href: "#agenda" },
    { label: "Speakers", href: "#speakers" },
  ];

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-all"
      style={{
        backgroundColor: headerBackground,
        boxShadow: headerShadow,
      }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.a 
            href="#" 
            className="flex items-center gap-2 relative z-10"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.div
              className="relative"
              whileHover={{ rotate: [0, -5, 5, -5, 0] }}
              transition={{ duration: 0.5 }}
            >
              <img 
                src={logoImage} 
                alt="FinX Conclave & Awards" 
                className="h-12 md:h-14 w-auto"
              />
              <motion.div
                className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
                style={{ backgroundColor: 'var(--green)' }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [1, 0.7, 1]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="relative px-4 py-2 rounded-lg overflow-hidden group"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ 
                    background: 'linear-gradient(135deg, rgba(47, 160, 68, 0.1) 0%, rgba(4, 42, 82, 0.1) 100%)'
                  }}
                />
                <span 
                  className="relative z-10 transition-colors group-hover:text-white"
                  style={{ 
                    color: isScrolled ? 'white' : 'rgba(255, 255, 255, 0.9)',
                    fontFamily: 'var(--font-heading)',
                    fontWeight: '600'
                  }}
                >
                  {link.label}
                </span>
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5"
                  style={{ backgroundColor: 'var(--green)' }}
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  onClick={onRSVPClick}
                  className="gap-2 relative overflow-hidden group px-6 py-5"
                  style={{ 
                    background: 'linear-gradient(135deg, var(--green) 0%, #34d058 100%)',
                    color: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 8px 32px rgba(47, 160, 68, 0.4)'
                  }}
                >
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100"
                    style={{ 
                      background: 'linear-gradient(135deg, #34d058 0%, var(--green) 100%)'
                    }}
                    transition={{ duration: 0.3 }}
                  />
                  <Sparkles className="w-5 h-5 relative z-10" />
                  <span className="relative z-10" style={{ fontFamily: 'var(--font-heading)', fontWeight: '600' }}>
                    Register Now
                  </span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="relative z-10"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="relative overflow-hidden"
                  style={{ color: 'white' }}
                >
                  <motion.div
                    animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                  </motion.div>
                </Button>
              </motion.div>
            </SheetTrigger>
            <SheetContent 
              side="right" 
              className="w-80"
              style={{ 
                backgroundColor: 'var(--navy)',
                borderLeft: '1px solid rgba(47, 160, 68, 0.2)'
              }}
            >
              <nav className="flex flex-col gap-2 mt-8">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="px-4 py-3 rounded-xl text-white relative overflow-hidden group"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    whileHover={{ x: 10 }}
                  >
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100"
                      style={{ 
                        background: 'linear-gradient(135deg, rgba(47, 160, 68, 0.2) 0%, rgba(4, 42, 82, 0.2) 100%)'
                      }}
                    />
                    <span 
                      className="relative z-10"
                      style={{ fontFamily: 'var(--font-heading)', fontWeight: '600' }}
                    >
                      {link.label}
                    </span>
                    <motion.div
                      className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100"
                      initial={{ x: -10 }}
                      whileHover={{ x: 0 }}
                    >
                      <ArrowRight className="w-5 h-5" style={{ color: 'var(--green)' }} />
                    </motion.div>
                  </motion.a>
                ))}
                <motion.div
                  className="mt-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  <Button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onRSVPClick();
                    }}
                    className="w-full gap-2 py-6"
                    style={{ 
                      background: 'linear-gradient(135deg, var(--green) 0%, #34d058 100%)',
                      color: 'white',
                      borderRadius: '12px',
                      boxShadow: '0 8px 32px rgba(47, 160, 68, 0.4)'
                    }}
                  >
                    <Sparkles className="w-5 h-5" />
                    Register Now
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </motion.div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
