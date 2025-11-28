import React from 'react';
import { MapPin, Star, Zap, Eye, ArrowRight } from 'lucide-react';
import { MOCK_LISTINGS } from '../constants';
import { Listing } from '../types';

const CompetitionBadge: React.FC<{ level: string }> = ({ level }) => {
  let colorClass = 'bg-blue-100 text-blue-700';
  if (level === 'High') colorClass = 'bg-orange-100 text-orange-700';
  if (level === 'Very High') colorClass = 'bg-rose-100 text-rose-700';

  return (
    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${colorClass} flex items-center gap-1`}>
      <Zap className="w-3 h-3" />
      Competition: {level}
    </span>
  );
};

const ListingCard: React.FC<{ listing: Listing }> = ({ listing }) => (
  <div className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
    <div className="relative h-64 overflow-hidden">
      <img 
        src={listing.image} 
        alt={listing.title} 
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-emerald-700 shadow-sm flex items-center gap-1">
        <Star className="w-3 h-3 fill-emerald-700" />
        {listing.matchScore}% Match
      </div>
      <div className="absolute bottom-4 right-4">
        <button className="bg-slate-900/90 text-white text-xs font-bold px-4 py-2 rounded-full backdrop-blur-md flex items-center gap-2 hover:bg-slate-900 transition-colors">
          <Eye className="w-3 h-3" />
          AR Tour
        </button>
      </div>
    </div>
    
    <div className="p-6">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-bold text-lg text-slate-900 line-clamp-1">{listing.title}</h3>
          <div className="flex items-center gap-1 text-slate-500 text-sm mt-1">
            <MapPin className="w-3 h-3" />
            {listing.location}
          </div>
        </div>
        <div className="text-right">
          <div className="font-bold text-lg text-slate-900">${listing.price.toLocaleString()}</div>
          <div className="text-xs text-slate-400">/month</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 my-4">
        {listing.tags.map(tag => (
          <span key={tag} className="text-xs bg-slate-50 text-slate-600 px-2 py-1 rounded border border-slate-100">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-slate-100">
        <CompetitionBadge level={listing.competitionLevel} />
        <button className="text-sm font-semibold text-emerald-600 flex items-center gap-1 hover:text-emerald-700">
          Apply Now <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
);

const RenterDashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
       <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Your Matches</h1>
          <p className="text-slate-500 mt-2">Curated by AI based on your lifestyle and budget.</p>
        </div>
        
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium">For You</button>
            <button className="px-4 py-2 bg-white text-slate-600 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">Saved</button>
            <button className="px-4 py-2 bg-white text-slate-600 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">Applications</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_LISTINGS.map(listing => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>

      <div className="mt-16 bg-slate-900 rounded-2xl p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Need a Competitive Edge?</h2>
          <p className="text-slate-300 mb-6">
            Upgrade to Premium to see real-time bid placements and get your application prioritized by the Landlord AI.
          </p>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
            Unlock Analytics
          </button>
        </div>
      </div>
    </div>
  );
};

export default RenterDashboard;