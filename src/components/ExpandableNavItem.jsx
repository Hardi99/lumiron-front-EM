// ExpandableNavItem.jsx - Composant pour les items de navigation expandables

import { useState } from 'react';
import { PlusIcon, MinusIcon } from './Icons';
import SubMenuItem from './SubMenuItem';

const ExpandableNavItem = ({ 
  icon: Icon, 
  title, 
  items = [], 
  defaultExpanded = false,
  onItemClick,
  activeItem = null
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [isHovered, setIsHovered] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const handleItemClick = (itemKey) => {
    if (onItemClick) onItemClick(itemKey);
  };

  return (
    <div className="w-full">
      {/* Header expandable */}
      <div 
        className={`
          flex items-center justify-between py-3 px-4 rounded-lg cursor-pointer
          transition-all duration-200 ease-in-out
          ${isHovered || isExpanded 
            ? 'bg-white/5 text-white' 
            : 'text-white/90 hover:text-white'
          }
        `}
        onClick={toggleExpanded}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex items-center gap-3">
          {Icon && <Icon className="w-5 h-5 flex-shrink-0" />}
          <span className="font-medium text-sm">{title}</span>
        </div>
        
        {/* Bouton expand/collapse */}
        <div 
          className={`
            flex items-center justify-center w-6 h-6 rounded-full
            transition-all duration-200
            ${isExpanded || isHovered
              ? 'bg-white text-gray-700' 
              : 'bg-white/20 text-white hover:bg-white hover:text-gray-700'
            }
          `}
        >
          {isExpanded ? (
            <MinusIcon className="w-3 h-3" />
          ) : (
            <PlusIcon className="w-3 h-3" />
          )}
        </div>
      </div>

      {/* Sous-menu avec animation */}
      <div 
        className={`
          overflow-hidden transition-all duration-300 ease-in-out
          ${isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
        `}
      >
        <ul className="py-2 space-y-1">
          {items.map((item, index) => (
            <SubMenuItem 
              key={item.key || index}
              active={activeItem === item.key}
              onClick={() => handleItemClick(item.key)}
            >
              {item.label}
            </SubMenuItem>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ExpandableNavItem;