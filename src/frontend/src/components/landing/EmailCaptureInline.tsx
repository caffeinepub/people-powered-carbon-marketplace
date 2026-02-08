import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useEmailCapture } from '@/hooks/useEmailCapture';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';

export default function EmailCaptureInline() {
    const { email, error, isSubmitting, isSuccess, updateEmail, handleSubmit } = useEmailCapture();

    if (isSuccess) {
        return (
            <div className="flex items-center justify-center gap-3 p-4 rounded-lg bg-primary/10 border border-primary/20 animate-fade-in">
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                <p className="text-sm sm:text-base text-foreground font-medium">
                    Thank you! We'll be in touch soon.
                </p>
            </div>
        );
    }

    return (
        <div className="w-full max-w-md mx-auto">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
                        <Input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => updateEmail(e.target.value)}
                            disabled={isSubmitting}
                            className={`pl-10 h-12 text-base bg-background/80 backdrop-blur-sm border-border focus:border-primary focus:ring-2 focus:ring-primary/20 ${
                                error ? 'border-destructive focus:border-destructive focus:ring-destructive/20' : ''
                            }`}
                            aria-invalid={!!error}
                            aria-describedby={error ? 'email-error' : undefined}
                        />
                    </div>
                    {error && (
                        <p id="email-error" className="text-sm text-destructive mt-1.5 ml-1">
                            {error}
                        </p>
                    )}
                </div>
                <Button
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="h-12 px-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow-sm hover:shadow-glow-md transition-all whitespace-nowrap"
                >
                    {isSubmitting ? (
                        'Submitting...'
                    ) : (
                        <>
                            Get Early Access
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </>
                    )}
                </Button>
            </form>
            <p className="text-xs text-muted-foreground mt-3 text-center">
                Join investors, corporates, and climate partners building the future.
            </p>
        </div>
    );
}
