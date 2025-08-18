'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, Menu, X } from 'lucide-react';
import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/theme-toggle';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled ? 'bg-background/80 shadow-md backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-[25px] w-[25px] text-primary" />
          <span className="font-headline text-2xl font-bold text-primary-foreground">Dentistry Hub</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className="text-lg font-medium text-primary-foreground/80 transition-colors hover:text-primary-foreground">
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a href="tel:1234567890" className="flex items-center gap-2 text-lg font-medium text-primary-foreground/80 transition-colors hover:text-primary-foreground">
            <Phone className="h-5 w-5" />
            1234 567 890
          </a>
          <Button asChild size="lg" className="text-lg">
            <Link href="#contact">Start Here</Link>
          </Button>
          <ThemeToggle />
        </div>

        <div className="lg:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full bg-background">
               <SheetHeader className="p-6 pb-0">
                  <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                  <div className="flex items-center justify-between">
                     <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                        <Logo className="h-[25px] w-[25px] text-primary" />
                        <span className="font-headline text-2xl font-bold text-primary-foreground">Dentistry Hub</span>
                      </Link>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <X className="h-6 w-6" />
                        <span className="sr-only">Close menu</span>
                      </Button>
                    </SheetTrigger>
                  </div>
              </SheetHeader>
              <div className="flex h-full flex-col p-6">
                <nav className="mt-8 flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <Link key={link.name} href={link.href} className="text-2xl font-medium text-primary-foreground/80 transition-colors hover:text-primary-foreground" onClick={() => setIsMobileMenuOpen(false)}>
                      {link.name}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto flex flex-col gap-6">
                   <a href="tel:1234567890" className="flex items-center gap-2 text-2xl font-medium text-primary-foreground/80 transition-colors hover:text-primary-foreground">
                    <Phone className="h-6 w-6" />
                    1234 567 890
                  </a>
                  <Button asChild size="lg" className="w-full text-xl" onClick={() => setIsMobileMenuOpen(false)}>
                    <Link href="#contact">Start Here</Link>
                  </Button>
                  <div className="mx-auto">
                    <ThemeToggle />
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
