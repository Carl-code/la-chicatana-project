import { motion } from 'framer-motion';
import { Phone, Star, ChevronDown, Utensils } from 'lucide-react';

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image con overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')`,
          }}
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      {/* Elementos decorativos flotantes */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 right-10 w-32 h-32 bg-oaxaca-gold/10 rounded-full blur-3xl"
      />
      
      <motion.div
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ 
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-20 left-10 w-40 h-40 bg-oaxaca-sage/10 rounded-full blur-3xl"
      />

      {/* Contenido */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full mb-8"
          >
            <Star className="w-5 h-5 text-oaxaca-gold fill-oaxaca-gold" />
            <span className="font-sans text-base">Calificación 4.6 • 1,100+ reseñas</span>
          </motion.div>

          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-normal mb-6 text-balance tracking-wide">
            Restaurante<br />
            <span className="text-oaxaca-sand">La Chicatana</span>
          </h1>
          
          <p className="font-body text-xl md:text-2xl mb-10 max-w-2xl mx-auto text-balance leading-relaxed">
            Cocina oaxaqueña contemporánea en el corazón de Bahías de Huatulco
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.a
              href="tel:+529581164820"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-oaxaca-terracotta text-white px-8 py-4 rounded-full font-sans font-medium text-lg flex items-center gap-2 shadow-2xl hover:shadow-oaxaca-terracotta/50 transition-all"
            >
              <Phone size={20} />
              Reservar Ahora
            </motion.a>
            
            <motion.a
              href="#menu"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-full font-sans font-medium text-lg flex items-center gap-2 border-2 border-white/30 hover:bg-white/20 transition-all"
            >
              <Utensils size={20} />
              Ver Menú
            </motion.a>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown size={32} className="text-white/70" />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
