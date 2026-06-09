import { ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'default' | 'ghost' | 'danger' | 'sm-primary' | 'sm';
}

export function Button({ variant = 'default', className, children, ...props }: ButtonProps) {
  const base = 'inline-flex items-center gap-1.5 font-medium cursor-pointer rounded-xl border transition-all whitespace-nowrap disabled:opacity-50';
  const variants: Record<string, string> = {
    default:     'px-4 py-2 text-sm border-gray-200 bg-white text-gray-700 hover:bg-gray-50',
    primary:     'px-4 py-2 text-sm border-blue-600 bg-blue-600 text-white hover:bg-blue-700',
    ghost:       'px-4 py-2 text-sm border-transparent bg-transparent text-gray-500 hover:bg-gray-100',
    danger:      'px-4 py-2 text-sm border-transparent bg-red-50 text-red-700 hover:bg-red-100',
    sm:          'px-3 py-1.5 text-xs border-gray-200 bg-white text-gray-700 hover:bg-gray-50',
    'sm-primary':'px-3 py-1.5 text-xs border-blue-600 bg-blue-600 text-white hover:bg-blue-700',
  };
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}