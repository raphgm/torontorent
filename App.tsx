import React, { useState } from 'react';
import { ViewState, UserRole } from './types';
import ConciergeChat from './components/ConciergeChat';
import LandlordDashboard from './components/LandlordDashboard';
import RenterDashboard from './components/RenterDashboard';
import { Layout, Building2, ChevronRight, CheckCircle2, Smartphone } from 'lucide-react';

const Navbar: React.FC<{ 
  currentView: ViewState; 
  setCurrentView: (view: ViewState) => void; 
}> = ({ currentView, setCurrentView }) => (
  <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <div 
        className="flex items-center gap-2 cursor-pointer" 
        onClick={() => setCurrentView(ViewState.HOME)}
      >
        <div className="bg-slate-900 text-white p-1.5 rounded-lg">
          <Building2 className="w-5 h-5" />
        </div>
        <span className="font-bold text-lg tracking-tight text-slate-900">Rental-AI</span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        <button 
          onClick={() => setCurrentView(ViewState.RENTER_DASHBOARD)}
          className={`text-sm font-medium transition-colors ${currentView === ViewState.RENTER_DASHBOARD ? 'text-emerald-600' : 'text-slate-600 hover:text-slate-900'}`}
        >
          For Renters
        </button>
        <button 
          onClick={() => setCurrentView(ViewState.LANDLORD_DASHBOARD)}
          className={`text-sm font-medium transition-colors ${currentView === ViewState.LANDLORD_DASHBOARD ? 'text-emerald-600' : 'text-slate-600 hover:text-slate-900'}`}
        >
          For Landlords
        </button>
      </div>

      <div className="flex items-center gap-4">
        <button className="hidden md:block text-slate-900 font-medium text-sm">Log in</button>
        <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
          Get Started
        </button>
      </div>
    </div>
  </nav>
);

const Hero: React.FC<{ onGetStarted: () => void }> = ({ onGetStarted }) => (
  <div className="relative overflow-hidden bg-white pt-16 pb-32">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="lg:grid lg:grid-cols-12 lg:gap-8">
        <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
          <div className="inline-flex items-center rounded-full bg-slate-50 border border-slate-100 px-3 py-1 text-sm font-semibold text-emerald-600 mb-6">
            <span className="mr-2 h-2 w-2 rounded-full bg-emerald-500"></span>
            Live in Toronto
          </div>
          <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
            <span className="block xl:inline">Stop Scrolling.</span>{' '}
            <span className="block text-emerald-600 xl:inline">Start Renting.</span>
          </h1>
          <p className="mt-3 text-base text-slate-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
            Your AI Rental Concierge vets listings, schedules tours, and negotiates for you. Landlords get 95% qualified leads automatically.
          </p>
          <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0 flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onGetStarted}
              className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-slate-900 hover:bg-slate-800 md:py-4 md:text-lg md:px-10 transition-all"
            >
              Launch Demo
              <ChevronRight className="ml-2 w-5 h-5" />
            </button>
            <button className="flex items-center justify-center px-8 py-3 border border-slate-200 text-base font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 md:py-4 md:text-lg md:px-10 transition-all">
              <Smartphone className="mr-2 w-5 h-5 text-slate-400" />
              Download App
            </button>
          </div>
        </div>
        <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
          <div className="relative mx-auto w-full rounded-2xl shadow-xl lg:max-w-md overflow-hidden bg-slate-900 aspect-[9/16] lg:aspect-[4/3] ring-1 ring-slate-900/10">
            {/* Abstract UI representation */}
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 to-slate-800 flex flex-col justify-center items-center p-8 text-center">
               <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-6">
                  <Layout className="w-8 h-8 text-emerald-400" />
               </div>
               <h3 className="text-white text-xl font-bold mb-2">RentMatch AI</h3>
               <p className="text-slate-400 mb-8">Analyzing 1,400+ Toronto listings...</p>
               
               <div className="w-full bg-slate-800/50 rounded-xl p-4 mb-3 flex items-center gap-3 border border-slate-700/50">
                  <div className="h-10 w-10 bg-slate-700 rounded-lg"></div>
                  <div className="flex-1 h-2 bg-slate-700 rounded"></div>
               </div>
               <div className="w-full bg-slate-800/50 rounded-xl p-4 flex items-center gap-3 border border-slate-700/50">
                  <div className="h-10 w-10 bg-slate-700 rounded-lg"></div>
                  <div className="flex-1 h-2 bg-slate-700 rounded w-2/3"></div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Features: React.FC = () => (
  <div className="bg-slate-50 py-24 border-y border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-base text-emerald-600 font-semibold tracking-wide uppercase">Technology Stack</h2>
        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Built for Speed & Intelligence
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
            <CheckCircle2 className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">AI Vetting Engine</h3>
          <p className="text-slate-500">
            Powered by Python (TensorFlow) to analyze applicant data instantly, reducing risk and saving landlords 40+ hours per unit.
          </p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-6">
            <Layout className="w-6 h-6 text-emerald-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Real-Time Sync</h3>
          <p className="text-slate-500">
            Built on Node.js & WebSockets. Listings, bids, and messages update instantly across all devices without page reloads.
          </p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
            <Smartphone className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-3">Mobile First</h3>
          <p className="text-slate-500">
            React Native architecture ensures a smooth, native experience on iOS and Android with integrated AR viewing capabilities.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HOME);

  const renderContent = () => {
    switch (currentView) {
      case ViewState.RENTER_DASHBOARD:
        return <RenterDashboard />;
      case ViewState.LANDLORD_DASHBOARD:
        return <LandlordDashboard />;
      case ViewState.HOME:
      default:
        return (
          <>
            <Hero onGetStarted={() => setCurrentView(ViewState.RENTER_DASHBOARD)} />
            <Features />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      
      <main>
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-slate-400" />
            <span className="font-semibold text-slate-400">Rental-AI</span>
          </div>
          <p className="text-slate-400 text-sm">© 2024 Rental-AI Concierge. Toronto, ON.</p>
        </div>
      </footer>

      {/* Floating Chat Widget */}
      <ConciergeChat />
    </div>
  );
}