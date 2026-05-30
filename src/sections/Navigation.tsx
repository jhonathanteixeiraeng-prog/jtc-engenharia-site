import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { logoDataUri } from '@/components/LogoDataUri';
import { logoWhiteDataUri } from '@/components/LogoWhiteDataUri';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { Container } from '@/components/ui/Container';
import { AppButton } from '@/components/ui/AppButton';
import { IconMenu, IconClose } from '@/components/icons';

const navLinks = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Setores', href: '#setores' },
  { label: 'Contato', href: '#contato' },
];

export function Navigation() {
  const { isScrolled } = useScrollPosition();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width: 768px)');

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  // Header state classes
  const headerClasses = isScrolled
    ? 'bg-white shadow-[0_2px_20px_rgba(10,27,78,0.12)]'
    : 'bg-transparent';

  const linkColorClasses = isScrolled
    ? 'text-gray-900 hover:text-orange-brand'
    : 'text-white/90 hover:text-orange-brand';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ease-in-out ${headerClasses}`}
        style={{ opacity: 1 }}
      >
        <Container className="flex items-center justify-between h-[76px] md:h-[84px]">
          {/* Logo with smooth transition between white and colored versions */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center flex-shrink-0 relative"
          >
            {/* White logo — visible when NOT scrolled */}
            <img
              src={logoWhiteDataUri}
              alt="JTC Engenharia"
              className="h-[40px] md:h-[52px] w-auto object-contain transition-opacity duration-400"
              style={{
                opacity: isScrolled ? 0 : 1,
                filter: 'none',
                mixBlendMode: 'normal',
                minWidth: '100px',
                maxWidth: '160px',
                position: isScrolled ? 'absolute' : 'relative',
              }}
            />
            {/* Colored logo — visible when scrolled */}
            <img
              src={logoDataUri}
              alt="JTC Engenharia"
              className="h-[40px] md:h-[52px] w-auto object-contain transition-opacity duration-400"
              style={{
                opacity: isScrolled ? 1 : 0,
                filter: 'none',
                mixBlendMode: 'normal',
                minWidth: '100px',
                maxWidth: '160px',
                position: isScrolled ? 'relative' : 'absolute',
              }}
            />
          </a>

          {/* Desktop Nav Links */}
          {!isMobile && (
            <div className="flex items-center gap-7">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative text-[13px] font-body font-semibold uppercase tracking-[0.06em] transition-colors duration-250 group ${linkColorClasses}`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-orange-brand transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>
          )}

          {/* CTA Button + Hamburger */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {!isMobile && (
              <AppButton variant="primary" size="sm" href="#contato">
                Solicitar Orçamento
              </AppButton>
            )}
            {isMobile && (
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`p-2 rounded-lg transition-colors ${
                  isScrolled ? 'text-blue-deep' : 'text-white'
                }`}
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <IconClose className="w-6 h-6" /> : <IconMenu className="w-6 h-6" />}
              </button>
            )}
          </div>
        </Container>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && isMobile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-blue-deep"
          >
            {/* Mobile menu header with WHITE logo */}
            <div className="flex items-center justify-between h-[76px] px-6">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setIsMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <img
                  src={logoWhiteDataUri}
                  alt="JTC Engenharia"
                  className="h-[40px] w-auto object-contain"
                  style={{ opacity: 1, filter: 'none' }}
                />
              </a>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 text-white"
                aria-label="Close menu"
              >
                <IconClose className="w-6 h-6" />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center h-[calc(100vh-76px)] gap-8">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  className="text-xl font-display font-semibold text-white hover:text-orange-brand transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="mt-4"
              >
                <AppButton variant="primary" size="md" href="#contato">
                  Solicitar Orçamento
                </AppButton>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
