// SubMenuItem.jsx - Composant pour les items des sous-menus

import { useState } from 'react';

const SubMenuItem = ({ children, onClick, active = false }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (onClick) onClick();
  };

  return (
    <li 
      className={`
        cursor-pointer transition-all duration-200 ease-in-out
        py-2 px-4 ml-6 rounded-lg text-sm
        ${active 
          ? 'bg-white text-gray-800' 
          : isHovered 
            ? 'bg-white/10 text-white' 
            : 'text-white/90 hover:text-white'
        }
      `}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </li>
  );
};

export default SubMenuItem;