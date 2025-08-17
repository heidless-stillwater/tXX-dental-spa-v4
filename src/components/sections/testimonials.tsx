import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah L.',
    avatar: 'SL',
    image: 'https://placehold.co/100x100.png',
    hint: 'woman portrait',
    quote: "The best dental experience I've ever had! The team is incredibly professional and caring. I'm so happy with my new smile.",
    rating: 5,
  },
  {
    name: 'Michael B.',
    avatar: 'MB',
    image: 'https://placehold.co/100x100.png',
    hint: 'man portrait',
    quote: "I was nervous about getting implants, but Dr. Reed and her staff made the entire process smooth and painless. Highly recommended!",
    rating: 5,
  },
  {
    name: 'Jessica P.',
    avatar: 'JP',
    image: 'https://placehold.co/100x100.png',
    hint: 'woman smiling',
    quote: "A fantastic clinic for the whole family. They are wonderful with my children and have made visiting the dentist a positive experience.",
    rating: 5,
  },
  {
    name: 'David R.',
    avatar: 'DR',
    image: 'https://placehold.co/100x100.png',
    hint: 'man smiling',
    quote: "The level of care and attention to detail is unmatched. I came for a simple check-up and was impressed by their thoroughness.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-primary-foreground">
            What Our Patients Say
          </h2>
          <p className="mt-4 max-w-2xl mx-auto font-body text-lg text-muted-foreground">
            We are proud to have earned the trust of our community. Here’s what they have to say.
          </p>
        </div>

        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                <div className="p-1">
                  <Card className="h-full flex flex-col justify-between shadow-lg border-2 border-primary/20">
                    <CardContent className="p-6 flex flex-col items-center text-center">
                      <Avatar className="w-20 h-20 mb-4 border-4 border-primary/50">
                        <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint={testimonial.hint} />
                        <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                      </Avatar>
                      <h3 className="font-headline text-xl font-bold text-primary-foreground">{testimonial.name}</h3>
                      <div className="flex justify-center my-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>
                      <blockquote className="mt-4 font-body text-base text-muted-foreground italic">
                        “{testimonial.quote}”
                      </blockquote>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
