import { useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/ui/Container';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { ArticleModal } from '@/components/ArticleModal';

const articles = [
  {
    image: '/images/blog-nr10.jpg',
    category: 'Segurança',
    readTime: '6 min',
    title: 'NR-10: Guia Completo de Segurança em Instalações Elétricas',
    excerpt:
      'Entenda os principais requisitos da Norma Regulamentadora 10 e como garantir a segurança dos trabalhadores em instalações elétricas industriais e comerciais.',
    content: `
      <p>A <strong>Norma Regulamentadora 10 (NR-10)</strong> estabelece os requisitos e condições mínimas para a segurança em instalações elétricas, visando garantir a integridade física dos trabalhadores que operam em ambientes com exposição a riscos elétricos.</p>

      <h3>O que é a NR-10?</h3>
      <p>A NR-10 foi criada pelo Ministério do Trabalho e Emprego para regulamentar as atividades e operações em instalações elétricas. Ela se aplica a todas as fases do trabalho — desde o projeto até a execução, operação e manutenção de sistemas elétricos.</p>

      <h3>Principais requisitos da norma</h3>
      <ul>
        <li><strong>Trabalhos autorizados apenas por pessoal qualificado:</strong> Somente trabalhadores habilitados e com treinamento específico podem executar serviços em instalações elétricas energizadas.</li>
        <li><strong>Equipamentos de proteção individual (EPIs):</strong> Uso obrigatório de luvas isolantes, capacetes, botas, mantas e outros equipamentos adequados à tensão e ao tipo de trabalho.</li>
        <li><strong>Sinalização de segurança:</strong> Áreas de risco devem ser claramente identificadas com placas e barreiras físicas.</li>
        <li><strong>Procedimentos de trabalho:</strong> Elaboração de documentos que descrevem passo a passo as operações, incluindo análise de risco e medidas de controle.</li>
        <li><strong>Bloqueio e etiquetagem (Lockout/Tagout):</strong> Procedimento obrigatório para garantir que circuitos fiquem desenergizados durante manutenções.</li>
      </ul>

      <h3>Quem precisa se adequar?</h3>
      <p>Todas as empresas que possuam instalações elétricas — sejam industriais, comerciais ou prediais — devem estar em conformidade com a NR-10. A inadequação pode resultar em multas, interdições e, principalmente, acidentes graves ou fatais.</p>

      <h3>Como a JTC pode ajudar?</h3>
      <p>A JTC Engenharia oferece serviços completos de adequação à NR-10, incluindo laudo técnico, treinamento de equipes, elaboração de procedimentos e consultoria para garantir que sua empresa esteja em total conformidade com a legislação vigente.</p>

      <p><strong>Não espere um acidente para agir.</strong> Entre em contato com a JTC e garanta a segurança da sua instalação elétrica.</p>
    `,
  },
  {
    image: '/images/blog-termografia-real.jpg',
    category: 'Inspeção Técnica',
    readTime: '5 min',
    title: 'Termografia para Identificação de Falhas Elétricas',
    excerpt:
      'A termografia infravermelha é uma técnica não destrutiva essencial para detectar pontos quentes, conexões soltas e sobrecargas antes que causem danos.',
    content: `
      <p>A <strong>termografia infravermelha</strong> é uma das ferramentas mais eficazes na manutenção preventiva de instalações elétricas. Através de câmeras térmicas de alta precisão, é possível visualizar a distribuição de temperatura em equipamentos e identificar anomalias antes que evoluam para falhas graves.</p>

      <h3>Como funciona a termografia?</h3>
      <p>Todo objeto com temperatura acima do zero absoluto emite radiação infravermelha. As câmeras térmicas captam essa radiação e convertem em imagens visuais colorizadas, onde cada cor representa uma faixa de temperatura. Pontos mais quentes aparecem em tons de vermelho, laranja e branco, enquanto áreas frias aparecem em azul e roxo.</p>

      <h3>O que a termografia pode detectar?</h3>
      <ul>
        <li><strong>Conexões soltas ou oxidadas:</strong> Pontos de resistência elétrica elevada que geram calor excessivo.</li>
        <li><strong>Sobrecargas:</strong> Componentes operando acima da capacidade nominal, indicando sobrecarga no circuito.</li>
        <li><strong>Desequilíbrio de fases:</strong> Diferenças de temperatura entre fases que indicam problemas de carga.</li>
        <li><strong>Falhas em disjuntores e contatores:</strong> Componentes defeituosos que geram calor anormal.</li>
        <li><strong>Problemas em rolamentos de motores:</strong> Atrito excessivo que indica necessidade de lubrificação ou substituição.</li>
      </ul>

      <h3>Vantagens da inspeção termográfica</h3>
      <ul>
        <li>Técnica <strong>não destrutiva</strong> — não requer desligamento do equipamento</li>
        <li>Identificação de problemas <strong>antes da falha</strong></li>
        <li><strong>Redução de custos</strong> com manutenção corretiva</li>
        <li>Aumento da <strong>vida útil dos equipamentos</strong></li>
        <li>Conformidade com as <strong>normas técnicas NBR e NR-10</strong></li>
      </ul>

      <h3>Periodicidade recomendada</h3>
      <p>A NBR 5419 e boas práticas de manutenção recomendam inspeções termográficas de <strong>6 em 6 meses</strong> para instalações industriais e de <strong>12 em 12 meses</strong> para instalações comerciais e prediais.</p>

      <h3>A JTC realiza inspeção termográfica</h3>
      <p>Nossa equipe utiliza câmeras termográficas de alta resolução e emite laudos técnicos detalhados com imagens, medições de temperatura e recomendações corretivas. Todos os laudos são assinados por engenheiros eletricistas habilitados.</p>
    `,
  },
  {
    image: '/images/blog-eficiencia.jpg',
    category: 'Eficiência Energética',
    readTime: '7 min',
    title: 'Eficiência Energética Industrial: Como Reduzir Custos',
    excerpt:
      'Descubra estratégias práticas para reduzir o consumo de energia elétrica na indústria, desde a correção do fator de potência até o uso de energia renovável.',
    content: `
      <p>A <strong>eficiência energética</strong> é uma das maiores oportunidades de redução de custos para indústrias no Brasil. Com a tarifa de energia elétrica entre as mais altas do mundo, cada quilowatt-hora economizado representa economia real no resultado final da empresa.</p>

      <h3>1. Correção do fator de potência</h3>
      <p>O fator de potência mede a eficiência com que a energia elétrica é convertida em trabalho útil. Quando está abaixo de 0,92, a concessionária aplica multas que podem chegar a <strong>até 40% da conta de luz</strong>. A instalação de bancos de capacitores corretamente dimensionados resolve esse problema e elimina as multas.</p>

      <h3>2. Substituição de iluminação</h3>
      <p>A troca de lâmpadas fluorescentes e vapor de sódio por <strong>LEDs de alta eficiência</strong> pode reduzir o consumo de energia com iluminação em até 70%. Além da economia, os LEDs oferecem vida útil muito maior e melhor qualidade de luz.</p>

      <h3>3. Automação e controle inteligente</h3>
      <p>Sistemas de automação permitem:</p>
      <ul>
        <li>Desligamento automático de equipamentos em horários de não produção</li>
        <li>Controle de temperatura e umidade com precisão, evitando desperdício</li>
        <li>Monitoramento em tempo real do consumo por setor</li>
        <li>Gerenciamento de demanda para evitar ultrapassagem contratual</li>
      </ul>

      <h3>4. Manutenção preventiva elétrica</h3>
      <p>Conexões soltas, cabos deteriorados e componentes sobrecarregados geram <strong>perdas por efeito Joule</strong> (calor). Uma manutenção preventiva regular elimina essas perdas e melhora a eficiência geral da instalação.</p>

      <h3>5. Energia renovável</h3>
      <p>A instalação de <strong>sistema fotovoltaico (energia solar)</strong> pode reduzir a conta de luz em até 95%. Com o custo dos painéis solares em queda e a possibilidade de financiamento, o payback do investimento geralmente ocorre em 3 a 5 anos.</p>

      <h3>6. Análise de fatura e renegociação contratual</h3>
      <p>A JTC realiza auditoria completa da conta de energia, identificando:</p>
      <ul>
        <li>Cobranças indevitas da concessionária</li>
        <li>Melhor modalidade tarifária (convencional, verde, azul)</li>
        <li>Demanda contratual adequada ao perfil de consumo</li>
        <li>Oportunidades de compensação energética</li>
      </ul>

      <h3>Resultados que a JTC já entregou</h3>
      <p>Nossos clientes industriais registram reduções médias de <strong>20% a 40% no custo com energia elétrica</strong> após a implementação das medidas de eficiência energética propostas em nossos projetos.</p>

      <p><strong>Solicite uma auditoria energética gratuita</strong> e descubra quanto sua empresa pode economizar.</p>
    `,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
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

function ArticleCard({
  article,
  onReadMore,
}: {
  article: (typeof articles)[0];
  onReadMore: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      variants={cardVariants}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 flex flex-col h-full"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden cursor-pointer" onClick={onReadMore}>
        <motion.img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.08 : 1 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-deep/60 to-transparent" />

        {/* Category */}
        <div className="absolute top-4 left-4">
          <span className="text-xs font-body font-semibold uppercase tracking-wider text-white bg-orange-brand rounded-md px-3 py-1">
            {article.category}
          </span>
        </div>
        {/* Read Time */}
        <div className="absolute top-4 right-4">
          <span className="text-xs font-body font-medium text-white/90 bg-white/15 backdrop-blur-sm rounded-md px-2.5 py-1 border border-white/20">
            {article.readTime} de leitura
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <h3
          className="font-display font-bold text-lg text-gray-900 leading-snug mb-3 group-hover:text-blue-primary transition-colors duration-300 cursor-pointer"
          onClick={onReadMore}
        >
          {article.title}
        </h3>
        <p className="text-gray-600 text-sm font-body leading-relaxed flex-1">
          {article.excerpt}
        </p>

        {/* CTA */}
        <motion.div
          className="mt-5 pt-4 border-t border-gray-100"
          animate={{ opacity: isHovered ? 1 : 0.6 }}
          transition={{ duration: 0.3 }}
        >
          <button
            onClick={onReadMore}
            className="text-sm font-body font-semibold text-orange-brand hover:text-orange-600 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            Leia mais
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
        </motion.div>
      </div>
    </motion.article>
  );
}

export function BlogSection() {
  const [selectedArticle, setSelectedArticle] = useState<(typeof articles)[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenArticle = (article: (typeof articles)[0]) => {
    setSelectedArticle(article);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedArticle(null), 300);
  };

  return (
    <>
      <section className="bg-gray-50 py-24 md:py-32 overflow-hidden">
        <Container>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <SectionLabel text="ARTIGOS TÉCNICOS" />
            <h2
              className="font-display font-bold text-gray-900 leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 3rem)' }}
            >
              Conhecimento da JTC
            </h2>
            <p className="mt-4 text-gray-600 font-body max-w-[600px] mx-auto">
              Conteúdo técnico produzido pela nossa equipe de engenheiros
              especialistas para manter você informado sobre as melhores
              práticas do setor.
            </p>
          </motion.div>

          {/* Articles Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {articles.map((article) => (
              <ArticleCard
                key={article.title}
                article={article}
                onReadMore={() => handleOpenArticle(article)}
              />
            ))}
          </motion.div>
        </Container>
      </section>

      <ArticleModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        article={selectedArticle}
      />
    </>
  );
}
