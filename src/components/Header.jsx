import { motion } from 'framer-motion';
import { Sparkles, Menu as MenuIcon, X } from 'lucide-react';

const Header = ({ headerOpacity, mobileMenuOpen, setMobileMenuOpen }) => {
  return (
    <>
      <motion.header 
        style={{ opacity: headerOpacity }}
        className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md shadow-md"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Sparkles className="w-7 h-7 text-oaxaca-terracotta" />
              <h1 className="text-3xl font-display font-normal text-oaxaca-black tracking-wide">
                La Chicatana
              </h1>
            </div>
            
            <nav className="hidden md:flex items-center gap-8 font-sans text-base">
              <a href="#inicio" className="hover:text-oaxaca-terracotta transition-colors">Inicio</a>
              <a href="#nosotros" className="hover:text-oaxaca-terracotta transition-colors">Nosotros</a>
              <a href="#menu" className="hover:text-oaxaca-terracotta transition-colors">Menú</a>
              <a href="#galeria" className="hover:text-oaxaca-terracotta transition-colors">Galería</a>
              <a href="#ubicacion" className="hover:text-oaxaca-terracotta transition-colors">Ubicación</a>
              <a 
                href="tel:+529581164820" 
                className="bg-oaxaca-terracotta text-white px-6 py-2.5 rounded-full hover:bg-oaxaca-clay transition-all hover:scale-105 font-medium"
              >
                Reservar
              </a>
            </nav>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-oaxaca-black"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          className="fixed inset-0 z-40 bg-white md:hidden"
        >
          <nav className="flex flex-col items-center justify-center h-full gap-8 font-sans text-xl">
            <a href="#inicio" onClick={() => setMobileMenuOpen(false)} className="hover:text-oaxaca-terracotta transition-colors">Inicio</a>
            <a href="#nosotros" onClick={() => setMobileMenuOpen(false)} className="hover:text-oaxaca-terracotta transition-colors">Nosotros</a>
            <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="hover:text-oaxaca-terracotta transition-colors">Menú</a>
            <a href="#galeria" onClick={() => setMobileMenuOpen(false)} className="hover:text-oaxaca-terracotta transition-colors">Galería</a>
            <a href="#ubicacion" onClick={() => setMobileMenuOpen(false)} className="hover:text-oaxaca-terracotta transition-colors">Ubicación</a>
            <a 
              href="tel:+529581164820" 
              className="bg-oaxaca-terracotta text-white px-8 py-3 rounded-full hover:bg-oaxaca-clay transition-all font-medium"
            >
              Reservar
            </a>
          </nav>
        </motion.div>
      )}
    </>
  );
};

export default Header;
