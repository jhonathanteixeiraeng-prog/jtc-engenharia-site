import { Container } from '@/components/ui/Container';
import { logoWhiteDataUri } from '@/components/LogoWhiteDataUri';

const quickLinks = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre Nós', href: '#sobre' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Setores', href: '#setores' },
  { label: 'Contato', href: '#contato' },
];

export function Footer() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-blue-deep pt-16 pb-8">
      <Container>
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Logo & Description */}
          <div>
            <img
              src={logoWhiteDataUri}
              alt="JTC Engenharia"
              className="h-10 w-auto object-contain"
            />
            <p className="mt-4 text-gray-400 text-sm font-body leading-relaxed max-w-[280px]">
              Soluções em engenharia elétrica com foco em segurança, qualidade e conformidade normativa.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white text-base mb-4">
              Links Rápidos
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-gray-400 text-sm font-body hover:text-orange-brand transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-white text-base mb-4">
              Contato
            </h4>
            <ul className="space-y-2.5">
              <li className="text-gray-400 text-sm font-body">
                (92) 98136-6121
              </li>
              <li className="text-gray-400 text-sm font-body">
                comercial@jtcengenharia.com
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs font-body">
            © {new Date().getFullYear()} JTC Engenharia. Todos os direitos reservados.
          </p>
          <p className="text-slate-500 text-xs font-body">
            Engenharia Elétrica
          </p>
        </div>
      </Container>
    </footer>
  );
}
