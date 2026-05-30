import { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { AppButton } from '@/components/ui/AppButton';
import {
  IconPhone,
  IconWhatsapp,
  IconEmail,
  IconLocation,
} from '@/components/icons';

const contactInfo = [
  {
    icon: IconPhone,
    label: 'Telefone',
    value: '(92) 8136-6121',
  },
  {
    icon: IconWhatsapp,
    label: 'WhatsApp',
    value: '(92) 98136-6121',
  },
  {
    icon: IconEmail,
    label: 'E-mail',
    value: 'comercial@jtcengenharia.com',
  },
  {
    icon: IconLocation,
    label: 'Endereço',
    value: 'Av Duque de Caxias, 816 - Sala 101 - Centro - Manaus/AM',
  },
];

const serviceOptions = [
  'Projetos Elétricos',
  'Laudos Técnicos',
  'SPDA',
  'Eficiência Energética',
  'Banco de Capacitores',
  'Consultoria',
  'Outro',
];

export function ContatoSection() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    empresa: '',
    servico: '',
    mensagem: '',
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulação de envio - integrar com backend real
    setTimeout(() => {
      setStatus('success');
      setFormData({ nome: '', email: '', telefone: '', empresa: '', servico: '', mensagem: '' });
    }, 1500);
  };

  return (
    <section id="contato" className="bg-white py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <SectionLabel text="CONTATO" />
            <h2
              className="font-display font-bold text-gray-900 leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
            >
              Fale com a JTC Engenharia
            </h2>
            <p className="mt-4 text-gray-600 font-body">
              Estamos prontos para atender sua demanda. Entre em contato e nossa equipe retornará em breve.
            </p>

            {/* Contact Items */}
            <div className="mt-10 space-y-6">
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-lg bg-blue-primary/5 flex items-center justify-center text-blue-primary flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-body uppercase tracking-wide">
                        {item.label}
                      </p>
                      <p className="text-gray-900 font-medium font-body">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-gray-50 border border-gray-200 rounded-2xl p-8 md:p-10 space-y-5"
            >
              <div>
                <label className="block text-sm font-medium text-gray-600 font-body mb-1.5">
                  Nome
                </label>
                <input
                  type="text"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-body text-gray-900 focus:outline-none focus:border-blue-primary focus:ring-2 focus:ring-blue-primary/15 transition-all"
                  placeholder="Seu nome completo"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 font-body mb-1.5">
                  E-mail
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-body text-gray-900 focus:outline-none focus:border-blue-primary focus:ring-2 focus:ring-blue-primary/15 transition-all"
                  placeholder="seu@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 font-body mb-1.5">
                  Telefone
                </label>
                <input
                  type="tel"
                  name="telefone"
                  value={formData.telefone}
                  onChange={handleChange}
                  className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-body text-gray-900 focus:outline-none focus:border-blue-primary focus:ring-2 focus:ring-blue-primary/15 transition-all"
                  placeholder="(92) 98136-6121"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 font-body mb-1.5">
                  Empresa
                </label>
                <input
                  type="text"
                  name="empresa"
                  value={formData.empresa}
                  onChange={handleChange}
                  className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-body text-gray-900 focus:outline-none focus:border-blue-primary focus:ring-2 focus:ring-blue-primary/15 transition-all"
                  placeholder="Nome da empresa"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 font-body mb-1.5">
                  Tipo de Serviço
                </label>
                <select
                  name="servico"
                  value={formData.servico}
                  onChange={handleChange}
                  className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-body text-gray-900 focus:outline-none focus:border-blue-primary focus:ring-2 focus:ring-blue-primary/15 transition-all appearance-none cursor-pointer"
                >
                  <option value="">Selecione um serviço</option>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-600 font-body mb-1.5">
                  Mensagem
                </label>
                <textarea
                  name="mensagem"
                  value={formData.mensagem}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm font-body text-gray-900 focus:outline-none focus:border-blue-primary focus:ring-2 focus:ring-blue-primary/15 transition-all resize-none"
                  placeholder="Descreva sua necessidade..."
                />
              </div>

              {status === 'success' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-green-700 text-sm font-body text-center">
                  Mensagem enviada com sucesso! Entraremos em contato em breve.
                </div>
              )}

              {status === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-red-700 text-sm font-body text-center">
                  Ocorreu um erro ao enviar. Tente novamente.
                </div>
              )}

              <AppButton
                type="submit"
                variant="secondary"
                size="lg"
                className="w-full"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'Enviando...' : 'Enviar Mensagem'}
              </AppButton>
            </form>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
