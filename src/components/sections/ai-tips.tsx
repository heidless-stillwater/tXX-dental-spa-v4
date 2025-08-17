'use client';
import { useState } from 'react';
import { Sparkles, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getDentalTips } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

const topics = [
    { value: 'Teeth Whitening', label: 'Teeth Whitening' },
    { value: 'Brushing Techniques', label: 'Brushing Techniques' },
    { value: 'Effective Flossing', label: 'Effective Flossing' },
    { value: 'Gum Health', label: 'Gum Health' },
    { value: 'Children\'s Dental Care', label: 'Children\'s Dental Care' },
    { value: 'Dealing with Sensitive Teeth', label: 'Sensitive Teeth' },
];

export default function AiTips() {
    const [topic, setTopic] = useState<string>('');
    const [tips, setTips] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!topic) {
            toast({
                title: 'No topic selected',
                description: 'Please select a topic to get tips.',
                variant: 'destructive',
            });
            return;
        }
        setIsLoading(true);
        setTips([]);

        const result = await getDentalTips({ topic });

        if (result.success && result.data?.tips) {
            setTips(result.data.tips);
        } else {
            toast({
                title: 'Error',
                description: result.error || 'Failed to generate tips.',
                variant: 'destructive',
            });
        }
        setIsLoading(false);
    };
    
    return (
        <section id="ai-tips" className="bg-primary/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 bg-accent/50 text-accent-foreground px-4 py-2 rounded-full mb-4">
                        <Sparkles className="h-5 w-5" />
                        <span className="font-medium">Powered by AI</span>
                    </div>
                    <h2 className="font-headline text-3xl sm:text-4xl font-bold text-primary-foreground">
                        Get Instant Dental Pro Tips
                    </h2>
                    <p className="mt-4 max-w-2xl mx-auto font-body text-lg text-muted-foreground">
                        Select a topic below and our AI will generate professional dental care tips for you in seconds.
                    </p>
                </div>

                <Card className="max-w-2xl mx-auto shadow-lg">
                    <CardContent className="p-6">
                        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                            <Select onValueChange={setTopic} value={topic}>
                                <SelectTrigger className="w-full text-base h-12">
                                    <SelectValue placeholder="Select a dental topic..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {topics.map((t) => (
                                        <SelectItem key={t.value} value={t.value} className="text-base">{t.label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Button type="submit" size="lg" className="h-12 text-base" disabled={isLoading}>
                                {isLoading ? 'Generating...' : 'Get Tips'}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                <div className="mt-10 max-w-4xl mx-auto">
                    {isLoading && (
                        <div className="space-y-4">
                            {[...Array(3)].map((_, i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <Skeleton className="h-8 w-8 rounded-full mt-1" />
                                    <div className="w-full space-y-2">
                                        <Skeleton className="h-4 w-4/5" />
                                        <Skeleton className="h-4 w-3/5" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                    {tips.length > 0 && (
                        <div className="space-y-4">
                            <h3 className="font-headline text-2xl font-bold text-center text-primary-foreground">Tips for {topic}</h3>
                            <ul className="space-y-4">
                                {tips.map((tip, index) => (
                                    <li key={index} className="flex items-start gap-4 p-4 bg-background rounded-lg shadow-sm">
                                        <div className="flex-shrink-0 bg-primary/20 rounded-full p-2">
                                            <Lightbulb className="h-6 w-6 text-primary" />
                                        </div>
                                        <p className="font-body text-base text-muted-foreground pt-1">{tip}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
