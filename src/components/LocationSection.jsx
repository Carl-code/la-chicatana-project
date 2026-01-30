import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';

const LocationSection = () => {
  return (
    <section id="ubicacion" className="py-20 md:py-32 bg-gradient-to-br from-oaxaca-black to-oaxaca-forest text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-7xl font-normal mb-6 tracking-wide">
            Visítanos
          </h2>
          <div className="w-24 h-1 bg-oaxaca-gold mx-auto mb-8" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-oaxaca-gold mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-display text-2xl font-normal mb-2 tracking-wide">Dirección</h3>
                <p className="font-body text-white/90 text-lg leading-relaxed">
                  Bugambilia 203, La Crucecita<br />
                  70987 Bahías de Huatulco, Oaxaca<br />
                  Dentro del Hotel Nonni
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="w-6 h-6 text-oaxaca-gold mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-display text-2xl font-normal mb-2 tracking-wide">Horario</h3>
                <p className="font-body text-white/90 text-lg leading-relaxed">
                  Lunes a Domingo<br />
                  8:00 AM - 10:00 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-oaxaca-gold mt-1 flex-shrink-0" />
              <div>
                <h3 className="font-display text-2xl font-normal mb-2 tracking-wide">Contacto</h3>
                <a 
                  href="tel:+529581164820" 
                  className="font-body text-white/90 hover:text-oaxaca-gold transition-colors text-lg"
                >
                  958 116 4820
                </a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Restaurante+La+Chicatana+Huatulco"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-oaxaca-gold text-oaxaca-black px-6 py-3 rounded-full font-sans font-semibold hover:bg-oaxaca-sand transition-all hover:scale-105"
              >
                <Navigation size={20} />
                Cómo Llegar
              </a>
              <a
                href="tel:+529581164820"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-full font-sans font-semibold border-2 border-white/30 hover:bg-white/20 transition-all"
              >
                <Phone size={20} />
                Llamar Ahora
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl overflow-hidden shadow-2xl h-96"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3834.234!2d-96.1323!3d15.7654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDQ1JzU1LjQiTiA5NsKwMDcnNTYuMyJX!5e0!3m2!1ses!2smx!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de Restaurante La Chicatana"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
