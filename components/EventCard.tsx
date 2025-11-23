import React from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';
import { Event } from '../types';

interface EventCardProps {
  event: Event;
}

const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    // Fallback to a nice gradient pattern if image fails
    e.currentTarget.src = "https://images.unsplash.com/photo-1540747913346-19e32dc3e96e?q=80&w=800&auto=format&fit=crop";
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 group cursor-pointer h-full flex flex-col">
      <div className="relative h-48 overflow-hidden bg-gray-100">
        <img 
          src={event.image} 
          alt={event.title} 
          onError={handleImageError}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-nepal-primary uppercase tracking-wide border border-gray-100">
          {event.category}
        </div>
        <div className="absolute top-4 right-4 bg-nepal-secondary text-white p-2 rounded-lg shadow-lg text-center min-w-[50px]">
           <div className="text-xs font-medium uppercase opacity-90">{event.date.split(' ')[0]}</div>
           <div className="text-lg font-bold leading-none">{event.date.split(' ')[1].replace(',', '')}</div>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-nepal-primary transition-colors">
          {event.title}
        </h3>
        
        <div className="space-y-2 mb-4 flex-grow">
          <div className="flex items-center text-sm text-gray-500">
            <Calendar className="w-4 h-4 mr-2 text-nepal-secondary shrink-0" />
            <span className="truncate">{event.date}</span>
          </div>
          <div className="flex items-center text-sm text-gray-500">
            <MapPin className="w-4 h-4 mr-2 text-nepal-secondary shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="flex items-center text-xs text-gray-500 font-medium">
            <Users className="w-4 h-4 mr-1.5" />
            {event.attendees > 1000 ? `${(event.attendees/1000).toFixed(1)}k` : event.attendees} Going
          </div>
          <button className="text-nepal-primary font-semibold text-sm hover:text-nepal-secondary transition-colors flex items-center">
            View Details <span className="ml-1 transition-transform group-hover:translate-x-1">&rarr;</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;