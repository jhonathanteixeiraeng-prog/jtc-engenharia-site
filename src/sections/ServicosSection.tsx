import { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionLabel } from '@/components/ui/SectionLabel';
import {
  IconProjetos,
  IconLaudos,
  IconSpda,
  IconEficiencia,
  IconCapacitores,
  IconConsultoria,
} from '@/components/icons';

const services = [
  {
    icon: IconProjetos,
    title: 'Projetos Elétricos',
    description:
      'Elaboração de projetos elétricos industriais, comerciais e residenciais com total conformidade às normas técnicas brasileiras.',
    details: ['Projeto executivo', 'Memorial de cálculo', 'Diagramas unifilares', 'Especificação de materiais'],
    image: '/images/serv-projetos.jpg',
  },
  {
    icon: IconLaudos,
    title: 'Laudos Técnicos',
    description:
      'Laudos de instalações elétricas, inspeções prediais e pareceres técnicos assinados por engenheiros habilitados.',
    details: ['Laudo de instalações', 'Inspeção predial', 'Parecer técnico', 'Atestado de capacidade'],
    image: '/images/serv-laudos.jpg',
  },
  {
    icon: IconSpda,
    title: 'SPDA — Sistema de Proteção',
    description:
      'Projeto, instalação e manutenção de sistemas de proteção contra descargas atmosféricas conforme NBR 5419.',
    details: ['Projeto de SPDA', 'Instalação', 'Manutenção preventiva', 'Aterramento'],
    image: '/images/serv-spda.jpg',
  },
  {
    icon: IconEficiencia,
    title: 'Eficiência Energética',
    description:
      'Auditorias energéticas, análise de consumo e propostas de redução de custos com energia elétrica.',
    details: ['Auditoria energética', 'Análise de fatura', 'Plano de redução', 'Monitoramento'],
    image: '/images/serv-eficiencia.jpg',
  },
  {
    icon: IconCapacitores,
    title: 'Banco de Capacitores',
    description:
      'Dimensionamento e instalação de bancos de capacitores para correção do fator de potência e redução de multas.',
    details: ['Dimensionamento', 'Correção fator de potência', 'Redução de multas', 'Monitoramento'],
    image: '/images/serv-capacitores.jpg',
  },
  {
    icon: IconConsultoria,
    title: 'Consultoria Técnica',
    description:
      'Assessoria especializada em engenharia elétrica, conformidade regulatória e otimização de instalações.',
    details: ['Assessoria técnica', 'Conformidade regulatória', 'Otimização', 'Treinamento NR-10'],
    image: '/images/serv-consultoria.jpg',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = service.icon;

  return (
    <motion.div
      variants={cardVariants}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2"
    >
      {/* Image Section */}
      <div className="relative h-52 overflow-hidden">
        <motion.img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.08 : 1 }}
          transition={{ duration: 0.6 }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-deep via-blue-deep/50 to-transparent" />

        {/* Number Badge */}
        <div className="absolute top-4 left-4">
          <span className="font-mono text-xs font-medium text-white/70 bg-white/10 backdrop-blur-sm border border-white/20 rounded-md px-2.5 py-1">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Icon floating */}
        <motion.div
          className="absolute bottom-4 right-4 w-14 h-14 rounded-xl bg-orange-brand flex items-center justify-center shadow-lg"
          animate={{ y: isHovered ? -4 : 0, rotate: isHovered ? 5 : 0 }}
          transition={{ duration: 0.4 }}
        >
          <Icon className="w-7 h-7 text-white" />
        </motion.div>

        {/* Title over image */}
        <div className="absolute bottom-4 left-4 right-20">
          <h3 className="font-display font-bold text-xl text-white leading-tight">
            {service.title}
          </h3>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <p className="text-gray-600 text-sm font-body leading-relaxed">
          {service.description}
        </p>

        {/* Tags / Details */}
        <motion.div
          className="mt-4 flex flex-wrap gap-2"
          initial={false}
          animate={{ opacity: isHovered ? 1 : 0.8 }}
        >
          {service.details.map((detail) => (
            <span
              key={detail}
              className="text-xs font-body font-medium text-blue-primary bg-blue-primary/8 rounded-md px-2.5 py-1 border border-blue-primary/10"
            >
              {detail}
            </span>
          ))}
        </motion.div>

        {/* Bottom Action */}
        <motion.div
          className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between"
          animate={{ y: isHovered ? 0 : 4, opacity: isHovered ? 1 : 0.6 }}
          transition={{ duration: 0.3 }}
        >
          <a
            href="#contato"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-sm font-body font-semibold text-orange-brand hover:text-orange-600 transition-colors flex items-center gap-1.5"
          >
            Solicitar orçamento
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function ServicosSection() {
  return (
    <section id="servicos" className="bg-gray-50 py-24 md:py-32 overflow-hidden">
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <SectionLabel text="NOSSOS SERVIÇOS" />
          <h2
            className="font-display font-bold text-gray-900 leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
          >
            Engenharia Elétrica Completa
          </h2>
          <p className="mt-4 text-gray-600 font-body max-w-[600px] mx-auto">
            Oferecemos soluções técnicas integradas em engenharia elétrica, com foco em segurança, conformidade normativa e eficiência operacional.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
