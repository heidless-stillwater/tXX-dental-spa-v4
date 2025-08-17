import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="bg-primary/20 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="font-headline text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight tracking-tight">
              A Brighter Smile, <br />
              A Brighter You
            </h1>
            <p className="mt-6 max-w-xl mx-auto lg:mx-0 font-body text-lg sm:text-xl text-primary-foreground/80">
              Welcome to Dentistry Hub, where we combine advanced technology with a personal touch to provide you with the best dental care in London.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button asChild size="lg" className="text-lg px-8 py-6">
                <Link href="#contact">Book Appointment</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Link href="#services">Our Services</Link>
              </Button>
            </div>
          </div>
          <div className="relative h-80 lg:h-full min-h-[300px]">
             <Image
              src="https://placehold.co/600x600.png"
              alt="Happy patient smiling"
              fill
              className="object-cover rounded-2xl shadow-2xl"
              data-ai-hint="dentist patient"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
