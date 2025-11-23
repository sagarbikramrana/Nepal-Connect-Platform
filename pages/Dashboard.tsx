import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Calendar, Settings, Bell, MapPin } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user, profile } = useAuth();
  const displayName = profile?.full_name || user?.user_metadata?.full_name || 'Community Member';

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header Banner */}
      <div className="bg-nepal-primary h-48 relative">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-10">
        <div className="flex flex-col md:flex-row items-end gap-6 mb-8">
          <div className="bg-white p-1 rounded-full shadow-xl">
             <div className="w-32 h-32 rounded-full bg-gray-200 overflow-hidden border-4 border-white">
                {profile?.avatar_url || user?.user_metadata?.avatar_url ? (
                   <img src={profile?.avatar_url || user?.user_metadata?.avatar_url} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                   <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                     <User className="w-16 h-16" />
                   </div>
                )}
             </div>
          </div>
          <div className="mb-4 text-center md:text-left">
             <h1 className="text-3xl font-bold text-gray-900">{displayName}</h1>
             <p className="text-gray-500 flex items-center justify-center md:justify-start gap-2">
               <MapPin className="w-4 h-4" /> Kathmandu, Nepal
             </p>
          </div>
          <div className="flex-grow"></div>
          <button className="mb-4 bg-nepal-secondary text-white px-6 py-2 rounded-full shadow hover:bg-orange-600 transition-colors">
             Edit Profile
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stats Column */}
          <div className="space-y-6">
             <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4">Community Stats</h3>
                <div className="space-y-4">
                   <div className="flex justify-between items-center pb-3 border-b border-gray-50">
                      <span className="text-gray-600">Events Attended</span>
                      <span className="font-bold text-nepal-primary">12</span>
                   </div>
                   <div className="flex justify-between items-center pb-3 border-b border-gray-50">
                      <span className="text-gray-600">Communities Joined</span>
                      <span className="font-bold text-nepal-primary">5</span>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-gray-600">Reviews Posted</span>
                      <span className="font-bold text-nepal-primary">3</span>
                   </div>
                </div>
             </div>
             
             <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                   <Bell className="w-5 h-5 text-nepal-secondary" /> Notifications
                </h3>
                <div className="space-y-4">
                   <div className="text-sm bg-blue-50 p-3 rounded-lg text-blue-800">
                      <strong>Dashain Meetup</strong> is starting tomorrow at 10 AM.
                   </div>
                   <div className="text-sm bg-gray-50 p-3 rounded-lg text-gray-600">
                      Welcome to Nepal Connect! complete your profile.
                   </div>
                </div>
             </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
             <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                   <h2 className="text-xl font-bold text-gray-900">Upcoming Events</h2>
                   <button className="text-nepal-primary text-sm font-semibold">View All</button>
                </div>
                <div className="p-6 text-center text-gray-500 py-12">
                   <Calendar className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                   <p>You haven't registered for any upcoming events.</p>
                   <button className="mt-4 text-nepal-primary border border-nepal-primary px-4 py-2 rounded-lg hover:bg-nepal-primary hover:text-white transition-colors">
                      Browse Events
                   </button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;