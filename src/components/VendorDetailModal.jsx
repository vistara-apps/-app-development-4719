import React, { useState } from 'react';
import { X, Star, MapPin, Clock, CheckCircle, MessageCircle, ExternalLink, Calendar, DollarSign } from 'lucide-react';

const VendorDetailModal = ({ vendor, isOpen, onClose, onContact }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !vendor) return null;

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' }
  ];

  const mockReviews = [
    { 
      client: "Sarah Johnson", 
      company: "TechCorp", 
      rating: 5, 
      comment: "Exceptional work quality and great communication throughout the project.",
      date: "2 weeks ago",
      project: "E-commerce Website"
    },
    { 
      client: "Mike Chen", 
      company: "StartupXYZ", 
      rating: 5, 
      comment: "Delivered ahead of schedule and exceeded expectations. Highly recommended!",
      date: "1 month ago",
      project: "Mobile App Development"
    },
    { 
      client: "Lisa Rodriguez", 
      company: "DesignStudio", 
      rating: 4, 
      comment: "Professional service with attention to detail. Great results.",
      date: "2 months ago",
      project: "Brand Identity"
    }
  ];

  const mockPortfolio = [
    { name: "E-commerce Platform", type: "Web Development", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400" },
    { name: "Mobile Banking App", type: "Mobile Development", image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400" },
    { name: "SaaS Dashboard", type: "UI/UX Design", image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400" }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black opacity-50" onClick={onClose}></div>
      <div className="relative bg-surface rounded-lg shadow-popover max-w-4xl w-full max-h-[90vh] overflow-hidden animate-slideUp">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-200">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h2 className="text-2xl font-semibold text-gray-900">{vendor.name}</h2>
              {vendor.verificationStatus === 'verified' && (
                <CheckCircle className="text-success" size={24} />
              )}
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                vendor.availability === 'Available' ? 'bg-success bg-opacity-10 text-success' :
                vendor.availability === 'Busy' ? 'bg-warning bg-opacity-10 text-warning' :
                'bg-error bg-opacity-10 text-error'
              }`}>
                {vendor.availability}
              </div>
            </div>
            <p className="text-gray-600 mb-3">{vendor.description}</p>
            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center space-x-1">
                <MapPin size={16} />
                <span>{vendor.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock size={16} />
                <span>Responds in {vendor.responseTime}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="text-accent fill-current" size={16} />
                <span className="font-medium text-gray-900">{vendor.rating}</span>
                <span>({vendor.reviewCount} reviews)</span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <X size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 text-sm font-medium border-b-2 ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-96">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{vendor.projectCount}</div>
                  <div className="text-sm text-gray-600">Projects</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{vendor.completionRate}%</div>
                  <div className="text-sm text-gray-600">Completion</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{vendor.rating}</div>
                  <div className="text-sm text-gray-600">Rating</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900">{vendor.responseTime}</div>
                  <div className="text-sm text-gray-600">Response</div>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Skills & Expertise</h3>
                <div className="flex flex-wrap gap-2">
                  {vendor.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-2 bg-primary bg-opacity-10 text-primary rounded-lg text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pricing Info */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Pricing Information</h3>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <DollarSign size={16} className="text-gray-600" />
                    <span className="text-sm text-gray-600">Average Project Value</span>
                  </div>
                  <div className="text-xl font-semibold text-gray-900">{vendor.averageProjectValue}</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'portfolio' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Recent Work</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {mockPortfolio.map((item, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg overflow-hidden">
                    <div className="h-32 bg-gradient-to-br from-primary to-accent"></div>
                    <div className="p-4">
                      <h4 className="font-medium text-gray-900 mb-1">{item.name}</h4>
                      <p className="text-sm text-gray-600">{item.type}</p>
                    </div>
                  </div>
                ))}
              </div>
              <a
                href={vendor.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-primary hover:text-blue-700"
              >
                <ExternalLink size={16} />
                <span>View Full Portfolio</span>
              </a>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Client Reviews</h3>
              {mockReviews.map((review, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="font-medium text-gray-900">{review.client}</div>
                      <div className="text-sm text-gray-600">{review.company} • {review.project}</div>
                    </div>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className={i < review.rating ? 'text-accent fill-current' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-2">{review.comment}</p>
                  <div className="text-sm text-gray-500">{review.date}</div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900">Get in Touch</h3>
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Project Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary">
                      <option>Web Development</option>
                      <option>Mobile App</option>
                      <option>UI/UX Design</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Budget Range</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary">
                      <option>$5,000 - $10,000</option>
                      <option>$10,000 - $25,000</option>
                      <option>$25,000 - $50,000</option>
                      <option>$50,000+</option>
                    </select>
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Project Description</label>
                  <textarea
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                    placeholder="Describe your project requirements..."
                  ></textarea>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6 bg-gray-50">
          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
            >
              Close
            </button>
            <button
              onClick={() => onContact(vendor)}
              className="flex items-center space-x-2 bg-primary text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              <MessageCircle size={16} />
              <span>Start Conversation</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDetailModal;