'use client';

import { useState } from 'react';
import { GameCard } from '@/components/GameCard';
import { AddGameModal, GameData } from '@/components/AddGameModal';
import { UserProfile } from '@/components/UserProfile';
import { AuthModal } from '@/components/AuthModal';
import { mockUser, mockGames } from '@/data/mockData';
import { useUser } from '@/contexts/UserContext';
import { Plus, Search, Trophy, Clock, Heart, LogIn, LogOut, User } from 'lucide-react';

export default function HomePage() {
  const { user, login, logout, isAuthenticated, isLoading } = useUser();
  const [showAddGame, setShowAddGame] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'playing' | 'finished' | 'backlog'>('playing');

  const filteredGames = mockGames.filter(game =>
    game.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const gamesByStatus = {
    playing: filteredGames.filter(g => g.status === 'playing'),
    finished: filteredGames.filter(g => g.status === 'finished'),
    backlog: filteredGames.filter(g => g.status === 'backlog')
  };

  const handleAuthSuccess = (userData: any) => {
    login(userData);
    setShowAuth(false);
  };

  const handleAddGame = (gameData: GameData) => {
    // In a real app, this would save to the backend
    // For now, we'll just add to the mock data
    const newGame = {
      ...gameData,
      id: Date.now().toString(),
    };
    // You could add this to a games state here
    console.log('Added game:', newGame);
  };

  const handleLogout = () => {
    logout();
  };

  // Show loading state while checking authentication
  if (isLoading) {
    console.log('Loading state:', { user, isAuthenticated, isLoading });
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Playlog
              </h1>
              <div className="hidden md:flex items-center space-x-6">
                <button
                  onClick={() => setActiveTab('playing')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === 'playing'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  Playing
                </button>
                <button
                  onClick={() => setActiveTab('finished')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === 'finished'
                      ? 'bg-green-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  Finished
                </button>
                <button
                  onClick={() => setActiveTab('backlog')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === 'backlog'
                      ? 'bg-orange-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  Backlog
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search games..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {isAuthenticated ? (
                <>
                  <button
                    onClick={() => setShowAddGame(true)}
                    className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 transform hover:scale-105"
                  >
                    <Plus className="h-4 w-4" />
                    <span>Add Game</span>
                  </button>

                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <img
                        src={user?.avatar}
                        alt={user?.username}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="text-sm font-medium text-gray-300 hidden sm:block">
                        {user?.username}
                      </span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-1 px-3 py-2 bg-gray-700 hover:bg-gray-600 rounded-md text-sm font-medium transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      <span className="hidden sm:inline">Logout</span>
                    </button>
                  </div>
                </>
              ) : (
                <button
                  onClick={() => setShowAuth(true)}
                  className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 transform hover:scale-105"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Sign In</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {isAuthenticated && user ? (
              <UserProfile user={user} />
            ) : (
              <div className="bg-gray-800 rounded-lg p-6 text-center">
                <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2">Welcome to Playlog</h3>
                <p className="text-gray-400 mb-4">
                  Sign in to start tracking your gaming journey and connect with other players.
                </p>
                <button
                  onClick={() => setShowAuth(true)}
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 transform hover:scale-105"
                >
                  Get Started
                </button>
              </div>
            )}

            {/* Quick Stats */}
            <div className="mt-6 bg-gray-800 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4">Your Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Games Logged</span>
                  <span className="font-semibold">{mockGames.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Currently Playing</span>
                  <span className="font-semibold text-blue-400">
                    {gamesByStatus.playing.length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Completed</span>
                  <span className="font-semibold text-green-400">
                    {gamesByStatus.finished.length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Backlog</span>
                  <span className="font-semibold text-orange-400">
                    {gamesByStatus.backlog.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Mobile Tabs */}
            <div className="md:hidden mb-6">
              <div className="flex space-x-1 bg-gray-800 p-1 rounded-lg">
                {[
                  { key: 'playing', label: 'Playing', count: gamesByStatus.playing.length },
                  { key: 'finished', label: 'Finished', count: gamesByStatus.finished.length },
                  { key: 'backlog', label: 'Backlog', count: gamesByStatus.backlog.length }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === tab.key
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                ))}
              </div>
            </div>

            {/* Games Grid */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold capitalize">
                  {activeTab} Games ({gamesByStatus[activeTab].length})
                </h2>
                {gamesByStatus[activeTab].length === 0 && (
                  <p className="text-gray-400">No games in this category yet.</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {gamesByStatus[activeTab].map((game) => (
                  <GameCard key={game.id} game={game} />
                ))}
              </div>

              {gamesByStatus[activeTab].length === 0 && (
                <div className="text-center py-12">
                  <div className="mx-auto w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center mb-4">
                    <Trophy className="h-8 w-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-300 mb-2">
                    No {activeTab} games yet
                  </h3>
                  <p className="text-gray-500 mb-4">
                    {isAuthenticated
                      ? "Start building your gaming library by adding your first game!"
                      : "Sign in to start building your gaming library!"
                    }
                  </p>
                  {isAuthenticated ? (
                    <button
                      onClick={() => setShowAddGame(true)}
                      className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Your First Game</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowAuth(true)}
                      className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      <LogIn className="h-4 w-4" />
                      <span>Sign In to Get Started</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add Game Modal */}
      {showAddGame && isAuthenticated && (
        <AddGameModal
          isOpen={showAddGame}
          onClose={() => setShowAddGame(false)}
          onAddGame={handleAddGame}
        />
      )}

      {/* Auth Modal */}
      {showAuth && (
        <AuthModal
          isOpen={showAuth}
          onClose={() => setShowAuth(false)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
} 