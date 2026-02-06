import { Link, useLocation } from 'react-router-dom';
import { Home, User, Briefcase, Smartphone, Phone } from 'lucide-react';

const navItems = [
  { label: 'Início', icon: Home, href: '/' },
  { label: 'Particulares', icon: User, href: '/particulares' },
  { label: 'Empresas', icon: Briefcase, href: '/empresas' },
  { label: 'Digital', icon: Smartphone, href: '/digital' },
  { label: 'Contacto', icon: Phone, href: '/contactos' },
];

export function MobileBottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-background/95 backdrop-blur-md border-t border-border">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href));
          return (
            <Link
              key={item.label}
              to={item.href}
              className={`flex flex-col items-center justify-center gap-1 flex-1 py-2 transition-colors duration-200 ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-[10px] font-medium leading-none">{item.label}</span>
            </Link>
          );
        })}
      </div>
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
