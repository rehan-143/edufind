import { InputHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        'w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 bg-white',
        'focus:outline-none focus:border-blue-500 transition-colors',
        className
      )}
      style={{ fontFamily: 'inherit' }}
      {...props}
    />
  );
}