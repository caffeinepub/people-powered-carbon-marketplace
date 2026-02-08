import { Button } from '@/components/ui/button';
import ImpactStatsStrip from '../ImpactStatsStrip';
import EmailCaptureInline from '../EmailCaptureInline';
import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
    onCtaClick: () => void;
}

export default function HeroSection({ onCtaClick }: HeroSectionProps) {
    return (
        <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/assets/generated/hero-bg.dim_1920x1080.png"
                    alt=""
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 hero-gradient" />
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-5xl mx-auto text-center">
                    {/* Main Headline */}
                    <h1 className="text-display-lg sm:text-display-xl font-display mb-6 animate-fade-in">
                        Turning Climate Action Into{' '}
                        <span className="gradient-text">Income</span>
                    </h1>

                    {/* Subtext */}
                    <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-slide-up">
                        India's First People-Powered Carbon Credit Marketplace — Built for the World
                    </p>

                    {/* Email Capture */}
                    <div className="mb-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        <EmailCaptureInline />
                    </div>

                    {/* CTA Button */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <Button
                            onClick={onCtaClick}
                            size="lg"
                            variant="outline"
                            className="text-base px-6 py-5 border-border hover:bg-accent/10 hover:border-primary/50 transition-all"
                        >
                            Learn More
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>

                    {/* Impact Stats */}
                    <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        <ImpactStatsStrip />
                    </div>
                </div>
            </div>
        </section>
    );
}
