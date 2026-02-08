import { Target, Zap, TrendingUp, Network } from 'lucide-react';
import ScrollReveal from '../ScrollReveal';

export default function WhyWeWinSection() {
    const advantages = [
        {
            icon: Target,
            title: "Built for India's Infrastructure First",
            description: 'Designed from the ground up to work with Indian utility systems, payment rails, and regulatory frameworks.'
        },
        {
            icon: Zap,
            title: 'Fully Automated System',
            description: 'Zero manual verification. AI and smart integrations handle everything from data collection to credit issuance.'
        },
        {
            icon: TrendingUp,
            title: 'Easily Scalable Globally',
            description: 'Once proven in India, the platform can expand to any market with similar infrastructure and climate goals.'
        },
        {
            icon: Network,
            title: 'Network Effect Marketplace',
            description: 'More sellers attract more buyers. More buyers increase prices. Higher prices attract more sellers.'
        }
    ];

    return (
        <section id="why" className="py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal>
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h2 className="text-display-md sm:text-display-lg font-display mb-6">
                            Why We Win
                        </h2>
                        <p className="text-xl text-muted-foreground">
                            Our competitive advantages create defensible moats and accelerate market dominance.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {advantages.map((advantage, index) => (
                        <ScrollReveal key={index} delay={index * 100}>
                            <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all hover:shadow-card">
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                        <advantage.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">{advantage.title}</h3>
                                        <p className="text-muted-foreground">{advantage.description}</p>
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
