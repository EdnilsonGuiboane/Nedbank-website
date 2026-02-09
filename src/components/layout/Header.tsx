import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Phone, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navItems = [
  {
    label: 'Particulares',
    href: '/particulares',
    submenu: [
      { label: 'Contas', href: '/particulares' },
      { label: 'Poupanças', href: '/particulares' },
      { label: 'Cartões', href: '/particulares' },
      { label: 'Crédito', href: '/particulares' },
      { label: 'Leasing', href: '/leasing' },
      { label: 'Serviços Digitais', href: '/digital' },
    ],
  },
  {
    label: 'Empresas',
    href: '/empresas',
    submenu: [
      { label: 'Contas', href: '/empresas' },
      { label: 'Investimentos', href: '/empresas' },
      { label: 'Gestão Tesouraria', href: '/empresas' },
      { label: 'Crédito', href: '/empresas' },
      { label: 'Internacional', href: '/empresas' },
    ],
  },
  {
    label: 'Câmbios',
    href: '/cambios',
  },
  {
    label: 'Nedbank Moçambique',
    href: '/sobre',
    submenu: [
      { label: 'Sobre Nós', href: '/sobre' },
      { label: 'Sala de Imprensa', href: '/sobre' },
      { label: 'Recrutamento', href: '/sobre' },
      { label: 'Relatórios', href: '/sobre' },
    ],
  },
  {
    label: 'Apoio ao Cliente',
    href: '/contactos',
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out backdrop-blur-md ${
        isScrolled
          ? 'bg-[hsl(var(--header-bg-scrolled)/0.98)] shadow-[0_4px_20px_rgba(0,0,0,0.15)]'
          : 'bg-[hsl(var(--header-bg)/0.92)] shadow-[0_2px_10px_rgba(0,0,0,0.08)]'
      }`}
    >
      <div className="section-padding">
        <div className="container-wide">
          <div className={`flex items-center justify-between transition-all duration-500 ${isScrolled ? 'h-16' : 'h-20'}`}>
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">

              <div className="w-10 h-10 bg-white/15 backdrop-blur-sm rounded-lg flex items-center justify-center border border-white/20 p-1">
                <img
                  src="/NEDBANK_N_Symbol_RGB.png"
                  alt="Nedbank Moçambique"
                  className="w-full h-full object-contain"
                  loading="eager"
                  decoding="async"
                />
              </div>

              <div className="hidden sm:block">
                <span className="font-bold text-lg tracking-tight text-white">Nedbank</span>
                <span className="block text-xs text-white/80">Moçambique</span>
              </div>

            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveSubmenu(item.label)}
                  onMouseLeave={() => setActiveSubmenu(null)}
                >
                  <Link
                    to={item.href}
                    className="px-4 py-2 text-sm font-medium flex items-center gap-1 rounded-lg transition-all duration-300 text-white/90 hover:text-white hover:bg-white/10"
                  >
                    {item.label}
                    {item.submenu && (
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-300 ${
                          activeSubmenu === item.label ? 'rotate-180' : ''
                        }`}
                      />
                    )}
                  </Link>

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
                          <motion.div
                            key={subItem.label}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.05 }}
                          >
                            <Link
                              to={subItem.href}
                              className="block px-4 py-3 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
                            >
                              {subItem.label}
                            </Link>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Right Side */}
            <div className="flex items-center gap-3">
              <button className="hidden md:flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors text-white/90 hover:text-white hover:bg-white/10">
                <Globe className="w-4 h-4" />
                <span>PT</span>
              </button>

              <a
                href="tel:800488400"
                className="hidden md:flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors text-white/90 hover:text-white hover:bg-white/10"
              >
                <Phone className="w-4 h-4" />
                <span>800 488 400</span>
              </a>

              <Button
                size="sm"
                className="hidden sm:inline-flex bg-white text-primary font-semibold hover:bg-white/90 border-0"
              >
                Nedbank Online
              </Button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg transition-colors text-white hover:bg-white/10"
                aria-label="Menu"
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
                    <Link
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block py-2 text-lg font-medium text-foreground"
                    >
                      {item.label}
                    </Link>
                    {item.submenu && (
                      <div className="pl-4 mt-2 space-y-2">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.label}
                            to={subItem.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-1 text-sm text-muted-foreground hover:text-primary"
                          >
                            {subItem.label}
                          </Link>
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
