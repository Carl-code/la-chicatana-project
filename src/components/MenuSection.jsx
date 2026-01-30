import { motion } from 'framer-motion';
import { Utensils, Coffee, Fish, Soup, Salad, Beef, Dessert, Wine } from 'lucide-react';

// Iconos por categoría de platillo
const categoryIcons = {
  'Desayuno': Coffee,
  'Platillo Fuerte': Beef,
  'Mariscos': Fish,
  'Sopas': Soup,
  'Entradas': Salad,
  'Bebidas': Wine,
  'Postres': Dessert,
};

const DishCard = ({ dish, index }) => {
  const IconComponent = categoryIcons[dish.category] || Utensils;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -5 }}
      className="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:border-oaxaca-gold/50 transition-all"
    >
      <div className="flex items-start gap-4 mb-3">
        <div className="flex-shrink-0 w-12 h-12 bg-oaxaca-gold/20 rounded-lg flex items-center justify-center">
          <IconComponent className="w-6 h-6 text-oaxaca-gold" />
        </div>
        <div className="flex-1">
          <h3 className="font-display text-2xl font-normal text-white tracking-wide mb-1">
            {dish.name}
          </h3>
          <span className="inline-block text-sm font-sans text-oaxaca-sand bg-oaxaca-sand/10 px-3 py-1 rounded-full">
            {dish.category}
          </span>
        </div>
        <span className="font-sans font-semibold text-oaxaca-gold whitespace-nowrap text-lg">
          {dish.price}
        </span>
      </div>
    </motion.div>
  );
};

const MenuSection = () => {
  const dishes = [
    { name: "Pan Francés de Coco", category: "Desayuno", price: "$180" },
    { name: "Carne Asada con Enchiladas de Mole", category: "Platillo Fuerte", price: "$320" },
    { name: "Camarones al Coco", category: "Mariscos", price: "$280" },
    { name: "Caldo de Mariscos", category: "Sopas", price: "$250" },
    { name: "Ceviche de Pescado", category: "Mariscos", price: "$220" },
    { name: "Atún Sellado", category: "Platillo Fuerte", price: "$310" },
    { name: "Botana Oaxaqueña", category: "Entradas", price: "$240" },
    { name: "Huevos Mutuleños", category: "Desayuno", price: "$170" },
    { name: "Mezcal Margarita", category: "Bebidas", price: "$150" },
    { name: "Pie de Oreo", category: "Postres", price: "$120" },
  ];

  return (
    <section id="menu" className="py-20 md:py-32 bg-gradient-to-br from-oaxaca-forest to-oaxaca-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grain" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-7xl font-normal mb-6 tracking-wide">
            Menú Destacado
          </h2>
          <div className="w-24 h-1 bg-oaxaca-gold mx-auto mb-8" />
          <p className="font-body text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Una selección de nuestros platillos más emblemáticos que celebran la riqueza 
            gastronómica de Oaxaca y los sabores del mar.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {dishes.map((dish, index) => (
            <DishCard key={index} dish={dish} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <a
            href="https://drive.google.com/file/d/MENU-COMPLETO"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-oaxaca-gold text-oaxaca-black px-8 py-4 rounded-full font-sans font-semibold text-lg hover:bg-oaxaca-sand transition-all hover:scale-105"
          >
            <Utensils size={20} />
            Ver Menú Completo
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default MenuSection;
