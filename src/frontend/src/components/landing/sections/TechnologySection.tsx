import { Database, Brain, Shield, FileCheck } from 'lucide-react';
import ScrollReveal from '../ScrollReveal';

export default function TechnologySection() {
    const technologies = [
        {
            icon: Database,
            title: 'Smart Meter & Utility Data',
            description: 'Direct integration with utility providers for real-time energy consumption and generation data.'
        },
        {
            icon: Brain,
            title: 'AI-Based Carbon Accounting',
            description: 'Machine learning algorithms automatically calculate carbon reduction with precision and scale.'
        },
        {
            icon: Shield,
            title: 'Blockchain Audit Trail',
            description: 'Immutable ledger ensures transparency and prevents double-counting of carbon credits.'
        },
        {
            icon: FileCheck,
            title: 'Regulator Friendly',
            description: 'Built to comply with international standards. No greenwashing, only verified impact.'
        }
    ];

    return (
        <section id="technology" className="py-24">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal>
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h2 className="text-display-md sm:text-display-lg font-display mb-6">
                            Technology Stack
                        </h2>
                        <p className="text-xl text-muted-foreground">
                            Enterprise-grade infrastructure built for trust, transparency, and scale.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {technologies.map((tech, index) => (
                        <ScrollReveal key={index} delay={index * 100}>
                            <div className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-all hover:shadow-card">
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                                        <tech.icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2">{tech.title}</h3>
                                        <p className="text-muted-foreground">{tech.description}</p>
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
