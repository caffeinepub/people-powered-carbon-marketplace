import { TrendingUp, Globe, Zap } from 'lucide-react';
import ScrollReveal from '../ScrollReveal';

export default function OpportunitySection() {
    const opportunities = [
        {
            icon: TrendingUp,
            stat: '250M+',
            label: 'Households',
            description: 'Ready to participate in climate action across India'
        },
        {
            icon: Globe,
            stat: '60M+',
            label: 'MSMEs',
            description: 'Small and medium businesses adopting clean technology'
        },
        {
            icon: Zap,
            stat: '$250B+',
            label: 'Market by 2030',
            description: 'Global carbon market projected growth opportunity'
        }
    ];

    return (
        <section id="opportunity" className="py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal>
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h2 className="text-display-md sm:text-display-lg font-display mb-6">
                            The Opportunity
                        </h2>
                        <p className="text-xl text-muted-foreground">
                            India is the perfect launchpad for a people-powered carbon marketplace that can scale globally.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
                    {opportunities.map((opp, index) => (
                        <ScrollReveal key={index} delay={index * 100}>
                            <div className="bg-card border border-border rounded-lg p-8 text-center hover:border-primary/50 transition-all hover:shadow-card">
                                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                    <opp.icon className="w-8 h-8 text-primary" />
                                </div>
                                <div className="text-4xl font-bold gradient-text mb-2">
                                    {opp.stat}
                                </div>
                                <div className="text-lg font-semibold mb-3">{opp.label}</div>
                                <p className="text-sm text-muted-foreground">{opp.description}</p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>

                <ScrollReveal delay={300}>
                    <div className="max-w-4xl mx-auto bg-accent/10 border border-accent/20 rounded-lg p-8">
                        <h3 className="text-2xl font-bold mb-4 text-center">
                            Rapid Clean Tech Adoption
                        </h3>
                        <p className="text-muted-foreground text-center">
                            India is experiencing explosive growth in solar installations, electric vehicle adoption, 
                            and clean technology deployment. This creates the perfect foundation for a carbon credit 
                            marketplace that rewards real climate action at scale.
                        </p>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    );
}
