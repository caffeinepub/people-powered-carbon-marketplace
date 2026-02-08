import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';

interface LandingHeaderProps {
    onCtaClick: () => void;
}

export default function LandingHeader({ onCtaClick }: LandingHeaderProps) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
    useSmoothScroll();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '#problem', label: 'Problem' },
        { href: '#opportunity', label: 'Opportunity' },
        { href: '#solution', label: 'Solution' },
        { href: '#technology', label: 'Technology' },
        { href: '#business', label: 'Business' },
        { href: '#vision', label: 'Vision' }
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled
                    ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
                    : 'bg-transparent'
            }`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <a href="#hero" className="flex items-center space-x-3 group">
                        <img
                            src="/assets/generated/ppcm-logo.dim_512x512.png"
                            alt="PPCM Logo"
                            className="h-10 w-10 transition-transform group-hover:scale-110"
                        />
                        <span className="font-display font-bold text-lg hidden sm:inline-block">
                            PPCM
                        </span>
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* CTA Button */}
                    <div className="hidden lg:block">
                        <Button
                            onClick={onCtaClick}
                            size="lg"
                            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow-sm hover:shadow-glow-md transition-all"
                        >
                            Get Started
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden bg-background border-t border-border">
                    <nav className="container mx-auto px-4 py-6 flex flex-col space-y-4">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-base font-medium text-foreground/80 hover:text-primary transition-colors py-2"
                            >
                                {link.label}
                            </a>
                        ))}
                        <Button
                            onClick={() => {
                                setIsMobileMenuOpen(false);
                                onCtaClick();
                            }}
                            size="lg"
                            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                        >
                            Get Started
                        </Button>
                    </nav>
                </div>
            )}
        </header>
    );
}
