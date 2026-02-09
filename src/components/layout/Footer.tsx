import { Link } from 'react-router-dom';
import { Facebook, Linkedin, Twitter, Instagram, ChevronRight } from 'lucide-react';

const footerLinks = {
  particulares: {
    title: 'Particulares',
    links: [
      { label: 'Contas', href: '/particulares' },
      { label: 'Poupanças', href: '/particulares' },
      { label: 'Cartões', href: '/particulares' },
      { label: 'Crédito', href: '/particulares' },
      { label: 'Leasing', href: '/leasing' },
      { label: 'Digital Banking', href: '/digital' },
    ],
  },
  empresas: {
    title: 'Empresas',
    links: [
      { label: 'Contas', href: '/empresas' },
      { label: 'Investimentos', href: '/empresas' },
      { label: 'Gestão Tesouraria', href: '/empresas' },
      { label: 'Crédito', href: '/empresas' },
      { label: 'Internacional', href: '/empresas' },
      { label: 'Serviços', href: '/empresas' },
    ],
  },
  nedbank: {
    title: 'Nedbank Moçambique',
    links: [
      { label: 'Sobre Nós', href: '/sobre' },
      { label: 'Sala de Imprensa', href: '/sobre' },
      { label: 'Recrutamento', href: '/sobre' },
      { label: 'Relatórios', href: '/sobre' },
      { label: 'Preçário', href: '/sobre' },
    ],
  },
  apoio: {
    title: 'Apoio ao Cliente',
    links: [
      { label: 'Segurança', href: '/contactos' },
      { label: 'Ajuda', href: '/contactos' },
      { label: 'Rede de Balcões', href: '/contactos' },
      { label: 'Sugestões', href: '/contactos' },
      { label: 'Canal de Denúncias', href: '/contactos' },
    ],
  },
};

const socialLinks = [
  { icon: Facebook, href: 'https://www.facebook.com/NedbankMocambique', label: 'Facebook' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/nedbankmocambique', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background pb-20 lg:pb-0">
      {/* Main Footer */}
      <div className="section-padding py-16 lg:py-20">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Logo & Description */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
              <Link to="/" className="flex items-center gap-3 mb-6">
                  <img
                    src="/NEDBANK_N_Symbol_RGB.png"
                    alt="Nedbank Moçambique"
                    className="h-11 w-auto object-contain"
                    loading="eager"
                    decoding="async"
                  />

                  <div>
                    <span className="font-bold text-lg">Nedbank</span>
                    <span className="block text-xs text-background/60">Moçambique</span>
                  </div>

                </Link>
              <p className="text-background/70 text-sm leading-relaxed mb-6">
                Outra forma de ver o dinheiro. Soluções bancárias de classe mundial para particulares e empresas em Moçambique.
              </p>

              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg bg-background/10 hover:bg-primary flex items-center justify-center transition-colors duration-300"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            {Object.values(footerLinks).map((section) => (
              <div key={section.title}>
                <h4 className="font-semibold text-background mb-4">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-sm text-background/60 hover:text-background transition-colors duration-200 flex items-center gap-1 group"
                      >
                        <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="section-padding py-6">
          <div className="container-wide">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-background/60">
                © {new Date().getFullYear()} Nedbank Moçambique. Todos os direitos reservados.
              </p>
              <div className="flex flex-wrap justify-center gap-6 text-sm text-background/60">
                <a href="#" className="hover:text-background transition-colors">Termos e Condições</a>
                <a href="#" className="hover:text-background transition-colors">Política de Privacidade</a>
                <a href="#" className="hover:text-background transition-colors">Cookies</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
