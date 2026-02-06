import { User, Briefcase, Smartphone, Phone } from 'lucide-react';

const navItems = [
  { label: 'Particulares', icon: User, href: '#particulares' },
  { label: 'Empresas', icon: Briefcase, href: '#empresas' },
  { label: 'Digital', icon: Smartphone, href: '#digital' },
  { label: 'Contacto', icon: Phone, href: '#apoio' },
];

export function MobileBottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-background/95 backdrop-blur-md border-t border-border">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="flex flex-col items-center justify-center gap-1 flex-1 py-2 text-muted-foreground transition-colors duration-200 hover:text-primary active:text-primary"
          >
            <item.icon className="w-5 h-5" />
            <span className="text-[10px] font-medium leading-none">{item.label}</span>
          </a>
        ))}
      </div>
      {/* Safe area padding for devices with home indicator */}
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}
