import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionLabel } from '@/components/ui/SectionLabel';

const clients = [
  { name: 'Petrobras', logo: '/images/clientes/petrobras.png' },
  { name: 'Vivara', logo: '/images/clientes/vivara.png' },
  { name: 'Iberostar Grand Amazon', logo: '/images/clientes/iberostar.png' },
  { name: 'SuperFrio', logo: '/images/clientes/superfrio.png' },
  { name: 'Baratão da Carne', logo: '/images/clientes/baratao.png' },
  { name: 'Nova Era', logo: '/images/clientes/nova-era-jtc.png' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function ClientsSection() {
  return (
    <section className="bg-gray-50 py-24 md:py-32 overflow-hidden">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <SectionLabel text="PRINCIPAIS CLIENTES" />
          <h2
            className="font-display font-bold text-gray-900 leading-tight max-w-[600px]"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
          >
            Indústrias e operações{' '}
            <span className="text-orange-brand">de referência.</span>
          </h2>
        </motion.div>

        {/* Client Logos Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {clients.map((client) => (
            <motion.div
              key={client.name}
              variants={cardVariants}
              className="group bg-white border border-gray-200 rounded-xl p-6 md:p-8 flex items-center justify-center aspect-[4/3] transition-all duration-300 hover:-translate-y-1 hover:shadow-card hover:border-orange-brand/30"
            >
              <img
                src={client.logo}
                alt={client.name}
                className="max-w-[85%] max-h-[65%] object-contain transition-all duration-300 opacity-80 group-hover:opacity-100"
                loading="lazy"
              />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
