import { cn } from '@/lib/utils';
import { type ReactNode, type ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'outline-white';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  href?: string;
}

export function AppButton({
  variant = 'primary',
  size = 'md',
  children,
  className,
  href,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-body font-medium uppercase rounded-lg transition-all duration-250 cursor-pointer';

  const variants = {
    primary: 'bg-orange-brand text-white hover:scale-[1.03] hover:shadow-button-primary active:scale-[0.98]',
    secondary: 'bg-blue-primary text-white hover:bg-blue-light hover:shadow-button-secondary active:scale-[0.98]',
    outline: 'bg-transparent border-2 border-blue-primary text-blue-primary hover:bg-blue-primary hover:text-white active:scale-[0.98]',
    'outline-white': 'bg-transparent border-2 border-white text-white hover:bg-white hover:text-blue-deep active:scale-[0.98]',
  };

  const sizes = {
    sm: 'px-6 py-2.5 text-[13px]',
    md: 'px-8 py-3.5 text-sm',
    lg: 'px-10 py-4 text-base',
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} className={classes} onClick={(e) => {
        if (href.startsWith('#')) {
          e.preventDefault();
          const target = document.querySelector(href);
          target?.scrollIntoView({ behavior: 'smooth' });
        }
      }}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
