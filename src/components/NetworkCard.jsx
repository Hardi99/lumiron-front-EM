// NetworkCard.jsx - Composant pour les cartes colorées de la section Mon réseau

const NetworkCard = ({ 
  title, 
  value, 
  subtitle, 
  icon: Icon,
  color = 'green',
  progress,
  onClick 
}) => {
  const colorClasses = {
    green: {
      bg: 'bg-green-500',
      text: 'text-green-600',
      bgLight: 'bg-green-50',
      border: 'border-green-100'
    },
    yellow: {
      bg: 'bg-yellow-500', 
      text: 'text-yellow-600',
      bgLight: 'bg-yellow-50',
      border: 'border-yellow-100'
    },
    red: {
      bg: 'bg-red-500',
      text: 'text-red-600', 
      bgLight: 'bg-red-50',
      border: 'border-red-100'
    },
    blue: {
      bg: 'bg-blue-500',
      text: 'text-blue-600',
      bgLight: 'bg-blue-50', 
      border: 'border-blue-100'
    }
  };

  const currentColor = colorClasses[color] || colorClasses.green;

  return (
    <div 
      className={`
        bg-white rounded-xl p-6 border ${currentColor.border}
        hover:shadow-lg transition-all duration-200 cursor-pointer
        group relative overflow-hidden
      `}
      onClick={onClick}
    >
      {/* Icône avec fond coloré */}
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-full ${currentColor.bg} flex items-center justify-center`}>
          {Icon && <Icon className="w-6 h-6 text-white" />}
        </div>
        
        {/* Flèche indicatrice (optionnelle) */}
        <div className="text-gray-400 group-hover:text-gray-600 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      {/* Valeur principale */}
      <div className="mb-2">
        <span className={`text-3xl font-bold ${currentColor.text}`}>
          {value}
        </span>
        {progress && (
          <span className="text-lg font-medium text-gray-600 ml-1">
            %
          </span>
        )}
      </div>

      {/* Titre */}
      <h3 className="font-semibold text-gray-900 text-lg mb-2">{title}</h3>

      {/* Sous-titre/Description */}
      {subtitle && (
        <p className="text-gray-500 text-sm leading-relaxed">{subtitle}</p>
      )}

      {/* Barre de progression (si pourcentage) */}
      {progress && (
        <div className="mt-4">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${currentColor.bg} transition-all duration-300`}
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default NetworkCard;