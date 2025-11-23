import React from 'react';
import { Star, MapPin } from 'lucide-react';
import { Business } from '../types';

interface BusinessCardProps {
  business: Business;
}

const BusinessCard: React.FC<BusinessCardProps> = ({ business }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all group cursor-pointer">
      <div className="relative h-32 bg-gray-100">
        <img 
          src={business.image} 
          alt={business.name} 
          onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=800&auto=format&fit=crop" }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-2 left-3 text-white font-bold text-xs flex items-center">
            <MapPin className="w-3 h-3 mr-1" /> {business.location}
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
            <h4 className="font-bold text-gray-900 line-clamp-1 group-hover:text-nepal-primary transition-colors">{business.name}</h4>
            <div className="flex items-center bg-green-50 px-1.5 py-0.5 rounded text-xs font-bold text-green-700">
                {business.rating} <Star className="w-3 h-3 ml-0.5 fill-current" />
            </div>
        </div>
        <p className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-3">{business.category}</p>
        <button className="w-full py-1.5 text-sm font-medium text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100 hover:text-nepal-primary transition-colors">
            View Profile
        </button>
      </div>
    </div>
  )
}

export default BusinessCard;