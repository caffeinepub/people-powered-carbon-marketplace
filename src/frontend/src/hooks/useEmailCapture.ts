import { useState } from 'react';

export function useEmailCapture() {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const validateEmail = (email: string) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Clear previous error
        setError('');

        // Validate email
        if (!email.trim()) {
            setError('Email is required');
            return;
        }

        if (!validateEmail(email)) {
            setError('Please enter a valid email address');
            return;
        }

        // Simulate submission
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 800));
        setIsSubmitting(false);
        setIsSuccess(true);

        // Reset after 5 seconds
        setTimeout(() => {
            setEmail('');
            setIsSuccess(false);
        }, 5000);
    };

    const updateEmail = (value: string) => {
        setEmail(value);
        if (error) {
            setError('');
        }
    };

    const reset = () => {
        setEmail('');
        setError('');
        setIsSuccess(false);
        setIsSubmitting(false);
    };

    return {
        email,
        error,
        isSubmitting,
        isSuccess,
        updateEmail,
        handleSubmit,
        reset
    };
}
