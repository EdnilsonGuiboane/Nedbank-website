import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Phone, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  {
    label: 'Particulares',
    href: '#particulares',
    submenu: [
      { label: 'Contas', href: '#contas' },
      { label: 'Poupanças', href: '#poupancas' },
      { label: 'Cartões', href: '#cartoes' },
      { label: 'Crédito', href: '#credito' },
      { label: 'Serviços', href: '#servicos' },
    ],
  },
  {
    label: 'Empresas',
    href: '#empresas',
    submenu: [
      { label: 'Contas', href: '#contas-empresas' },
      { label: 'Investimentos', href: '#investimentos' },
      { label: 'Gestão Tesouraria', href: '#tesouraria' },
      { label: 'Crédito', href: '#credito-empresas' },
      { label: 'Internacional', href: '#internacional' },
    ],
  },
  {
    label: 'Nedbank Moçambique',
    href: '#about',
    submenu: [
      { label: 'Sobre Nós', href: '#sobre' },
      { label: 'Sala de Imprensa', href: '#imprensa' },
      { label: 'Recrutamento', href: '#recrutamento' },
      { label: 'Relatórios', href: '#relatorios' },
    ],
  },
  {
    label: 'Apoio ao Cliente',
    href: '#apoio',
  },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-xl shadow-lg border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="section-padding">
        <div className="container-wide">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#"
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">N</span>
              </div>
              <div className="hidden sm:block">
                <span className={`font-bold text-lg tracking-tight ${isScrolled ? 'text-foreground' : 'text-primary-foreground'}`}>
                  Nedbank
                </span>
                <span className={`block text-xs ${isScrolled ? 'text-muted-foreground' : 'text-primary-foreground/80'}`}>
                  Moçambique
                </span>
              </div>
            </motion.a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveSubmenu(item.label)}
                  onMouseLeave={() => setActiveSubmenu(null)}
                >
                  <a
                    href={item.href}
                    className={`px-4 py-2 text-sm font-medium flex items-center gap-1 rounded-lg transition-all duration-300 ${
                      isScrolled
                        ? 'text-foreground hover:bg-muted'
                        : 'text-primary-foreground/90 hover:text-primary-foreground hover:bg-primary-foreground/10'
                    }`}
                  >
                    {item.label}
                    {item.submenu && (
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          activeSubmenu === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </a>

                  {/* Submenu */}
                  <AnimatePresence>
                    {item.submenu && activeSubmenu === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-1 w-56 bg-background rounded-xl shadow-xl border border-border overflow-hidden"
                      >
                        {item.submenu.map((subItem, index) => (
                          <motion.a
                            key={subItem.label}
                            href={subItem.href}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="block px-4 py-3 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                          >
                            {subItem.label}
                          </motion.a>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Language Toggle */}
              <button
                className={`hidden md:flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isScrolled
                    ? 'text-foreground hover:bg-muted'
                    : 'text-primary-foreground/90 hover:text-primary-foreground'
                }`}
              >
                <Globe className="w-4 h-4" />
                <span>PT</span>
              </button>

              {/* Contact */}
              <a
                href="tel:800488400"
                className={`hidden md:flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isScrolled
                    ? 'text-foreground hover:bg-muted'
                    : 'text-primary-foreground/90 hover:text-primary-foreground'
                }`}
              >
                <Phone className="w-4 h-4" />
                <span>800 488 400</span>
              </a>

              {/* CTA Button */}
              <Button
                variant={isScrolled ? 'institutional' : 'hero'}
                size="sm"
                className="hidden sm:inline-flex"
              >
                Nedbank Online
              </Button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`lg:hidden p-2 rounded-lg transition-colors ${
                  isScrolled ? 'text-foreground' : 'text-primary-foreground'
                }`}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-background border-t border-border overflow-hidden"
          >
            <div className="section-padding py-6">
              <nav className="space-y-4">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <a
                      href={item.href}
                      className="block py-2 text-lg font-medium text-foreground"
                    >
                      {item.label}
                    </a>
                    {item.submenu && (
                      <div className="pl-4 mt-2 space-y-2">
                        {item.submenu.map((subItem) => (
                          <a
                            key={subItem.label}
                            href={subItem.href}
                            className="block py-1 text-sm text-muted-foreground hover:text-primary"
                          >
                            {subItem.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </nav>
              <div className="mt-6 pt-6 border-t border-border">
                <Button variant="institutional" className="w-full">
                  Nedbank Online
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
