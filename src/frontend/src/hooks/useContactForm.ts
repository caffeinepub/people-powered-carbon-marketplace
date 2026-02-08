import { useState } from 'react';

interface FormData {
    name: string;
    email: string;
    organization: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    organization?: string;
    message?: string;
}

export function useContactForm() {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        organization: '',
        message: ''
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const validateEmail = (email: string) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const validate = (): boolean => {
        const newErrors: FormErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!formData.organization.trim()) {
            newErrors.organization = 'Organization is required';
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) {
            return;
        }

        setIsSubmitting(true);

        // Simulate submission delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        setIsSubmitting(false);
        setIsSuccess(true);

        // Reset form after 3 seconds
        setTimeout(() => {
            setFormData({ name: '', email: '', organization: '', message: '' });
            setIsSuccess(false);
        }, 3000);
    };

    const updateField = (field: keyof FormData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
        }
    };

    const reset = () => {
        setFormData({ name: '', email: '', organization: '', message: '' });
        setErrors({});
        setIsSuccess(false);
        setIsSubmitting(false);
    };

    return {
        formData,
        errors,
        isSubmitting,
        isSuccess,
        updateField,
        handleSubmit,
        reset
    };
}
