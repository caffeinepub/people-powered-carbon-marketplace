import { AlertCircle, TrendingDown, Users } from 'lucide-react';
import ScrollReveal from '../ScrollReveal';

export default function ProblemSection() {
    const problems = [
        {
            icon: AlertCircle,
            title: 'Exclusive Markets',
            description: 'Carbon markets exist but only large corporations can participate and benefit from carbon credits.'
        },
        {
            icon: Users,
            title: 'Excluded Majority',
            description: 'Households, farmers, and MSMEs are completely shut out despite taking meaningful climate action.'
        },
        {
            icon: TrendingDown,
            title: 'No Incentives',
            description: 'Without financial rewards, there is no motivation for mass adoption of climate-positive behaviors.'
        }
    ];

    return (
        <section id="problem" className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal>
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h2 className="text-display-md sm:text-display-lg font-display mb-6">
                            The Problem
                        </h2>
                        <p className="text-xl text-muted-foreground">
                            Carbon markets are broken. They benefit the few while excluding the many who could drive real change.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {problems.map((problem, index) => (
                        <ScrollReveal key={index} delay={index * 100}>
                            <div className="bg-card border border-border rounded-lg p-8 hover:border-destructive/50 transition-all hover:shadow-card">
                                <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
                                    <problem.icon className="w-6 h-6 text-destructive" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{problem.title}</h3>
                                <p className="text-muted-foreground">{problem.description}</p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
