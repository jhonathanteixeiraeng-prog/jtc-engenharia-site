import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionLabel } from '@/components/ui/SectionLabel';

const diferenciais = [
  {
    number: '01',
    title: 'Equipe Especializada',
    description:
      'Engenheiros eletricistas e técnicos certificados com vasta experiência em projetos de alta complexidade.',
  },
  {
    number: '02',
    title: 'Conformidade Garantida',
    description:
      'Todos os projetos seguem rigorosamente as normas NBR, NR-10, NBR 5419 e demais regulamentações técnicas.',
  },
  {
    number: '03',
    title: 'Atendimento Integrado',
    description:
      'Acompanhamento completo desde o projeto até a execução, com suporte técnico contínuo pós-entrega.',
  },
  {
    number: '04',
    title: 'Soluções Personalizadas',
    description:
      'Cada projeto é desenvolvido sob medida, considerando as necessidades específicas e o contexto operacional do cliente.',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export function DiferenciaisSection() {
  return (
    <section id="diferenciais" className="bg-blue-deep py-24 md:py-32">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <SectionLabel text="POR QUE A JTC" />
          <h2
            className="font-display font-bold text-white leading-tight max-w-[600px]"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
          >
            Diferenciais que Garantem Resultados
          </h2>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {diferenciais.map((item) => (
            <motion.div
              key={item.number}
              variants={cardVariants}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-10 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1"
            >
              <span className="font-mono font-medium text-4xl md:text-5xl text-orange-brand">
                {item.number}
              </span>
              <h3 className="font-display font-semibold text-xl text-white mt-4 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-400 font-body text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
