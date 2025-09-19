import React from 'react';
import { Star, MapPin, Clock, CheckCircle, MessageCircle, Eye } from 'lucide-react';

const VendorCard = ({ vendor, variant = 'standard', onContact, onViewProfile }) => {
  const isFeatured = variant === 'featured';

  return (
    <div className={`bg-surface rounded-lg shadow-card hover:shadow-popover transition-all duration-250 border ${isFeatured ? 'border-primary ring-2 ring-primary ring-opacity-20' : 'border-gray-200'} animate-fadeIn`}>
      {isFeatured && (
        <div className="bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-t-lg">
          <span className="text-sm font-medium">Featured Vendor</span>
        </div>
      )}
      
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <h3 className="text-xl font-semibold text-gray-900">{vendor.name}</h3>
              {vendor.verificationStatus === 'verified' && (
                <CheckCircle className="text-success" size={20} />
              )}
            </div>
            <p className="text-gray-600 text-sm mb-2">{vendor.description}</p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <MapPin size={14} />
                <span>{vendor.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock size={14} />
                <span>Responds in {vendor.responseTime}</span>
              </div>
            </div>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-medium ${
            vendor.availability === 'Available' ? 'bg-success bg-opacity-10 text-success' :
            vendor.availability === 'Busy' ? 'bg-warning bg-opacity-10 text-warning' :
            'bg-error bg-opacity-10 text-error'
          }`}>
            {vendor.availability}
          </div>
        </div>

        {/* Rating and Stats */}
        <div className="flex items-center justify-between mb-4 py-3 bg-gray-50 rounded-lg px-4">
          <div className="flex items-center space-x-2">
            <div className="flex items-center space-x-1">
              <Star className="text-accent fill-current" size={16} />
              <span className="font-semibold text-gray-900">{vendor.rating}</span>
            </div>
            <span className="text-gray-500 text-sm">({vendor.reviewCount} reviews)</span>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Completion Rate</div>
            <div className="font-semibold text-gray-900">{vendor.completionRate}%</div>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {vendor.skills.slice(0, 3).map((skill, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-primary bg-opacity-10 text-primary text-sm rounded-full"
              >
                {skill}
              </span>
            ))}
            {vendor.skills.length > 3 && (
              <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                +{vendor.skills.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* Project Info */}
        <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
          <div>
            <div className="text-gray-500">Projects Completed</div>
            <div className="font-semibold text-gray-900">{vendor.projectCount}</div>
          </div>
          <div>
            <div className="text-gray-500">Avg. Project Value</div>
            <div className="font-semibold text-gray-900">{vendor.averageProjectValue}</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <button
            onClick={() => onViewProfile(vendor)}
            className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Eye size={16} />
            <span>View Profile</span>
          </button>
          <button
            onClick={() => onContact(vendor)}
            className="flex-1 flex items-center justify-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <MessageCircle size={16} />
            <span>Contact</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VendorCard;