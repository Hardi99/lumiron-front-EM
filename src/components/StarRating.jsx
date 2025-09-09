// StarRating.jsx - Composant pour afficher les étoiles de rating

const StarRating = ({ 
  rating = 0, 
  maxStars = 5, 
  size = 'md',
  showValue = true,
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4', 
    lg: 'w-5 h-5',
    xl: 'w-6 h-6'
  };

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base', 
    xl: 'text-lg'
  };

  const starSize = sizeClasses[size] || sizeClasses.md;
  const textSize = textSizeClasses[size] || textSizeClasses.md;

  const renderStars = () => {
    const stars = [];
    
    for (let i = 1; i <= maxStars; i++) {
      const isFilled = i <= Math.floor(rating);
      const isHalfFilled = i === Math.ceil(rating) && rating % 1 !== 0;
      
      stars.push(
        <div key={i} className="relative">
          {/* Étoile vide (arrière-plan) */}
          <svg 
            className={`${starSize} text-gray-200`} 
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
          
          {/* Étoile remplie */}
          {(isFilled || isHalfFilled) && (
            <svg 
              className={`${starSize} text-yellow-400 absolute top-0 left-0`} 
              fill="currentColor" 
              viewBox="0 0 24 24"
              style={isHalfFilled ? { clipPath: 'inset(0 50% 0 0)' } : {}}
            >
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          )}
        </div>
      );
    }
    
    return stars;
  };

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <div className="flex items-center gap-0.5">
        {renderStars()}
      </div>
      
      {showValue && (
        <span className={`font-medium text-gray-700 ml-1 ${textSize}`}>
          {rating.toFixed(1)}/{maxStars}
        </span>
      )}
    </div>
  );
};

export default StarRating;