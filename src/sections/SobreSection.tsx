import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { IconCheck } from '@/components/icons';

const valores = [
  'Segurança em primeiro lugar — em todos os projetos',
  'Conformidade total com normas técnicas vigentes',
  'Compromisso com prazos e qualidade',
  'Transparência em custos e processos',
];

export function SobreSection() {
  return (
    <section id="sobre" className="bg-white py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <SectionLabel text="QUEM SOMOS" />
            <h2
              className="font-display font-bold text-gray-900 leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
            >
              Excelência Técnica em Cada Projeto
            </h2>
            <p className="mt-6 text-gray-600 font-body leading-relaxed">
              A JTC Engenharia é uma empresa especializada em engenharia elétrica, com atuação em projetos industriais, comerciais e residenciais. Nossa equipe multidisciplinar combina experiência técnica com inovação para entregar soluções seguras e eficientes.
            </p>
            <p className="mt-4 text-gray-600 font-body leading-relaxed">
              Atuamos em todas as fases do projeto — desde o estudo preliminar até a execução e comissionamento — garantindo conformidade com as normas ABNT, ANEEL e órgãos fiscalizadores. Nosso compromisso é com a segurança, a qualidade e a satisfação de nossos clientes.
            </p>

            {/* Valores */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-10 space-y-4"
            >
              {valores.map((valor) => (
                <div key={valor} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-orange-brand/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <IconCheck className="w-3 h-3 text-orange-brand" />
                  </div>
                  <span className="text-gray-900 font-medium text-[15px] font-body">
                    {valor}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] lg:aspect-[4/5]">
              <img
                src="/images/sobre-jtc-gerador.jpg"
                alt="Técnico JTC Engenharia operando gerador diesel em instalação industrial"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-orange-brand/10 rounded-xl -z-10" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-blue-primary/10 rounded-lg -z-10" />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
