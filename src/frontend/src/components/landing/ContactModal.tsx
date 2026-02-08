import { useEffect } from 'react';
import { X } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useContactForm } from '../../hooks/useContactForm';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
    intent?: string;
}

export default function ContactModal({ isOpen, onClose, intent }: ContactModalProps) {
    const { formData, errors, isSubmitting, isSuccess, updateField, handleSubmit, reset } = useContactForm();

    useEffect(() => {
        if (intent && isOpen) {
            updateField('message', `I'm interested in: ${intent}\n\n`);
        }
    }, [intent, isOpen]);

    const handleClose = () => {
        reset();
        onClose();
    };

    return (
        <Dialog open={isOpen} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">
                        {isSuccess ? 'Thank You!' : 'Get in Touch'}
                    </DialogTitle>
                    <DialogDescription>
                        {isSuccess
                            ? "We've received your message and will get back to you soon."
                            : 'Join the climate economy. Fill out the form below and our team will reach out.'}
                    </DialogDescription>
                </DialogHeader>

                {isSuccess ? (
                    <div className="py-8 text-center">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg
                                className="w-8 h-8 text-primary"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        </div>
                        <p className="text-muted-foreground mb-6">
                            Your submission has been received. We'll be in touch shortly to discuss how you can be part of the climate revolution.
                        </p>
                        <Button onClick={handleClose} className="w-full">
                            Close
                        </Button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name *</Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) => updateField('name', e.target.value)}
                                placeholder="Your full name"
                                className={errors.name ? 'border-destructive' : ''}
                            />
                            {errors.name && (
                                <p className="text-sm text-destructive">{errors.name}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">Email *</Label>
                            <Input
                                id="email"
                                type="email"
                                value={formData.email}
                                onChange={(e) => updateField('email', e.target.value)}
                                placeholder="your.email@example.com"
                                className={errors.email ? 'border-destructive' : ''}
                            />
                            {errors.email && (
                                <p className="text-sm text-destructive">{errors.email}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="organization">Organization *</Label>
                            <Input
                                id="organization"
                                value={formData.organization}
                                onChange={(e) => updateField('organization', e.target.value)}
                                placeholder="Your company or organization"
                                className={errors.organization ? 'border-destructive' : ''}
                            />
                            {errors.organization && (
                                <p className="text-sm text-destructive">{errors.organization}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="message">Message *</Label>
                            <Textarea
                                id="message"
                                value={formData.message}
                                onChange={(e) => updateField('message', e.target.value)}
                                placeholder="Tell us about your interest..."
                                rows={4}
                                className={errors.message ? 'border-destructive' : ''}
                            />
                            {errors.message && (
                                <p className="text-sm text-destructive">{errors.message}</p>
                            )}
                        </div>

                        <div className="flex space-x-3 pt-4">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={handleClose}
                                className="flex-1"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex-1 bg-primary hover:bg-primary/90"
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </Button>
                        </div>
                    </form>
                )}
            </DialogContent>
        </Dialog>
    );
}
