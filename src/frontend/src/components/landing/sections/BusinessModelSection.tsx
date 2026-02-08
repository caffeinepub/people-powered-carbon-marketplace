import { Percent, Building, Globe2, Code } from 'lucide-react';
import ScrollReveal from '../ScrollReveal';

export default function BusinessModelSection() {
    const revenue = [
        {
            icon: Percent,
            title: 'Marketplace Commission',
            description: '5–10% commission on every carbon credit transaction between sellers and buyers.'
        },
        {
            icon: Building,
            title: 'Corporate ESG Buyers',
            description: 'Subscription and volume-based pricing for companies meeting ESG compliance goals.'
        },
        {
            icon: Globe2,
            title: 'Global Carbon Buyers',
            description: 'Access to international carbon markets and offset programs seeking verified credits.'
        },
        {
            icon: Code,
            title: 'Verification & API Revenue',
            description: 'White-label verification services and API access for third-party platforms.'
        }
    ];

    return (
        <section id="business" className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal>
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h2 className="text-display-md sm:text-display-lg font-display mb-6">
                            Business Model
                        </h2>
                        <p className="text-xl text-muted-foreground">
                            Multiple revenue streams create a sustainable, scalable marketplace ecosystem.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {revenue.map((item, index) => (
                        <ScrollReveal key={index} delay={index * 100}>
                            <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all hover:shadow-card">
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                                        <item.icon className="w-6 h-6 text-accent" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                        <p className="text-muted-foreground">{item.description}</p>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
