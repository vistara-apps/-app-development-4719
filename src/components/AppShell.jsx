import React, { useState } from 'react';
import { Search, MapPin, Filter, Menu, X, User, Bell, Settings } from 'lucide-react';

const AppShell = ({ children, onSearch, onFilterChange, currentUser, onSubscriptionClick }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface shadow-card border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Navigation */}
            <div className="flex items-center space-x-8">
              <div className="flex items-center">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                >
                  {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
                <div className="flex items-center space-x-2 ml-2 md:ml-0">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">V</span>
                  </div>
                  <span className="text-xl font-semibold text-gray-900">VendorVerse</span>
                </div>
              </div>
              <nav className="hidden md:flex space-x-8">
                <a href="#" className="text-gray-900 hover:text-primary font-medium">Find Vendors</a>
                <a href="#" className="text-gray-600 hover:text-primary">Projects</a>
                <a href="#" className="text-gray-600 hover:text-primary">Messages</a>
              </nav>
            </div>

            {/* Search Bar */}
            <div className="hidden md:block flex-1 max-w-lg mx-8">
              <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Find a service..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                />
              </form>
            </div>

            {/* User Actions */}
            <div className="flex items-center space-x-4">
              <button
                onClick={onSubscriptionClick}
                className="hidden md:block bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"
              >
                Upgrade Plan
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-900">
                <Bell size={20} />
              </button>
              <button className="p-2 text-gray-600 hover:text-gray-900">
                <Settings size={20} />
              </button>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <User size={16} className="text-gray-600" />
                </div>
                <span className="hidden md:block text-sm text-gray-700">{currentUser?.name || 'User'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden px-6 pb-4">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Find a service..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </form>
        </div>
      </header>

      {/* Sidebar Overlay for Mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black opacity-50" onClick={() => setSidebarOpen(false)}></div>
          <div className="absolute left-0 top-0 h-full w-64 bg-surface shadow-lg">
            <div className="p-6">
              <nav className="space-y-4">
                <a href="#" className="block text-gray-900 hover:text-primary font-medium">Find Vendors</a>
                <a href="#" className="block text-gray-600 hover:text-primary">Projects</a>
                <a href="#" className="block text-gray-600 hover:text-primary">Messages</a>
                <button
                  onClick={onSubscriptionClick}
                  className="w-full bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium mt-4"
                >
                  Upgrade Plan
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 md:px-8 py-8">
        {children}
      </main>
    </div>
  );
};

export default AppShell;