import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

interface ArticleModalProps {
  isOpen: boolean;
  onClose: () => void;
  article: {
    title: string;
    category: string;
    readTime: string;
    image: string;
    content: string;
  } | null;
}

export function ArticleModal({ isOpen, onClose, article }: ArticleModalProps) {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!article) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="fixed inset-0 bg-blue-deep/80 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[800px] mx-4 my-8 bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header Image */}
            <div className="relative h-64 md:h-80 overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-deep via-blue-deep/40 to-transparent" />

              {/* Category + Read Time */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="text-xs font-body font-semibold uppercase tracking-wider text-white bg-orange-brand rounded-md px-3 py-1">
                  {article.category}
                </span>
                <span className="text-xs font-body font-medium text-white/90 bg-white/15 backdrop-blur-sm rounded-md px-2.5 py-1 border border-white/20">
                  {article.readTime} de leitura
                </span>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors cursor-pointer"
                aria-label="Fechar"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>

              {/* Title over image */}
              <div className="absolute bottom-6 left-6 right-6">
                <h2 className="font-display font-bold text-2xl md:text-3xl text-white leading-tight">
                  {article.title}
                </h2>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 md:p-10">
              <div
                className="prose prose-blue max-w-none font-body text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              {/* CTA at bottom */}
              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-500 font-body">
                  Quer saber mais sobre este tema?
                </p>
                <a
                  href="#contato"
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    setTimeout(() => {
                      document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' });
                    }, 300);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-orange-brand text-white text-sm font-body font-semibold uppercase rounded-lg hover:scale-[1.03] hover:shadow-button-primary transition-all"
                >
                  Falar com um especialista
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
