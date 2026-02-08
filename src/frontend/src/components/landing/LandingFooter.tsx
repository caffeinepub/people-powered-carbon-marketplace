import { Heart } from 'lucide-react';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';

export default function LandingFooter() {
    useSmoothScroll();

    const sections = [
        { href: '#hero', label: 'Home' },
        { href: '#problem', label: 'Problem' },
        { href: '#opportunity', label: 'Opportunity' },
        { href: '#solution', label: 'Solution' },
        { href: '#technology', label: 'Technology' },
        { href: '#business', label: 'Business Model' },
        { href: '#why', label: 'Why We Win' },
        { href: '#vision', label: 'Vision' }
    ];

    return (
        <footer className="bg-card border-t border-border">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    {/* Brand */}
                    <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                            <img
                                src="/assets/generated/ppcm-logo.dim_512x512.png"
                                alt="PPCM Logo"
                                className="h-10 w-10"
                            />
                            <span className="font-display font-bold text-lg">
                                People Powered Carbon Marketplace
                            </span>
                        </div>
                        <p className="text-sm text-muted-foreground max-w-xs">
                            Turning climate action into income. India's first people-powered carbon credit marketplace — built for the world.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h3 className="font-semibold text-sm mb-4">Navigation</h3>
                        <nav className="grid grid-cols-2 gap-2">
                            {sections.map((section) => (
                                <a
                                    key={section.href}
                                    href={section.href}
                                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                                >
                                    {section.label}
                                </a>
                            ))}
                        </nav>
                    </div>

                    {/* MVP Disclaimer */}
                    <div>
                        <h3 className="font-semibold text-sm mb-4">About This Site</h3>
                        <p className="text-sm text-muted-foreground">
                            This is an MVP demonstration website created for investor and partner presentations. 
                            The platform is currently in development.
                        </p>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                    <p className="text-sm text-muted-foreground">
                        © 2026. Built with <Heart className="inline h-4 w-4 text-primary fill-primary" /> using{' '}
                        <a
                            href="https://caffeine.ai"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                        >
                            caffeine.ai
                        </a>
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Climate action starts with you.
                    </p>
                </div>
            </div>
        </footer>
    );
}
