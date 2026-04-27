import clsx from 'clsx';

export default function Button({ children, variant = 'primary', className, ...props }) {
  return (
    <button
      className={clsx(
        'px-4 py-2 rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
        variant === 'primary' && 'bg-pica-blue text-white hover:bg-blue-700 focus:ring-pica-blue',
        variant === 'secondary' && 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-400',
        variant === 'danger' && 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-600',
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}