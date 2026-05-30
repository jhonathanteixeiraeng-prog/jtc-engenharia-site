import { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionLabel } from '@/components/ui/SectionLabel';
import {
  IconIndustria,
  IconComercio,
  IconCondominio,
  IconInstituicao,
  IconHospital,
  IconDatacenter,
} from '@/components/icons';

const setores = [
  {
    icon: IconIndustria,
    number: '01',
    title: 'Indústria',
    description: 'Projetos elétricos para plantas industriais, linhas de produção, subestações e sistemas de distribuição de média e alta tensão.',
    details: ['Subestações', 'Linhas de produção', 'Automação', 'Média tensão'],
  },
  {
    icon: IconComercio,
    number: '02',
    title: 'Comércio',
    description: 'Soluções elétricas para shoppings, lojas, supermercados e centros comerciais com foco em eficiência energética.',
    details: ['Shoppings', 'Lojas', 'Supermercados', 'Iluminação'],
  },
  {
    icon: IconCondominio,
    number: '03',
    title: 'Condomínios',
    description: 'Projetos e laudos para condomínios residenciais e comerciais, padronização e adequação às normas técnicas.',
    details: ['Residenciais', 'Comerciais', 'Laudos', 'Adequação'],
  },
  {
    icon: IconInstituicao,
    number: '04',
    title: 'Instituições',
    description: 'Engenharia elétrica para escolas, universidades, órgãos públicos e instituições de ensino e pesquisa.',
    details: ['Escolas', 'Universidades', 'Órgãos públicos', 'Pesquisa'],
  },
  {
    icon: IconHospital,
    number: '05',
    title: 'Hospitais e Clínicas',
    description: 'Instalações elétricas críticas para hospitais e clínicas, grupos geradores, nobreak e sistemas de segurança.',
    details: ['Energia crítica', 'Grupos geradores', 'Nobreak', 'Segurança'],
  },
  {
    icon: IconDatacenter,
    number: '06',
    title: 'Data Centers',
    description: 'Infraestrutura elétrica de alta confiabilidade para data centers, redundância e sistemas de refrigeração.',
    details: ['Redundância N+1', 'Precision cooling', 'UPS', 'Monitoramento'],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

function SetorCard({ setor }: { setor: typeof setores[0] }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = setor.icon;

  return (
    <motion.div
      variants={cardVariants}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-deep to-blue-primary transition-all duration-500 hover:-translate-y-2"
      style={{
        boxShadow: isHovered
          ? '0 20px 50px rgba(10, 27, 78, 0.3)'
          : '0 8px 30px rgba(10, 27, 78, 0.15)',
      }}
    >
      {/* Content */}
      <div className="p-8 relative z-10">
        {/* Number + Icon Row */}
        <div className="flex items-start justify-between mb-6">
          <span className="font-mono text-xs font-medium text-white/40">
            {setor.number}
          </span>
          <motion.div
            className="w-14 h-14 rounded-xl bg-orange-brand flex items-center justify-center shadow-lg"
            animate={{
              scale: isHovered ? 1.1 : 1,
              rotate: isHovered ? 8 : 0,
            }}
            transition={{ duration: 0.4 }}
          >
            <Icon className="w-7 h-7 text-white" />
          </motion.div>
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-2xl text-white mb-3 leading-tight">
          {setor.title}
        </h3>

        {/* Description */}
        <p className="text-white/70 text-sm font-body leading-relaxed mb-6">
          {setor.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {setor.details.map((detail) => (
            <span
              key={detail}
              className="text-xs font-body font-medium text-white/80 bg-white/10 rounded-md px-3 py-1.5 border border-white/10"
            >
              {detail}
            </span>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="pt-5 border-t border-white/10"
          animate={{ opacity: isHovered ? 1 : 0.7 }}
          transition={{ duration: 0.3 }}
        >
          <a
            href="#contato"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-sm font-body font-semibold text-orange-brand hover:text-yellow-gold transition-colors flex items-center gap-2"
          >
            Solicitar orçamento
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Decorative corner glow on hover */}
      <motion.div
        className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-orange-brand/10 blur-3xl pointer-events-none"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />
      <motion.div
        className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-blue-light/10 blur-3xl pointer-events-none"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />
    </motion.div>
  );
}

export function SetoresSection() {
  return (
    <section id="setores" className="bg-gray-50 py-24 md:py-32 overflow-hidden">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <SectionLabel text="SEGMENTOS ATENDIDOS" />
          <h2
            className="font-display font-bold text-gray-900 leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
          >
            Atuamos em Diversos Setores
          </h2>
          <p className="mt-4 text-gray-600 font-body max-w-[560px] mx-auto">
            Nossa experiência abrange múltiplos segmentos da indústria e do setor terciário, com soluções adaptadas a cada realidade.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {setores.map((setor) => (
            <SetorCard key={setor.title} setor={setor} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
