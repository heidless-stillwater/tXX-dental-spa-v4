import Image from 'next/image';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export default function Contact() {
  return (
    <section id="contact" className="bg-primary/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl sm:text-4xl font-bold text-primary-foreground">
            Get In Touch
          </h2>
          <p className="mt-4 max-w-2xl mx-auto font-body text-lg text-muted-foreground">
            We're here to help. Reach out to us with any questions or to schedule your next appointment.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="font-headline text-2xl font-bold mb-6 text-primary-foreground">Send Us a Message</h3>
                <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-base">Full Name</Label>
                      <Input id="name" type="text" placeholder="John Doe" className="h-12 text-base" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-base">Email Address</Label>
                      <Input id="email" type="email" placeholder="you@example.com" className="h-12 text-base" />
                    </div>
                  </div>
                   <div className="space-y-2">
                      <Label htmlFor="subject" className="text-base">Subject</Label>
                      <Input id="subject" type="text" placeholder="e.g., Appointment Inquiry" className="h-12 text-base" />
                    </div>
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-base">Your Message</Label>
                    <Textarea id="message" placeholder="Please type your message here..." rows={5} className="text-base" />
                  </div>
                  <div>
                    <Button type="submit" size="lg" className="w-full h-12 text-lg">Send Message</Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="shadow-lg">
                <CardContent className="p-8">
                    <h3 className="font-headline text-2xl font-bold mb-6 text-primary-foreground">Our Location</h3>
                    <div className="space-y-4 font-body text-base text-muted-foreground">
                        <p className="flex items-center gap-4">
                            <MapPin className="h-6 w-6 text-primary" />
                            <span>Woodberry Down, London N4 2TG</span>
                        </p>
                        <p className="flex items-center gap-4">
                            <Phone className="h-6 w-6 text-primary" />
                            <a href="tel:1234567890" className="hover:text-primary-foreground">1234 567 890</a>
                        </p>
                        <p className="flex items-center gap-4">
                            <Mail className="h-6 w-6 text-primary" />
                            <a href="mailto:test@test.com" className="hover:text-primary-foreground">test@test.com</a>
                        </p>
                    </div>
                </CardContent>
            </Card>
            
            <div className="relative h-96 w-full rounded-lg overflow-hidden shadow-lg">
              <Image
                src="https://placehold.co/800x600.png"
                alt="Map to Dentistry Hub"
                fill
                className="object-cover"
                data-ai-hint="city map"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
