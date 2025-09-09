// NavItem.jsx - Composant pour les items de navigation simple

import { useState } from 'react';

const NavItem = ({ 
  icon: Icon, 
  children, 
  onClick, 
  active = false,
  className = ""
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (onClick) onClick();
  };

  return (
    <div 
      className={`
        flex items-center gap-3 py-3 px-4 rounded-lg cursor-pointer
        transition-all duration-200 ease-in-out
        ${active 
          ? 'bg-white text-gray-800 shadow-sm' 
          : isHovered 
            ? 'bg-white/10 text-white' 
            : 'text-white hover:text-white'
        }
        ${className}
      `}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {Icon && (
        <Icon className={`w-5 h-5 flex-shrink-0 ${active ? 'text-gray-700' : 'text-current'}`} />
      )}
      <span className="font-medium text-sm">{children}</span>
    </div>
  );
};

export default NavItem;