import { motion } from 'framer-motion';
import { Facebook, Linkedin, Twitter, Instagram, ChevronRight } from 'lucide-react';

const footerLinks = {
  particulares: {
    title: 'Particulares',
    links: [
      { label: 'Contas', href: '#' },
      { label: 'Poupanças', href: '#' },
      { label: 'Cartões', href: '#' },
      { label: 'Crédito', href: '#' },
      { label: 'Serviços', href: '#' },
      { label: 'Simuladores', href: '#' },
    ],
  },
  empresas: {
    title: 'Empresas',
    links: [
      { label: 'Contas', href: '#' },
      { label: 'Investimentos', href: '#' },
      { label: 'Gestão Tesouraria', href: '#' },
      { label: 'Crédito', href: '#' },
      { label: 'Internacional', href: '#' },
      { label: 'Serviços', href: '#' },
    ],
  },
  nedbank: {
    title: 'Nedbank Moçambique',
    links: [
      { label: 'Sobre Nós', href: '#' },
      { label: 'Sala de Imprensa', href: '#' },
      { label: 'Recrutamento', href: '#' },
      { label: 'Relatórios', href: '#' },
      { label: 'Preçário', href: '#' },
    ],
  },
  apoio: {
    title: 'Apoio ao Cliente',
    links: [
      { label: 'Segurança', href: '#' },
      { label: 'Ajuda', href: '#' },
      { label: 'Rede de Balcões', href: '#' },
      { label: 'Sugestões', href: '#' },
      { label: 'Canal de Denúncias', href: '#' },
    ],
  },
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="section-padding py-16 lg:py-20">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Logo & Description */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-xl">N</span>
                </div>
                <div>
                  <span className="font-bold text-lg">Nedbank</span>
                  <span className="block text-xs text-background/60">Moçambique</span>
                </div>
              </div>
              <p className="text-background/70 text-sm leading-relaxed mb-6">
                Outra forma de ver o dinheiro. Soluções bancárias de classe mundial para particulares e empresas em Moçambique.
              </p>
              
              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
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
                      <a
                        href={link.href}
                        className="text-sm text-background/60 hover:text-background transition-colors duration-200 flex items-center gap-1 group"
                      >
                        <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all duration-200" />
                        {link.label}
                      </a>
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
                <a href="#" className="hover:text-background transition-colors">Informações Relevantes</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
