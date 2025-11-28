import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Users, TrendingUp, ShieldCheck, Clock } from 'lucide-react';
import { StatCardProps } from '../types';

const data = [
  { name: 'Jan', applicants: 12, quality: 65 },
  { name: 'Feb', applicants: 19, quality: 70 },
  { name: 'Mar', applicants: 15, quality: 72 },
  { name: 'Apr', applicants: 25, quality: 85 },
  { name: 'May', applicants: 32, quality: 92 },
  { name: 'Jun', applicants: 45, quality: 96 },
];

const matchData = [
  { name: 'Traditional', score: 65 },
  { name: 'AI Vetting', score: 95 },
];

const StatCard: React.FC<StatCardProps> = ({ label, value, trend, trendUp, icon }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-slate-50 rounded-lg text-slate-700">
        {icon}
      </div>
      <span className={`text-sm font-medium ${trendUp ? 'text-emerald-600' : 'text-rose-600'} bg-opacity-10 px-2 py-1 rounded-full`}>
        {trend}
      </span>
    </div>
    <h4 className="text-slate-500 text-sm font-medium mb-1">{label}</h4>
    <h2 className="text-3xl font-bold text-slate-900">{value}</h2>
  </div>
);

const LandlordDashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Landlord Overview</h1>
        <p className="text-slate-500 mt-2">AI-driven insights for your Toronto portfolio.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard 
          label="Qualified Leads" 
          value="142" 
          trend="+24%" 
          trendUp={true} 
          icon={<Users className="w-5 h-5" />} 
        />
        <StatCard 
          label="Tenant Quality Score" 
          value="96/100" 
          trend="+15pts" 
          trendUp={true} 
          icon={<ShieldCheck className="w-5 h-5" />} 
        />
        <StatCard 
          label="Time to Lease" 
          value="3 Days" 
          trend="-12 Days" 
          trendUp={true} 
          icon={<Clock className="w-5 h-5" />} 
        />
        <StatCard 
          label="Projected Revenue" 
          value="$42.5k" 
          trend="+8%" 
          trendUp={true} 
          icon={<TrendingUp className="w-5 h-5" />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Applicant Quality vs. Volume</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorQuality" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorApps" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0f172a" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0f172a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3"/>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="applicants" stroke="#0f172a" strokeWidth={2} fillOpacity={1} fill="url(#colorApps)" name="Applicants" />
                <Area type="monotone" dataKey="quality" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorQuality)" name="Quality Score" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Comparison Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Vetting Efficiency</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={matchData}>
                <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3"/>
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} hide />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="score" fill="#0f172a" radius={[4, 4, 0, 0]} barSize={60}>
                  {
                    matchData.map((entry, index) => (
                      <cell key={`cell-${index}`} fill={index === 1 ? '#10b981' : '#0f172a'} />
                    ))
                  }
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 text-center">
              <p className="text-sm text-slate-500">
                Our AI Vetting reduces bad placements by <span className="font-bold text-emerald-600">30%</span> compared to traditional checks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandlordDashboard;