import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { AppButton } from '@/components/ui/AppButton';

export function CTASection() {
  return (
    <section className="relative py-24 md:py-28 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-primary to-blue-deep" />

      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      <Container className="relative z-10">
        <div className="max-w-[700px] mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="font-display font-bold text-white leading-tight"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
          >
            Pronto para Elevar a Eficiência da Sua Instalação Elétrica?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-5 text-white/75 font-body text-base max-w-[520px] mx-auto"
          >
            Entre em contato conosco e receba uma proposta técnica detalhada para o seu projeto.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9"
          >
            <AppButton variant="primary" size="lg" href="#contato">
              Falar com um Especialista
            </AppButton>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
