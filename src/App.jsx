import { useState } from 'react'
import { Sidebar } from './components'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const handleNavigation = (page) => {
    setCurrentPage(page)
    console.log(`Navigation vers: ${page}`)
  }

  const handleLogout = () => {
    console.log('Déconnexion demandée')
    // Ici vous pouvez ajouter la logique de déconnexion
    alert('Déconnexion en cours...')
  }

  const renderPageContent = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Tableau de bord</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-700 mb-2">Statistiques générales</h3>
                <p className="text-gray-600">Aperçu de vos performances</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-700 mb-2">Activité récente</h3>
                <p className="text-gray-600">Dernières actions effectuées</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold text-gray-700 mb-2">Notifications</h3>
                <p className="text-gray-600">Messages importants</p>
              </div>
            </div>
          </div>
        )
      case 'performances':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Performances Google Business</h1>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <p className="text-gray-600">Analyses des performances de votre présence Google Business</p>
            </div>
          </div>
        )
      case 'avis-clients':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Avis clients</h1>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <p className="text-gray-600">Gestion et analyse des avis clients</p>
            </div>
          </div>
        )
      case 'etablissements':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Établissements</h1>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <p className="text-gray-600">Gestion de vos établissements</p>
            </div>
          </div>
        )
      case 'settings':
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Paramètres</h1>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <p className="text-gray-600">Configuration de votre compte</p>
            </div>
          </div>
        )
      default:
        return (
          <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">{currentPage}</h1>
            <div className="bg-white p-6 rounded-lg shadow-sm border">
              <p className="text-gray-600">Page en cours de développement</p>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar 
        currentPage={currentPage}
        onNavigate={handleNavigation}
        onLogout={handleLogout}
      />
      
      {/* Contenu principal */}
      <main className="flex-1 overflow-auto">
        {renderPageContent()}
      </main>
    </div>
  )
}

export default App
