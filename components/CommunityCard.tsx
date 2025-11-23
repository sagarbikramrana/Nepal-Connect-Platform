import React from 'react';
import { Users, Lock } from 'lucide-react';
import { Community } from '../types';

interface CommunityCardProps {
  community: Community;
}

const CommunityCard: React.FC<CommunityCardProps> = ({ community }) => {
  return (
    <div className="flex items-start p-4 bg-white rounded-xl border border-gray-100 hover:border-nepal-primary/30 hover:shadow-md transition-all duration-300 cursor-pointer group">
      <div className="relative flex-shrink-0">
        <img 
          src={community.image} 
          alt={community.name}
          onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=200&auto=format&fit=crop" }} 
          className="w-16 h-16 rounded-xl object-cover border-2 border-white shadow-sm group-hover:scale-105 transition-transform"
        />
        {community.isPrivate && (
          <div className="absolute -bottom-1 -right-1 bg-gray-100 rounded-full p-1 border border-white">
            <Lock className="w-3 h-3 text-gray-500" />
          </div>
        )}
      </div>
      
      <div className="ml-4 flex-1 min-w-0">
        <div className="flex justify-between items-start">
          <h4 className="text-base font-bold text-gray-900 truncate pr-4 group-hover:text-nepal-primary transition-colors">{community.name}</h4>
          <button className="text-xs font-semibold text-nepal-primary bg-nepal-primary/5 px-3 py-1 rounded-full hover:bg-nepal-primary hover:text-white transition-colors">
            Join
          </button>
        </div>
        <p className="mt-1 text-sm text-gray-500 line-clamp-2 leading-relaxed">
          {community.description}
        </p>
        <div className="mt-2 flex items-center text-xs text-gray-400 font-medium">
          <Users className="w-3 h-3 mr-1" />
          {community.members.toLocaleString()} Members
        </div>
      </div>
    </div>
  );
};

export default CommunityCard;