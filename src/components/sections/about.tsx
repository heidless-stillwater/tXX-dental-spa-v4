import Image from 'next/image';
import { Award, Heart, Smile } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const values = [
  {
    icon: Smile,
    title: 'Patient-Centered Care',
    description: 'Your comfort and health are our top priorities. We listen to your needs to provide personalized treatment plans.',
  },
  {
    icon: Award,
    title: 'Cutting-Edge Technology',
    description: 'We utilize the latest in dental technology to ensure efficient, effective, and comfortable treatments.',
  },
  {
    icon: Heart,
    title: 'A Compassionate Team',
    description: 'Our friendly and experienced team is dedicated to making your dental visit a positive and stress-free experience.',
  },
];

export default function About() {
  return (
    <section id="about" className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-primary-foreground">
            Meet Your Expert Dental Team
          </h2>
          <p className="mt-4 max-w-2xl mx-auto font-body text-lg text-muted-foreground">
            Dedicated to providing exceptional dental care in a friendly and modern environment.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-center">
          <div className="lg:col-span-2">
            <Image
              src="https://placehold.co/400x500.png"
              alt="Dr. Evelyn Reed"
              width={400}
              height={500}
              className="rounded-lg shadow-lg mx-auto"
              data-ai-hint="dentist portrait"
            />
          </div>
          <div className="lg:col-span-3">
            <h3 className="font-headline text-2xl sm:text-3xl font-bold text-primary-foreground">Dr. Evelyn Reed, DDS</h3>
            <p className="mt-4 font-body text-lg text-muted-foreground">
              With over 15 years of experience in general and cosmetic dentistry, Dr. Reed is passionate about creating healthy, beautiful smiles. She graduated with honors from the King's College London Dental Institute and is committed to continuous education to stay at the forefront of dental innovation.
            </p>
            <p className="mt-4 font-body text-lg text-muted-foreground">
              Her philosophy is simple: treat every patient like family. This means providing honest advice, gentle care, and outstanding results that last a lifetime.
            </p>
          </div>
        </div>

        <div className="mt-20">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value) => (
                <Card key={value.title} className="text-center border-2 border-primary/20 hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto bg-primary/20 rounded-full p-4 w-fit">
                      <value.icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline pt-4 text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-body text-base text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
        </div>
      </div>
    </section>
  );
}
