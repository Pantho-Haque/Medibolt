import React from 'react';

const Card = ({ 
  children, 
  title, 
  footer,
  className = '',
  ...props 
}) => {
  return (
    <div className={`overflow-hidden rounded-lg bg-white shadow dark:bg-gray-800 ${className}`} {...props}>
      {title && (
        <div className="border-b border-gray-200 px-4 py-5 sm:px-6 dark:border-gray-700">
          <h3 className="text-lg font-medium leading-6 text-gray-900 dark:text-white">{title}</h3>
        </div>
      )}
      <div className="px-4 py-5 sm:p-6">
        {children}
      </div>
      {footer && (
        <div className="border-t border-gray-200 px-4 py-4 sm:px-6 dark:border-gray-700">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;
