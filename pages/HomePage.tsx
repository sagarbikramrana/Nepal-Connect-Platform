import React from 'react';
import Hero from '../components/Hero';
import EventCard from '../components/EventCard';
import CommunityCard from '../components/CommunityCard';
import BusinessCard from '../components/BusinessCard';
import { FEATURED_EVENTS, POPULAR_COMMUNITIES, FEATURED_BUSINESSES } from '../constants';
import { ArrowRight, Sparkles, Building2, Users } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      
      {/* Categories Grid - Floating overlap */}
      <section className="relative z-20 -mt-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-xl border-b-4 border-nepal-secondary hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4 text-nepal-secondary">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Join Communities</h3>
            <p className="text-gray-500 mb-4">Connect with like-minded Nepalis in tech, hiking, food, and more.</p>
            <a href="#communities" className="text-nepal-secondary font-semibold text-sm hover:underline">Explore Groups &rarr;</a>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-xl border-b-4 border-nepal-primary hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4 text-nepal-primary">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Attend Events</h3>
            <p className="text-gray-500 mb-4">Discover festivals like Dashain, tech meetups, and local concerts.</p>
            <a href="#events" className="text-nepal-primary font-semibold text-sm hover:underline">Find Events &rarr;</a>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-xl border-b-4 border-nepal-accent hover:-translate-y-1 transition-transform duration-300">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 text-nepal-accent">
              <Building2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Support Local</h3>
            <p className="text-gray-500 mb-4">Find and review Nepali businesses, restaurants, and startups.</p>
            <a href="#business" className="text-nepal-accent font-semibold text-sm hover:underline">View Directory &rarr;</a>
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="py-20 px-4 mountain-pattern">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-nepal-secondary font-bold uppercase tracking-wider text-sm">Don't Miss Out</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2">Upcoming Events in Nepal</h2>
            </div>
            <button className="hidden md:flex items-center text-gray-600 hover:text-nepal-primary font-medium transition-colors">
              View All Events <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_EVENTS.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <button className="btn-secondary w-full justify-center">View All Events</button>
          </div>
        </div>
      </section>

      {/* Two Column Section: Communities & Businesses */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                
                {/* Popular Communities */}
                <div>
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-2xl font-bold text-gray-900">Trending Communities</h2>
                        <a href="#" className="text-nepal-primary text-sm font-semibold hover:underline">View All</a>
                    </div>
                    <div className="space-y-4">
                        {POPULAR_COMMUNITIES.map(community => (
                            <CommunityCard key={community.id} community={community} />
                        ))}
                    </div>
                    
                    <div className="mt-6 p-6 bg-gradient-to-r from-nepal-primary to-green-800 rounded-2xl text-white flex justify-between items-center">
                        <div>
                            <h4 className="font-bold text-lg mb-1">Create your own group</h4>
                            <p className="text-green-100 text-sm">Gather people who share your interests.</p>
                        </div>
                        <button className="bg-white text-nepal-primary px-4 py-2 rounded-lg text-sm font-bold shadow hover:bg-gray-50 transition-colors">
                            Get Started
                        </button>
                    </div>
                </div>

                {/* Featured Businesses Grid */}
                <div>
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-2xl font-bold text-gray-900">Featured Businesses</h2>
                        <a href="#" className="text-nepal-primary text-sm font-semibold hover:underline">Directory</a>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {FEATURED_BUSINESSES.map(biz => (
                            <BusinessCard key={biz.id} business={biz} />
                        ))}
                        {/* CTA Card for Business */}
                        <div className="bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center p-6 text-center hover:border-nepal-secondary hover:bg-orange-50 transition-colors cursor-pointer group">
                             <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-3 group-hover:bg-white text-gray-400 group-hover:text-nepal-secondary transition-colors">
                                <Building2 className="w-6 h-6" />
                             </div>
                             <h4 className="font-bold text-gray-800 mb-1">List your Business</h4>
                             <p className="text-xs text-gray-500 mb-3">Reach thousands of Nepali customers.</p>
                             <span className="text-xs font-bold text-nepal-secondary uppercase tracking-wide">Add Listing +</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
      </section>

      {/* Stats/Trust Section */}
      <section className="py-20 bg-nepal-primary text-white text-center">
        <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12">Trusted by the Community</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="p-4">
                    <div className="text-4xl font-bold text-nepal-secondary mb-2">50k+</div>
                    <div className="text-green-100">Active Users</div>
                </div>
                <div className="p-4">
                    <div className="text-4xl font-bold text-nepal-secondary mb-2">1,200+</div>
                    <div className="text-green-100">Local Events</div>
                </div>
                <div className="p-4">
                    <div className="text-4xl font-bold text-nepal-secondary mb-2">500+</div>
                    <div className="text-green-100">Communities</div>
                </div>
                <div className="p-4">
                    <div className="text-4xl font-bold text-nepal-secondary mb-2">3,000+</div>
                    <div className="text-green-100">Businesses</div>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
