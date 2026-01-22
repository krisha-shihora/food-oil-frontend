/**
 * SectionHeader - Reusable section header component with title and subtitle
 * Uses earthy colors (gold, green, brown) with mobile-first design
 * 
 * @param {Object} props - Component props
 * @param {string} props.title - Main title text
 * @param {string} props.subtitle - Subtitle text (optional)
 * @param {string} props.className - Additional CSS classes
 * @param {string} props.titleClassName - Additional CSS classes for title
 * @param {string} props.subtitleClassName - Additional CSS classes for subtitle
 */
export const SectionHeader = ({
  title,
  subtitle,
  className = '',
  titleClassName = '',
  subtitleClassName = '',
}) => {
  return (
    <div className={`text-center mb-8 md:mb-12 ${className}`}>
      <h2
        className={`text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-3 md:mb-4 ${titleClassName}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base md:text-lg text-gray-600 max-w-2xl mx-auto ${subtitleClassName}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
