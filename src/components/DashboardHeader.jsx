// DashboardHeader.jsx - Header du dashboard avec profil utilisateur

const DashboardHeader = ({ 
  userName = "Utilisateur",
  profileSection = null 
}) => {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Salutation */}
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Bonjour, {userName}
          </h1>
        </div>

        {/* Section profil/actions (Google Business Profile par ex.) */}
        {profileSection && (
          <div className="flex items-center space-x-4">
            {profileSection}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardHeader;