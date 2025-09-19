import React from 'react';
import { MapPin } from 'lucide-react';

const MapView = ({ vendors, onVendorSelect }) => {
  // Mock map positions for vendors
  const vendorPositions = [
    { id: 1, x: 20, y: 30 },
    { id: 2, x: 60, y: 25 },
    { id: 3, x: 45, y: 60 },
    { id: 4, x: 75, y: 45 },
    { id: 5, x: 35, y: 75 },
    { id: 6, x: 80, y: 20 }
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg p-6 h-80 relative overflow-hidden">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid grid-cols-8 grid-rows-6 h-full w-full">
          {[...Array(48)].map((_, i) => (
            <div key={i} className="border border-blue-200"></div>
          ))}
        </div>
      </div>

      {/* Vendor Markers */}
      {vendorPositions.map((position) => {
        const vendor = vendors.find(v => v.vendorId === position.id);
        if (!vendor) return null;

        return (
          <button
            key={position.id}
            onClick={() => onVendorSelect(vendor)}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
            style={{ left: `${position.x}%`, top: `${position.y}%` }}
          >
            <div className="relative">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <MapPin size={16} className="text-white" />
              </div>
              <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg p-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                <div className="text-sm font-medium text-gray-900">{vendor.name}</div>
                <div className="text-xs text-gray-600">{vendor.location}</div>
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white rotate-45"></div>
              </div>
            </div>
          </button>
        );
      })}

      {/* Map Title */}
      <div className="absolute top-4 left-4 bg-white bg-opacity-90 rounded-lg px-3 py-2">
        <div className="text-sm font-medium text-gray-900">Vendor Locations</div>
        <div className="text-xs text-gray-600">{vendors.length} vendors in your area</div>
      </div>
    </div>
  );
};

export default MapView;