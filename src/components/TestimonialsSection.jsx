import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const TestimonialCard = ({ testimonial, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="bg-white p-8 rounded-2xl shadow-xl border border-oaxaca-sand/30 hover:shadow-2xl transition-shadow"
    >
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={20} className="text-oaxaca-gold fill-oaxaca-gold" />
        ))}
      </div>
      <p className="font-body text-gray-700 mb-6 italic leading-relaxed text-lg">
        "{testimonial.text}"
      </p>
      <p className="font-sans font-semibold text-oaxaca-black text-base">
        — {testimonial.name}
      </p>
    </motion.div>
  );
};

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "María González",
      text: "La atención de los dueños es excepcional. Cada platillo está perfectamente presentado y el sabor es increíble. ¡El mole es el mejor que he probado!",
      rating: 5
    },
    {
      name: "Carlos Ramírez",
      text: "Los mariscos son de altísima calidad y súper frescos. El ceviche y los camarones al coco son imperdibles. Ambiente perfecto para disfrutar en familia.",
      rating: 5
    },
    {
      name: "Ana Martínez",
      text: "El café y el chocolate caliente son deliciosos. El pan francés de coco del desayuno es espectacular. Servicio amable y profesional.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-white bg-pattern">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-7xl font-normal text-oaxaca-black mb-6 tracking-wide">
            Lo Que Dicen Nuestros Clientes
          </h2>
          <div className="w-24 h-1 bg-oaxaca-terracotta mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
