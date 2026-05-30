import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionLabel } from '@/components/ui/SectionLabel';

const normas = [
  { codigo: 'NBR 5410', descricao: 'Instalações Elétricas' },
  { codigo: 'NBR 5419', descricao: 'SPDA' },
  { codigo: 'NR-10', descricao: 'Segurança em Instalações' },
  { codigo: 'NBR 14039', descricao: 'Média Tensão' },
  { codigo: 'NBR 13570', descricao: 'Baixa Tensão' },
  { codigo: 'NBR 15703', descricao: 'Proteção Contra Surto' },
  { codigo: 'ANEEL', descricao: 'Regulamentação' },
  { codigo: 'NR-35', descricao: 'Trabalho em Altura' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const badgeVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function NormasSection() {
  return (
    <section className="bg-gray-50 py-20 md:py-24">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <SectionLabel text="CONFORMIDADE" />
          <h2
            className="font-display font-bold text-gray-900 leading-tight"
            style={{ fontSize: 'clamp(1.6rem, 3vw, 2.8rem)' }}
          >
            Adequação às Principais Normas Técnicas
          </h2>
        </motion.div>

        {/* Normas Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="flex flex-wrap justify-center gap-3"
        >
          {normas.map((norma) => (
            <motion.div
              key={norma.codigo}
              variants={badgeVariants}
              className="group bg-white border border-gray-200 rounded-lg px-5 py-3 transition-all duration-200 hover:border-blue-primary hover:bg-blue-primary/5 cursor-default"
            >
              <span className="font-mono font-medium text-sm text-blue-primary">
                {norma.codigo}
              </span>
              <span className="text-gray-400 text-xs ml-2 font-body">
                {norma.descricao}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
