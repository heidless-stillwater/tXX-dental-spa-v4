import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const services = [
  {
    title: 'General Dentistry',
    description: 'Comprehensive care including check-ups, cleanings, and fillings to maintain your oral health.',
    image: 'https://placehold.co/400x300.png',
    hint: 'dental tools',
  },
  {
    title: 'Cosmetic Dentistry',
    description: 'Enhance your smile with our cosmetic services, including teeth whitening, veneers, and bonding.',
    image: 'https://placehold.co/400x300.png',
    hint: 'perfect smile',
  },
  {
    title: 'Orthodontics',
    description: 'Straighten your teeth and correct your bite with modern orthodontic solutions like braces and clear aligners.',
    image: 'https://placehold.co/400x300.png',
    hint: 'dental braces',
  },
  {
    title: 'Dental Implants',
    description: 'A permanent solution for missing teeth that looks, feels, and functions like natural teeth.',
    image: 'https://placehold.co/400x300.png',
    hint: 'dental implant',
  },
  {
    title: 'Pediatric Dentistry',
    description: 'Gentle and friendly dental care for children, creating a positive foundation for a lifetime of healthy smiles.',
    image: 'https://placehold.co/400x300.png',
    hint: 'child dentist',
  },
  {
    title: 'Emergency Care',
    description: 'We provide prompt and effective treatment for dental emergencies like toothaches, and broken teeth.',
    image: 'https://placehold.co/400x300.png',
    hint: 'emergency room',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-primary/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-primary-foreground">
            Our Comprehensive Services
          </h2>
          <p className="mt-4 max-w-2xl mx-auto font-body text-lg text-muted-foreground">
            From routine check-ups to advanced cosmetic procedures, we offer everything you need for a healthy smile.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
              <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={service.hint}
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                 <CardTitle className="font-headline text-2xl font-semibold text-primary-foreground mb-2">
                  {service.title}
                </CardTitle>
                <p className="font-body text-base text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
