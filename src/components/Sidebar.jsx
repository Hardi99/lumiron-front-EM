// Sidebar.jsx - Composant principal de la navbar verticale TESSAN

import { useState } from 'react';
import NavItem from './NavItem';
import ExpandableNavItem from './ExpandableNavItem';
import { 
  HomeIcon, 
  GoogleIcon, 
  LocationIcon, 
  SettingsIcon, 
  LogoutIcon 
} from './Icons';

const Sidebar = ({ 
  onNavigate, 
  currentPage = 'dashboard',
  onLogout 
}) => {
  const [activeSubItem, setActiveSubItem] = useState(null);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Données de navigation
  const googleBusinessItems = [
    { key: 'performances', label: 'Performances' },
    { key: 'avis-clients', label: 'Avis clients' },
    { key: 'template-reponses', label: 'Template de réponses' },
    { key: 'statistiques-avis', label: 'Statistiques des avis' },
    { key: 'posts', label: 'Posts' },
  ];

  const monReseauItems = [
    { key: 'etablissements', label: 'Établissements' },
    { key: 'modifications-groupees', label: 'Modifications groupées' },
  ];

  const handleNavigation = (page) => {
    setActiveSubItem(null);
    if (onNavigate) onNavigate(page);
  };

  const handleSubItemClick = (itemKey) => {
    setActiveSubItem(itemKey);
    if (onNavigate) onNavigate(itemKey);
  };

  const handleLogout = () => {
    if (onLogout) onLogout();
  };

  return (
    <div className={`h-screen bg-tessan-green text-white flex flex-col shadow-xl sidebar-scroll transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`}>
      {/* Header avec logo */}
      <div className="p-6 border-b border-white/10 flex items-center justify-between">
        <h1 className={`text-2xl font-bold tracking-[0.3em] ${isCollapsed ? 'hidden' : ''}`}>
          TESSAN
        </h1>
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isCollapsed ? "M9 5l7 7-7 7" : "M15 19l-7-7 7-7"} />
          </svg>
        </button>
      </div>

      {/* Navigation principale */}
      <div className="flex-1 px-4 py-6 space-y-2">
        {/* Tableau de bord */}
        <NavItem
          icon={HomeIcon}
          active={currentPage === 'dashboard'}
          onClick={() => handleNavigation('dashboard')}
        >
          Tableau de bord
        </NavItem>

        {/* Google Business */}
        <ExpandableNavItem
          icon={GoogleIcon}
          title="Google Business"
          items={googleBusinessItems}
          defaultExpanded={currentPage?.startsWith('google-business')}
          activeItem={activeSubItem}
          onItemClick={handleSubItemClick}
        />

        {/* Mon réseau */}
        <ExpandableNavItem
          icon={LocationIcon}
          title="Mon réseau"
          items={monReseauItems}
          defaultExpanded={currentPage?.startsWith('mon-reseau')}
          activeItem={activeSubItem}
          onItemClick={handleSubItemClick}
        />
      </div>

      {/* Footer avec actions */}
      <div className="px-4 py-6 space-y-2 border-t border-white/10">
        <NavItem
          icon={SettingsIcon}
          onClick={() => handleNavigation('settings')}
          active={currentPage === 'settings'}
        >
          Paramètres
        </NavItem>
        
        <NavItem
          icon={LogoutIcon}
          onClick={handleLogout}
          className="hover:bg-red-500/20 hover:text-red-300"
        >
          Se déconnecter
        </NavItem>
      </div>
    </div>
  );
};

export default Sidebar;