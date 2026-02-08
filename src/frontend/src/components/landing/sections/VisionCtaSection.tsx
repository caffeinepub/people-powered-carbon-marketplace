import { Button } from '@/components/ui/button';
import { Handshake, Rocket, TrendingUp } from 'lucide-react';
import ScrollReveal from '../ScrollReveal';

interface VisionCtaSectionProps {
    onCtaClick: (intent: string) => void;
}

export default function VisionCtaSection({ onCtaClick }: VisionCtaSectionProps) {
    const ctas = [
        {
            icon: Handshake,
            label: 'Partner',
            description: 'Collaborate on technology and market expansion',
            intent: 'Partner'
        },
        {
            icon: Rocket,
            label: 'Pilot',
            description: 'Run a pilot program with your organization',
            intent: 'Pilot'
        },
        {
            icon: TrendingUp,
            label: 'Invest',
            description: 'Join us in building the climate economy',
            intent: 'Invest'
        }
    ];

    return (
        <section id="vision" className="py-24 bg-gradient-to-b from-background to-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal>
                    <div className="max-w-4xl mx-auto text-center mb-16">
                        <h2 className="text-display-md sm:text-display-lg font-display mb-6">
                            Powering the World's Largest Climate Workforce
                        </h2>
                        <p className="text-xl text-muted-foreground mb-12">
                            Join us in creating a future where every climate action is rewarded, 
                            and every person can participate in the global carbon economy.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
                    {ctas.map((cta, index) => (
                        <ScrollReveal key={index} delay={index * 100}>
                            <div className="bg-card border border-border rounded-lg p-8 text-center hover:border-primary/50 transition-all hover:shadow-card">
                                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                    <cta.icon className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="text-xl font-bold mb-2">{cta.label}</h3>
                                <p className="text-sm text-muted-foreground mb-6">
                                    {cta.description}
                                </p>
                                <Button
                                    onClick={() => onCtaClick(cta.intent)}
                                    variant="outline"
                                    className="w-full hover:bg-primary hover:text-primary-foreground hover:border-primary"
                                >
                                    {cta.label} with Us
                                </Button>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>

                <ScrollReveal delay={300}>
                    <div className="text-center">
                        <p className="text-muted-foreground mb-6">
                            Ready to be part of the climate revolution?
                        </p>
                        <Button
                            onClick={() => onCtaClick('General Inquiry')}
                            size="lg"
                            className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow-md hover:shadow-glow-lg transition-all"
                        >
                            Get in Touch
                        </Button>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
