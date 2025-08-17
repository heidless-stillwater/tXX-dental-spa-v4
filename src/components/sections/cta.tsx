import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Cta() {
  return (
    <section id="cta" className="bg-accent">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-2xl bg-primary/80 shadow-lg text-center">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-primary-foreground">
            Ready for a Healthier, Brighter Smile?
          </h2>
          <p className="mt-4 max-w-2xl mx-auto font-body text-lg text-background/80">
            Your journey to perfect dental health starts here. Schedule your appointment today and let us take care of your smile.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="text-lg px-10 py-7 bg-background text-primary-foreground hover:bg-background/90">
              <Link href="#contact">Book Your Appointment Now</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
