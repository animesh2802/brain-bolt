import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
}

export const Button = ({ variant = 'primary', className, ...props }: ButtonProps) => {
    const variants = {
        primary: "bg-[var(--color-brand-primary)] text-white hover:opacity-90",
        secondary: "bg-[var(--color-brand-secondary)] text-white",
        outline: "border border-[var(--color-brand-primary)] text-[var(--color-brand-primary)] hover:bg-slate-800"
    };

    return (
        <button
            className={`px-6 py-3 rounded-(--radius-quiz) font-semibold transition-all shadow-(--shadow-brand) disabled:opacity-50 ${variants[variant]} ${className}`}
            {...props}
        />
    );
};