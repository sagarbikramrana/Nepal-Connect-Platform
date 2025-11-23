import { Event, Community, Business } from './types';

// High quality Nepal images from Unsplash
export const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2070&auto=format&fit=crop", // Swayambhunath / Mountains
  "https://images.unsplash.com/photo-1582650625119-3a31f8fa2699?q=80&w=2070&auto=format&fit=crop", // Himalayas
];

export const FEATURED_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Grand Dashain Festival Meetup',
    date: 'Oct 12, 2024 • 10:00 AM',
    location: 'Tundikhel, Kathmandu',
    image: 'https://images.unsplash.com/photo-1613203498327-0205273b4236?q=80&w=800&auto=format&fit=crop', // Festival crowd/color
    category: 'Festival',
    attendees: 1240
  },
  {
    id: '2',
    title: 'AI in Nepal: Future Tech Summit',
    date: 'Nov 05, 2024 • 09:00 AM',
    location: 'Hotel Yak & Yeti, Kathmandu',
    image: 'https://images.unsplash.com/photo-1551818255-e6e10975bc17?q=80&w=800&auto=format&fit=crop', // Tech conf
    category: 'Technology',
    attendees: 450
  },
  {
    id: '3',
    title: 'Pokhara Lakeside Music Fest',
    date: 'Dec 24, 2024 • 06:00 PM',
    location: 'Lakeside, Pokhara',
    image: 'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=800&auto=format&fit=crop', // Concert/Crowd
    category: 'Music',
    attendees: 3200
  },
  {
    id: '4',
    title: 'Everest Base Camp Trek Briefing',
    date: 'Sep 15, 2024 • 04:00 PM',
    location: 'Thamel, Kathmandu',
    image: 'https://images.unsplash.com/photo-1533130061792-649d45e41234?q=80&w=800&auto=format&fit=crop', // Trekking gear/mountains
    category: 'Adventure',
    attendees: 120
  }
];

export const POPULAR_COMMUNITIES: Community[] = [
  {
    id: '1',
    name: 'Kathmandu Hikers Group',
    description: 'Weekly hiking adventures around the Kathmandu valley Shivapuri and Chandragiri hills.',
    members: 5600,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop', // Hiking
    isPrivate: false
  },
  {
    id: '2',
    name: 'Nepali Students Abroad',
    description: 'Support network for students studying in US, UK, Australia and Canada.',
    members: 12500,
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop', // Students
    isPrivate: true
  },
  {
    id: '3',
    name: 'Entrepreneurs of Nepal',
    description: 'Connecting innovators, startup founders, and investors in Thamel and Jhamsikhel.',
    members: 3200,
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800&auto=format&fit=crop', // Meeting
    isPrivate: false
  }
];

export const FEATURED_BUSINESSES: Business[] = [
  {
    id: '1',
    name: 'Himalayan Java Coffee',
    category: 'Food & Beverage',
    rating: 4.8,
    location: 'Thamel, Kathmandu',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop' // Coffee
  },
  {
    id: '2',
    name: 'Sherpa Adventure Gear',
    category: 'Retail & Outdoor',
    rating: 4.9,
    location: 'Lazimpat, Kathmandu',
    image: 'https://images.unsplash.com/photo-1624555130581-1d9cca783bc0?q=80&w=800&auto=format&fit=crop' // Outdoor shop/clothes
  },
  {
    id: '3',
    name: 'Krishnarpan Restaurant',
    category: 'Authentic Cuisine',
    rating: 4.7,
    location: 'Dwarikas Hotel',
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop' // Restaurant/Dining
  }
];
