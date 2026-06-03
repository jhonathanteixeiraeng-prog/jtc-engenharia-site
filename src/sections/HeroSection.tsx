import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { AppButton } from '@/components/ui/AppButton';

const stats = [
  { number: '8+', label: 'Anos de Experiência' },
  { number: '500+', label: 'Projetos Entregues' },
  { number: '100%', label: 'Compromisso com Normas Técnicas' },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Subestação elétrica industrial"
          className="w-full h-full object-cover" loading="lazy"
        />
        {/* Dark blue overlay */}
        <div className="absolute inset-0 bg-blue-deep/75" />
      </div>

      {/* Grid Overlay */}
      <div
        className="absolute inset-0 animate-grid-pulse"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <Container className="relative z-10 text-center pt-24 pb-36">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <span className="w-4 h-[2px] bg-orange-brand" />
          <span className="text-xs font-body font-semibold uppercase tracking-[0.08em] text-orange-brand">
            ENGENHARIA ELÉTRICA | DESDE 2018
          </span>
          <span className="w-4 h-[2px] bg-orange-brand" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 1, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="font-display font-bold text-white leading-[1.1] max-w-[900px] mx-auto"
          style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.5rem)' }}
        >
          Soluções em Engenharia Elétrica que{' '}
          <span className="text-orange-brand">Potencializam</span> Seu Negócio
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-6 text-lg text-gray-400 max-w-[640px] mx-auto font-body leading-relaxed"
        >
          Projetos elétricos, laudos técnicos, SPDA, eficiência energética e consultoria especializada para indústrias, comércios e condomínios.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <AppButton variant="primary" size="lg" href="#contato">
            Solicitar Orçamento
          </AppButton>
          <AppButton variant="outline-white" size="lg" href="#servicos">
            Nossos Serviços
          </AppButton>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-16 md:mt-20"
        >
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-[800px] mx-auto">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-mono font-medium text-2xl md:text-4xl text-orange-brand">
                  {stat.number}
                </div>
                <div className="text-xs md:text-sm text-gray-400 mt-1 font-body">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
