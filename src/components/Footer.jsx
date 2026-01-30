import { Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-oaxaca-black text-white py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-3 justify-center md:justify-start mb-3">
              <Sparkles className="w-6 h-6 text-oaxaca-gold" />
              <h3 className="text-3xl font-display font-normal tracking-wide">La Chicatana</h3>
            </div>
            <p className="font-body text-white/70 text-lg">
              Cocina oaxaqueña contemporánea
            </p>
          </div>

          <div className="flex gap-8 font-sans text-base">
            <a href="#inicio" className="hover:text-oaxaca-gold transition-colors">Inicio</a>
            <a href="#nosotros" className="hover:text-oaxaca-gold transition-colors">Nosotros</a>
            <a href="#menu" className="hover:text-oaxaca-gold transition-colors">Menú</a>
            <a href="#ubicacion" className="hover:text-oaxaca-gold transition-colors">Ubicación</a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="font-body text-white/60 text-base">
            © 2026 Restaurante La Chicatana. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
