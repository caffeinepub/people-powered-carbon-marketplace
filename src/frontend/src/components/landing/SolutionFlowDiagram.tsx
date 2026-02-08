import { Users, CheckCircle, Building2, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function SolutionFlowDiagram() {
    const steps = [
        {
            icon: Users,
            title: 'Individuals & MSMEs',
            description: 'Households, farmers, and small businesses take climate action'
        },
        {
            icon: CheckCircle,
            title: 'Verified Carbon Credits',
            description: 'AI-powered verification converts actions into tradeable credits'
        },
        {
            icon: Building2,
            title: 'Corporate Buyers',
            description: 'ESG-focused companies purchase verified credits for compliance'
        }
    ];

    return (
        <div className="relative">
            {/* Flow Steps */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-4">
                {steps.map((step, index) => (
                    <ScrollReveal key={index} delay={index * 100}>
                        <div className="relative">
                            {/* Card */}
                            <div className="bg-card border border-border rounded-lg p-6 h-full hover:border-primary/50 transition-all hover:shadow-card">
                                <div className="flex flex-col items-center text-center space-y-4">
                                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                                        <step.icon className="w-8 h-8 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-bold">{step.title}</h3>
                                    <p className="text-muted-foreground text-sm">
                                        {step.description}
                                    </p>
                                </div>
                            </div>

                            {/* Arrow (desktop only) */}
                            {index < steps.length - 1 && (
                                <div className="hidden lg:block absolute top-1/2 -right-6 -translate-y-1/2 z-10">
                                    <ArrowRight className="w-8 h-8 text-primary" />
                                </div>
                            )}

                            {/* Arrow (mobile) */}
                            {index < steps.length - 1 && (
                                <div className="lg:hidden flex justify-center my-4">
                                    <ArrowRight className="w-8 h-8 text-primary rotate-90" />
                                </div>
                            )}
                        </div>
                    </ScrollReveal>
                ))}
            </div>

            {/* Benefits */}
            <ScrollReveal delay={300}>
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-accent/10 border border-accent/20 rounded-lg p-6 text-center">
                        <h4 className="font-semibold text-lg mb-2">Simple Onboarding</h4>
                        <p className="text-sm text-muted-foreground">
                            Connect utility accounts or upload documents in minutes
                        </p>
                    </div>
                    <div className="bg-accent/10 border border-accent/20 rounded-lg p-6 text-center">
                        <h4 className="font-semibold text-lg mb-2">Automated Verification</h4>
                        <p className="text-sm text-muted-foreground">
                            AI validates carbon reduction with zero manual work
                        </p>
                    </div>
                    <div className="bg-accent/10 border border-accent/20 rounded-lg p-6 text-center">
                        <h4 className="font-semibold text-lg mb-2">Instant Monetization</h4>
                        <p className="text-sm text-muted-foreground">
                            Get paid as soon as credits are verified and sold
                        </p>
                    </div>
                </div>
            </ScrollReveal>
        </div>
    );
}
