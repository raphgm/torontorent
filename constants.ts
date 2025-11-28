import { Listing } from "./types";

export const MOCK_LISTINGS: Listing[] = [
  {
    id: '1',
    title: 'Modern Loft in Liberty Village',
    price: 2850,
    location: 'Liberty Village, Toronto',
    matchScore: 98,
    competitionLevel: 'High',
    image: 'https://picsum.photos/800/600?random=1',
    tags: ['Pet Friendly', 'In-unit Laundry', 'Gym']
  },
  {
    id: '2',
    title: 'Sun-filled Condo near UofT',
    price: 3200,
    location: 'The Annex, Toronto',
    matchScore: 92,
    competitionLevel: 'Very High',
    image: 'https://picsum.photos/800/600?random=2',
    tags: ['Concierge', 'Rooftop', 'Subway Access']
  },
  {
    id: '3',
    title: 'Quiet Studio in High Park',
    price: 2100,
    location: 'High Park North, Toronto',
    matchScore: 85,
    competitionLevel: 'Medium',
    image: 'https://picsum.photos/800/600?random=3',
    tags: ['Park View', 'Renovated', 'Quiet']
  }
];

export const SYSTEM_INSTRUCTION = `You are the Rental-AI Concierge for Toronto. 
Your goal is to assist renters in finding their perfect home and landlords in finding qualified tenants.
You are knowledgeable about Toronto neighborhoods (Liberty Village, The Annex, King West, etc.), rental pricing trends, and the rental application process.
Keep responses concise, professional, and helpful. 
If asked about specific listings, generic advice is okay, but emphasize the "Match Score" technology.`;
