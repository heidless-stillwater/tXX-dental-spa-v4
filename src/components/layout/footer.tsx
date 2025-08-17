import Link from 'next/link';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import Logo from '@/components/logo';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary/20 text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: About Us */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Logo className="h-8 w-8 text-primary" />
              <span className="font-headline text-2xl font-bold">Dentistry Hub</span>
            </Link>
            <p className="font-body text-base">
              Providing top-quality dental care with a gentle touch. Your smile is our priority.
            </p>
          </div>

          {/* Column 2: Contact & Legal */}
          <div className="space-y-4">
            <h3 className="font-headline text-xl font-bold">Contact & Legal</h3>
            <ul className="space-y-2 font-body text-base">
              <li>
                <a href="mailto:test@test.com" className="flex items-center gap-2 hover:text-accent-foreground">
                  <Mail className="h-5 w-5" />
                  test@test.com
                </a>
              </li>
              <li>
                <a href="tel:1234567890" className="flex items-center gap-2 hover:text-accent-foreground">
                  <Phone className="h-5 w-5" />
                  1234 567 890
                </a>
              </li>
              <li>
                <p className="flex items-start gap-2">
                  <MapPin className="h-5 w-5 mt-1 flex-shrink-0" />
                  <span>Woodberry Down, <br />London N4 2TG</span>
                </p>
              </li>
              <li className="pt-2">
                <Link href="/privacy" className="hover:text-accent-foreground">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-accent-foreground">Terms of Service</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-headline text-xl font-bold">Quick Links</h3>
            <ul className="space-y-2 font-body text-base">
              <li><Link href="#about" className="hover:text-accent-foreground">About Us</Link></li>
              <li><Link href="#services" className="hover:text-accent-foreground">Services</Link></li>
              <li><Link href="#testimonials" className="hover:text-accent-foreground">Testimonials</Link></li>
              <li><Link href="#contact" className="hover:text-accent-foreground">Contact</Link></li>
              <li><a href="website.com" className="hover:text-accent-foreground">website.com</a></li>
            </ul>
          </div>

          {/* Column 4: Stay Updated */}
          <div className="space-y-4">
            <h3 className="font-headline text-xl font-bold">Stay Updated</h3>
            <p className="font-body text-base">Get the latest tips and news from our clinic.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Your email" className="bg-background" />
              <Button type="submit" variant="default">Subscribe</Button>
            </form>
          </div>
        </div>
        
        <div className="mt-12 border-t border-primary/30 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-center md:text-left text-sm font-body mb-4 md:mb-0">
            © {currentYear} Dentistry Hub. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-4">
            <a href="#" aria-label="Facebook" className="text-primary-foreground/80 hover:text-primary-foreground"><Facebook /></a>
            <a href="#" aria-label="Twitter" className="text-primary-foreground/80 hover:text-primary-foreground"><Twitter /></a>
            <a href="#" aria-label="Instagram" className="text-primary-foreground/80 hover:text-primary-foreground"><Instagram /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
