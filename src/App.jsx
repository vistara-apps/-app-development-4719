import React, { useState, useMemo } from 'react';
import AppShell from './components/AppShell';
import VendorCard from './components/VendorCard';
import FilterDropdown from './components/FilterDropdown';
import SubscriptionModal from './components/SubscriptionModal';
import VendorDetailModal from './components/VendorDetailModal';
import MapView from './components/MapView';
import { vendors, industries, skillCategories } from './data/mockData';
import { Grid, List, Map, Filter, Search } from 'lucide-react';

function App() {
  // State Management
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedAvailability, setSelectedAvailability] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid', 'list', 'map'
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [showVendorDetail, setShowVendorDetail] = useState(false);
  const [currentUser] = useState({ name: 'John Doe', plan: 'Free', searchesUsed: 2, searchLimit: 5 });

  // Location options
  const locations = ['All Locations', ...new Set(vendors.map(v => v.location))];
  const availabilityOptions = ['All Availability', 'Available', 'Busy', 'Limited'];

  // Filtered Vendors
  const filteredVendors = useMemo(() => {
    return vendors.filter(vendor => {
      // Search query filter
      if (searchQuery && !vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !vendor.description.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !vendor.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))) {
        return false;
      }

      // Industry filter
      if (selectedIndustry && selectedIndustry !== 'All Industries' && vendor.industry !== selectedIndustry) {
        return false;
      }

      // Skills filter
      if (selectedSkills.length > 0 && !selectedSkills.includes('All Skills')) {
        if (!selectedSkills.some(skill => vendor.skills.includes(skill))) {
          return false;
        }
      }

      // Location filter
      if (selectedLocation && selectedLocation !== 'All Locations' && vendor.location !== selectedLocation) {
        return false;
      }

      // Availability filter
      if (selectedAvailability && selectedAvailability !== 'All Availability' && vendor.availability !== selectedAvailability) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedIndustry, selectedSkills, selectedLocation, selectedAvailability]);

  // Event Handlers
  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const handleContactVendor = (vendor) => {
    if (currentUser.searchesUsed >= currentUser.searchLimit && currentUser.plan === 'Free') {
      setShowSubscriptionModal(true);
      return;
    }
    
    alert(`Starting conversation with ${vendor.name}! This feature would open a messaging interface.`);
  };

  const handleViewProfile = (vendor) => {
    setSelectedVendor(vendor);
    setShowVendorDetail(true);
  };

  const handleSelectPlan = (plan) => {
    alert(`Selected ${plan.name} plan! This would integrate with payment processing.`);
    setShowSubscriptionModal(false);
  };

  const clearFilters = () => {
    setSelectedIndustry('');
    setSelectedSkills([]);
    setSelectedLocation('');
    setSelectedAvailability('');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-background">
      <AppShell
        onSearch={handleSearch}
        currentUser={currentUser}
        onSubscriptionClick={() => setShowSubscriptionModal(true)}
      >
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-semibold text-gray-900 mb-4">Find the perfect vendor, fast.</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Connect with vetted vendors for your project needs. Streamline selection and ensure reliable partnerships.
          </p>
          
          {/* Search Usage Indicator */}
          <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-sm border border-gray-200 mb-8">
            <Search size={16} className="text-gray-400" />
            <span className="text-sm text-gray-600">
              {currentUser.searchesUsed} of {currentUser.searchLimit} searches used ({currentUser.plan} plan)
            </span>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-surface rounded-lg shadow-card p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between space-y-4 lg:space-y-0 lg:space-x-6">
            {/* Filter Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 flex-1">
              <FilterDropdown
                label="Industry"
                options={industries}
                selectedValues={selectedIndustry}
                onChange={setSelectedIndustry}
                variant="singleSelect"
                placeholder="All Industries"
              />
              <FilterDropdown
                label="Skills"
                options={skillCategories}
                selectedValues={selectedSkills}
                onChange={setSelectedSkills}
                variant="multiSelect"
                placeholder="All Skills"
              />
              <FilterDropdown
                label="Location"
                options={locations}
                selectedValues={selectedLocation}
                onChange={setSelectedLocation}
                variant="singleSelect"
                placeholder="All Locations"
              />
              <FilterDropdown
                label="Availability"
                options={availabilityOptions}
                selectedValues={selectedAvailability}
                onChange={setSelectedAvailability}
                variant="singleSelect"
                placeholder="All Availability"
              />
            </div>

            {/* Filter Actions */}
            <div className="flex items-center space-x-3">
              <button
                onClick={clearFilters}
                className="px-4 py-2 text-gray-600 hover:text-gray-900 text-sm font-medium"
              >
                Clear Filters
              </button>
              <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-gray-600'}`}
                >
                  <Grid size={16} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : 'text-gray-600'}`}
                >
                  <List size={16} />
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`p-2 rounded ${viewMode === 'map' ? 'bg-white shadow-sm' : 'text-gray-600'}`}
                >
                  <Map size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              {filteredVendors.length === 0 ? 'No vendors found' : 
               filteredVendors.length === 1 ? '1 vendor found' : 
               `${filteredVendors.length} vendors found`}
            </h2>
            {searchQuery && (
              <p className="text-gray-600 mt-1">
                Results for "{searchQuery}"
              </p>
            )}
          </div>
        </div>

        {/* Results Content */}
        {viewMode === 'map' ? (
          <MapView 
            vendors={filteredVendors} 
            onVendorSelect={handleViewProfile}
          />
        ) : (
          <div className={
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }>
            {filteredVendors.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Filter size={48} className="mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No vendors found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your filters or search criteria to find more vendors.
                </p>
                <button
                  onClick={clearFilters}
                  className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              filteredVendors.map((vendor, index) => (
                <VendorCard
                  key={vendor.vendorId}
                  vendor={vendor}
                  variant={index === 0 ? 'featured' : 'standard'}
                  onContact={handleContactVendor}
                  onViewProfile={handleViewProfile}
                />
              ))
            )}
          </div>
        )}

        {/* Load More Button (if needed) */}
        {filteredVendors.length > 0 && (
          <div className="text-center mt-12">
            <button className="bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 font-medium">
              Load More Vendors
            </button>
          </div>
        )}
      </AppShell>

      {/* Modals */}
      <SubscriptionModal
        isOpen={showSubscriptionModal}
        onClose={() => setShowSubscriptionModal(false)}
        onSelectPlan={handleSelectPlan}
      />

      <VendorDetailModal
        vendor={selectedVendor}
        isOpen={showVendorDetail}
        onClose={() => setShowVendorDetail(false)}
        onContact={handleContactVendor}
      />
    </div>
  );
}

export default App;