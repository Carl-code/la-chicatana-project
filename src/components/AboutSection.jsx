import { motion } from 'framer-motion';
import { Wine, Utensils, Coffee, Star } from 'lucide-react';

const FeatureCard = ({ icon, title, description, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -5 }}
      className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all border border-gray-100"
    >
      <div className="text-oaxaca-terracotta mb-4">
        {icon}
      </div>
      <h3 className="font-display text-3xl font-normal text-oaxaca-black mb-3 tracking-wide">
        {title}
      </h3>
      <p className="font-body text-gray-600 leading-relaxed text-lg">
        {description}
      </p>
    </motion.div>
  );
};

const AboutSection = () => {
  return (
    <section id="nosotros" className="py-20 md:py-32 bg-white bg-pattern relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-oaxaca-sand/20 rounded-full blur-3xl -z-0" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-7xl font-normal text-oaxaca-black mb-6 tracking-wide">
            Sobre Nosotros
          </h2>
          <div className="w-24 h-1 bg-oaxaca-terracotta mx-auto mb-8" />
          <p className="font-body text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            En el corazón de Hotel Nonni, ofrecemos una experiencia gastronómica única que celebra 
            los sabores auténticos de Oaxaca con un toque contemporáneo.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            icon={<Wine size={40} />}
            title="Identidad Oaxaqueña"
            description="Ingredientes regionales, moles tradicionales y mezcal artesanal que cuentan la historia de nuestra tierra."
            delay={0.2}
          />
          <FeatureCard
            icon={<Utensils size={40} />}
            title="Mariscos Frescos"
            description="La mejor selección de productos del mar, preparados con técnicas contemporáneas y sabor tradicional."
            delay={0.4}
          />
          <FeatureCard
            icon={<Coffee size={40} />}
            title="De la Mañana a la Noche"
            description="Desayunos irresistibles, comidas memorables y cenas bajo las estrellas. Abiertos de 8:00 AM a 10:00 PM."
            delay={0.6}
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-wrap justify-center gap-8 bg-oaxaca-sand/20 backdrop-blur-sm px-10 py-8 rounded-2xl">
            <div className="text-center">
              <div className="text-4xl font-display font-normal text-oaxaca-terracotta tracking-wide">4.6★</div>
              <div className="text-base font-sans text-gray-600 mt-1">Calificación</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-normal text-oaxaca-terracotta tracking-wide">1,100+</div>
              <div className="text-base font-sans text-gray-600 mt-1">Reseñas</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
