
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Settings, Edit, Save, Trash2, X, ShieldCheck, Tag, DollarSign, Package, LayoutGrid } from 'lucide-react';
import { EMitraService, QueueMode } from '../types';

const AdminServiceManager: React.FC = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState<EMitraService[]>([]);
  const [editingService, setEditingService] = useState<EMitraService | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('vthori_managed_services');
    if (saved) {
      setServices(JSON.parse(saved));
    } else {
      console.warn("Seeding required or directory empty.");
    }
  }, []);

  const saveToStorage = (updated: EMitraService[]) => {
    setServices(updated);
    localStorage.setItem('vthori_managed_services', JSON.stringify(updated));
  };

  const handleToggleActive = (id: string) => {
    const updated = services.map(s => s.id === id ? { ...s, is_active: !s.is_active } : s);
    saveToStorage(updated);
  };

  const handleUpdatePrice = (id: string, newPrice: number) => {
    const updated = services.map(s => s.id === id ? { ...s, price: newPrice } : s);
    saveToStorage(updated);
  };

  const handleAddNew = () => {
    const name = 'New eMitra Service';
    const newService: EMitraService = {
      id: `svc-${Date.now()}`,
      slug: name.toLowerCase().replace(/\s+/g, '-'),
      name: name,
      department: 'General Administration',
      category: 'General',
      description: 'Describe the new service here...',
      price: 100,
      icon: 'FileText',
      requiredDocs: ['Aadhaar Card'],
      formFields: [],
      slaDays: 7,
      is_active: true,
      // Fix: Added missing queue_mode
      queue_mode: QueueMode.TOKEN
    };
    saveToStorage([newService, ...services]);
    setEditingService(newService);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Service Management</h1>
          <p className="text-slate-500 font-medium">Configure active schemes, prices, and kiosk inventory.</p>
        </div>
        <button 
          onClick={handleAddNew}
          className="bg-orange-600 text-white px-8 py-4 rounded-2xl font-black text-sm flex items-center gap-3 hover:bg-orange-700 shadow-xl shadow-orange-100 transition-all"
        >
          <Plus size={20} /> Add New Service
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map(service => (
          <div key={service.id} className={`bg-white p-8 rounded-[2.5rem] border-2 transition-all ${service.is_active ? 'border-slate-50 hover:border-orange-100' : 'border-slate-100 grayscale opacity-60'}`}>
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400">
                <Package size={28} />
              </div>
              <button 
                onClick={() => handleToggleActive(service.id)}
                className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${service.is_active ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}
              >
                {service.is_active ? 'Active' : 'Disabled'}
              </button>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-black text-slate-900 mb-1">{service.name}</h3>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{service.category} | {service.department}</p>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-50">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Kiosk Price</span>
                <div className="flex items-center gap-2">
                  <span className="font-black text-slate-900 text-xl">₹</span>
                  <input 
                    type="number"
                    className="w-24 px-3 py-1 bg-slate-50 border-none rounded-lg font-black text-orange-600 text-center focus:ring-2 focus:ring-orange-100"
                    value={service.price}
                    onChange={(e) => handleUpdatePrice(service.id, parseInt(e.target.value))}
                  />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Required Docs</span>
                <span className="text-xs font-bold text-slate-800">{service.requiredDocs.length} Documents</span>
              </div>
            </div>

            <button 
              onClick={() => setEditingService(service)}
              className="w-full mt-8 py-4 bg-slate-50 text-slate-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
            >
              <Edit size={16} /> Edit Details
            </button>
          </div>
        ))}
      </div>

      {editingService && (
        <div className="fixed inset-0 z-[100] bg-slate-900/80 backdrop-blur-xl flex items-center justify-center p-8">
           <div className="bg-white w-full max-w-2xl rounded-[3rem] p-10 overflow-hidden">
              <div className="flex justify-between items-center mb-10 pb-6 border-b border-slate-50">
                 <h2 className="text-2xl font-black tracking-tight">Edit Service: {editingService.name}</h2>
                 <button onClick={() => setEditingService(null)} className="p-3 bg-slate-50 rounded-full"><X/></button>
              </div>
              
              <div className="space-y-8 overflow-y-auto max-h-[60vh] pr-4">
                 <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Full Service Name</label>
                    <input 
                      className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl font-bold"
                      value={editingService.name}
                      onChange={e => {
                        const val = e.target.value;
                        setEditingService({...editingService, name: val, slug: val.toLowerCase().replace(/\s+/g, '-')});
                      }}
                    />
                 </div>
                 <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Category</label>
                      <input className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl font-bold" value={editingService.category} onChange={e => setEditingService({...editingService, category: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest">SLA (Days)</label>
                      <input className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl font-bold" value={editingService.slaDays} onChange={e => setEditingService({...editingService, slaDays: parseInt(e.target.value) || 1})} />
                    </div>
                 </div>
              </div>

              <button 
                onClick={() => {
                  const updated = services.map(s => s.id === editingService.id ? editingService : s);
                  saveToStorage(updated);
                  setEditingService(null);
                }}
                className="w-full mt-12 bg-orange-600 text-white py-5 rounded-2xl font-black shadow-xl shadow-orange-100 flex items-center justify-center gap-3">
                 <Save size={20} /> Update Service Catalog
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminServiceManager;