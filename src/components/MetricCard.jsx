// MetricCard.jsx - Composant pour les cartes de métriques du dashboard

const MetricCard = ({ 
  title, 
  value, 
  subtitle, 
  trend, 
  icon: Icon,
  color = 'blue',
  onClick 
}) => {
  const colorClasses = {
    blue: {
      icon: 'text-blue-600 bg-blue-50',
      value: 'text-blue-600',
      border: 'border-blue-100'
    },
    green: {
      icon: 'text-green-600 bg-green-50',
      value: 'text-green-600', 
      border: 'border-green-100'
    },
    purple: {
      icon: 'text-purple-600 bg-purple-50',
      value: 'text-purple-600',
      border: 'border-purple-100'
    },
    orange: {
      icon: 'text-orange-600 bg-orange-50', 
      value: 'text-orange-600',
      border: 'border-orange-100'
    }
  };

  const currentColor = colorClasses[color] || colorClasses.blue;

  return (
    <div 
      className={`
        bg-white rounded-xl p-6 border ${currentColor.border}
        hover:shadow-lg transition-all duration-200 cursor-pointer
        group
      `}
      onClick={onClick}
    >
      {/* Header avec icône et titre */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          {Icon && (
            <div className={`p-2 rounded-lg ${currentColor.icon}`}>
              <Icon className="w-5 h-5" />
            </div>
          )}
          <h3 className="font-medium text-gray-700 text-sm">{title}</h3>
        </div>
      </div>

      {/* Valeur principale */}
      <div className="mb-2">
        <span className={`text-2xl font-bold ${currentColor.value}`}>
          {value}
        </span>
      </div>

      {/* Sous-titre */}
      {subtitle && (
        <p className="text-gray-500 text-sm mb-3">{subtitle}</p>
      )}

      {/* Tendance (optionnelle) */}
      {trend && (
        <div className="flex items-center gap-1">
          <span className={`text-xs font-medium ${trend.positive ? 'text-green-600' : 'text-red-600'}`}>
            {trend.positive ? '↗' : '↘'} {trend.value}
          </span>
          <span className="text-gray-400 text-xs">{trend.period}</span>
        </div>
      )}
    </div>
  );
};

export default MetricCard;