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
        'bg-[#e0a503] text-white hover:bg-[#c89403] active:bg-[#b08302] focus:ring-[#e0a503] shadow-md hover:shadow-lg',
      secondary:
        'bg-[#008fc4] text-white hover:bg-[#007aa3] active:bg-[#006682] focus:ring-[#008fc4] shadow-md hover:shadow-lg',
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
