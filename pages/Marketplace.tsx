
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronRight, Star, Grid, PlusCircle, Printer, FileText, LayoutGrid, Info, LifeBuoy, ArrowRight } from 'lucide-react';
import { SERVICE_ICONS } from '../constants';
import { EMitraService } from '../types';
import { API } from '../App';

const Marketplace: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [services, setServices] = useState<EMitraService[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Standardize to use unified API method
    setServices(API.getServices().filter(s => s.is_active));
  }, []);

  const categories = ['All', 'Certificate', 'Jan Aadhaar', 'Identity Services', 'Bill Payments', 'Education Services', 'Agriculture Services', 'Social Welfare', 'Utility & Printing Services'];

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          service.department.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-orange-600 via-orange-600 to-red-700 rounded-[3rem] p-12 mb-12 text-white relative overflow-hidden shadow-2xl">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-6 backdrop-blur-md border border-white/10">
            <Star size={14} className="fill-current" /> Rajasthan Kiosk v5.2
          </div>
          <h1 className="text-5xl md:text-6xl font-black mb-6 leading-none tracking-tighter">Everything Online.</h1>
          <p className="text-orange-50 text-xl mb-10 leading-relaxed font-medium opacity-90">Official Rajasthan eMitra gateway. Access {services.length}+ pre-loaded government schemes and digital utility services.</p>
          <div className="relative group max-w-xl">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
            <input type="text" placeholder="Search services (e.g. Birth, PAN, Bill...)" className="w-full pl-16 pr-8 py-6 rounded-[2rem] text-slate-800 focus:outline-none shadow-2xl text-lg font-bold" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}/>
          </div>
        </div>
      </div>

      {/* Quick Access Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        <div onClick={() => navigate('/help-desk')} className="bg-blue-600 rounded-[2.5rem] p-10 text-white cursor-pointer hover:scale-[1.02] transition-all shadow-xl shadow-blue-100 flex items-center justify-between">
          <div className="max-w-xs"><h3 className="text-2xl font-black mb-2">Digital Help Desk</h3><p className="text-blue-100 font-medium text-sm">Need help writing a formal letter or resume? Our experts assist you manually.</p></div>
          <LifeBuoy size={60} strokeWidth={1.5} className="opacity-50" />
        </div>
        <div onClick={() => navigate('/custom-service')} className="bg-slate-900 rounded-[2.5rem] p-10 text-white cursor-pointer hover:scale-[1.02] transition-all shadow-xl flex items-center justify-between">
          <div className="max-w-xs"><h3 className="text-2xl font-black mb-2">Unlisted Service?</h3><p className="text-slate-400 font-medium text-sm">If you can't find a scheme, apply here manually and we'll process it for you.</p></div>
          <PlusCircle size={60} strokeWidth={1.5} className="opacity-50 text-orange-600" />
        </div>
        <div onClick={() => navigate('/printing')} className="bg-emerald-600 rounded-[2.5rem] p-10 text-white cursor-pointer hover:scale-[1.02] transition-all shadow-xl shadow-emerald-100 flex items-center justify-between">
          <div className="max-w-xs"><h3 className="text-2xl font-black mb-2">Printing Center</h3><p className="text-emerald-100 font-medium text-sm">Upload PDFs/Images and collect professional prints at the kiosk station.</p></div>
          <Printer size={60} strokeWidth={1.5} className="opacity-50" />
        </div>
      </div>

      <div className="flex space-x-3 mb-12 overflow-x-auto pb-6 no-scrollbar">
        {categories.map(cat => (
          <button key={cat} onClick={() => setSelectedCategory(cat)} className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border-2 ${selectedCategory === cat ? 'bg-orange-600 border-orange-600 text-white shadow-xl shadow-orange-100' : 'bg-white border-slate-100 text-slate-500 hover:border-orange-200'}`}>{cat}</button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredServices.map(service => (
          <div key={service.id} className="group bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm hover:shadow-2xl hover:border-orange-100 hover:-translate-y-2 transition-all cursor-pointer flex flex-col justify-between" onClick={() => navigate(`/order/${service.slug}`)}>
            <div>
              <div className="w-16 h-16 rounded-3xl bg-slate-50 text-slate-400 flex items-center justify-center mb-8 group-hover:bg-orange-600 group-hover:text-white transition-all duration-300">{SERVICE_ICONS[service.icon] || <FileText />}</div>
              <div className="flex items-center gap-2 mb-2"><p className="text-[10px] font-black text-orange-600 uppercase tracking-widest">{service.category}</p><span className="w-1 h-1 bg-slate-200 rounded-full"></span><p className="text-[10px] font-black text-slate-300 uppercase tracking-widest truncate">{service.department}</p></div>
              <h3 className="text-xl font-black text-slate-800 mb-4 tracking-tight leading-tight group-hover:text-orange-600 transition-colors">{service.name}</h3>
              <p className="text-slate-400 text-xs mb-8 leading-relaxed font-medium line-clamp-2">{service.description}</p>
            </div>
            <div className="pt-8 border-t border-slate-50 flex items-center justify-between">
              <div><span className="text-[10px] text-slate-300 font-black uppercase tracking-widest block">Kiosk Fee</span><span className="text-2xl font-black text-slate-900 tracking-tighter group-hover:text-orange-600 transition-colors">₹{service.price}</span></div>
              <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-orange-600 group-hover:text-white transition-all"><ChevronRight size={20} strokeWidth={3} /></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;
