import { forwardRef } from 'react';

/**
 * Button - Reusable button component with primary and secondary variants
 * Uses earthy colors (gold, green, brown) with mobile-first design
 * 
 * @param {Object} props - Component props
 * @param {string} props.variant - Button variant: 'primary' | 'secondary' (default: 'primary')
 * @param {string} props.className - Additional CSS classes
 * @param {React.ReactNode} props.children - Button content
 * @param {React.ButtonHTMLAttributes} props.rest - All other button props
 */
export const Button = forwardRef(
  ({ variant = 'primary', className = '', children, ...rest }, ref) => {
    const baseClasses =
      'inline-flex items-center justify-center px-4 py-2 md:px-6 md:py-3 text-sm md:text-base font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variantClasses = {
      primary:
        'bg-amber-600 text-white hover:bg-amber-700 active:bg-amber-800 focus:ring-amber-500 shadow-md hover:shadow-lg',
      secondary:
        'bg-emerald-700 text-white hover:bg-emerald-800 active:bg-emerald-900 focus:ring-emerald-500 shadow-md hover:shadow-lg',
    };

    const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`.trim();

    return (
      <button ref={ref} className={combinedClasses} {...rest}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
