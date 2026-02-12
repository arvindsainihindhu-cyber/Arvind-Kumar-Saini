
import React, { useState } from 'react';
import { Search, Package, Clock, CheckCircle, XCircle, ChevronRight, Smartphone, AlertTriangle, Upload, FileText } from 'lucide-react';
import { Order, OrderStatus } from '../types';

const OrderTracking: React.FC = () => {
  const [mobile, setMobile] = useState('');
  const [results, setResults] = useState<Order[] | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const allOrders: Order[] = JSON.parse(localStorage.getItem('vthori_orders') || '[]');
    const found = allOrders.filter(o => o.mobile === mobile);
    setResults(found);
    setHasSearched(true);
  };

  const handleReupload = (orderId: string, fieldName: string) => {
    // In production, this would trigger an actual API call
    setIsUpdating(true);
    setTimeout(() => {
      const allOrders: Order[] = JSON.parse(localStorage.getItem('vthori_orders') || '[]');
      const updated = allOrders.map(o => {
        if (o.id === orderId) {
          return { ...o, status: OrderStatus.SUBMITTED, correctionNotes: '' }; // Reset to submitted
        }
        return o;
      });
      localStorage.setItem('vthori_orders', JSON.stringify(updated));
      setIsUpdating(false);
      handleSearch(); // Refresh
      alert('Document re-uploaded successfully! Admin notified.');
    }, 1500);
  };

  const getStatusIcon = (status: OrderStatus) => {
    switch(status) {
      case OrderStatus.COMPLETED: return <CheckCircle className="text-emerald-500" />;
      case OrderStatus.REJECTED: return <XCircle className="text-red-500" />;
      case OrderStatus.CORRECTION_REQUIRED: return <AlertTriangle className="text-amber-500" />;
      case OrderStatus.PROCESSING: return <Clock className="text-blue-500" />;
      default: return <Clock className="text-slate-400" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Application Tracking</h1>
        <p className="text-slate-500 font-medium">Verify your registration status using your WhatsApp number.</p>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-2xl border-2 border-slate-50 p-10 mb-12">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Smartphone className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={24} />
            <input 
              required
              type="tel" 
              maxLength={10}
              placeholder="Enter Mobile Number (10 digits)" 
              className="w-full pl-14 pr-6 py-5 rounded-3xl border-2 border-slate-100 focus:ring-4 focus:ring-orange-50 focus:border-orange-500 outline-none transition-all font-black text-lg text-slate-800"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>
          <button type="submit" className="bg-orange-600 text-white px-10 py-5 rounded-3xl font-black text-lg shadow-xl shadow-orange-100 hover:bg-orange-700 transition-all flex items-center justify-center gap-3">
            <Search size={24} strokeWidth={3} /> Search
          </button>
        </form>
      </div>

      {hasSearched && (
        <div className="space-y-8">
          {results && results.length > 0 ? (
            results.map((order) => (
              <div key={order.id} className="bg-white rounded-[2.5rem] p-8 border-2 border-slate-50 shadow-sm overflow-hidden">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 pb-8 border-b border-slate-50">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center">{getStatusIcon(order.status)}</div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{order.id}</span>
                        <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest border ${
                          order.status === OrderStatus.COMPLETED ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                          order.status === OrderStatus.CORRECTION_REQUIRED ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-slate-50 text-slate-600 border-slate-200'
                        }`}>{order.status}</span>
                      </div>
                      <h3 className="text-xl font-black text-slate-800 tracking-tight">{order.serviceName}</h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Expected By</p>
                    <p className="text-lg font-black text-slate-900">{new Date(new Date(order.createdAt).getTime() + (order.slaDays * 86400000)).toLocaleDateString('en-IN')}</p>
                  </div>
                </div>

                {/* Correction Required Alert Section */}
                {order.status === OrderStatus.CORRECTION_REQUIRED && (
                  <div className="bg-amber-50 rounded-3xl p-8 border border-amber-100 mb-6">
                    <div className="flex items-center gap-3 mb-4 text-amber-700">
                      <AlertTriangle size={24} strokeWidth={3} />
                      <h4 className="text-lg font-black uppercase tracking-tight">Document Action Required</h4>
                    </div>
                    <div className="bg-white p-6 rounded-2xl border border-amber-200 mb-8">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Admin Remarks</p>
                      <p className="text-sm font-bold text-slate-800 leading-relaxed italic">"{order.correctionNotes || 'Please check your submitted documents for errors.'}"</p>
                    </div>

                    <div className="space-y-4">
                      <p className="text-xs font-black text-amber-600 uppercase tracking-widest mb-4">Upload Revised Document</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {order.documents.map((doc, idx) => (
                           <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between group hover:border-orange-500 transition-all">
                              <div className="flex items-center gap-3">
                                 <FileText size={18} className="text-slate-300" />
                                 <span className="text-xs font-black text-slate-700 uppercase">{doc.fieldName}</span>
                              </div>
                              <label className="cursor-pointer bg-slate-100 text-slate-600 p-2 rounded-xl hover:bg-orange-600 hover:text-white transition-all">
                                 <Upload size={16} />
                                 <input type="file" className="hidden" onChange={() => handleReupload(order.id, doc.fieldName)} />
                              </label>
                           </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex justify-between items-center text-slate-400 text-xs font-bold px-4">
                   <span>Applied on {new Date(order.createdAt).toLocaleDateString()}</span>
                   <button className="flex items-center gap-1 hover:text-orange-600 transition-colors uppercase tracking-widest text-[10px] font-black">View Digital Receipt <ChevronRight size={14}/></button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-24 bg-white rounded-[3rem] border-4 border-dashed border-slate-100">
              <Package className="mx-auto text-slate-200 mb-6" size={80} strokeWidth={1} />
              <p className="text-slate-500 font-black text-xl mb-1">No applications found</p>
              <p className="text-slate-400 font-bold text-sm">Verify the mobile number or register a new service.</p>
            </div>
          )}
        </div>
      )}

      {isUpdating && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center">
           <div className="bg-white p-10 rounded-3xl shadow-2xl flex flex-col items-center">
              <Clock className="animate-spin text-orange-600 mb-4" size={40} />
              <p className="font-black text-slate-800 uppercase tracking-widest">Processing Re-Upload...</p>
           </div>
        </div>
      )}
    </div>
  );
};

export default OrderTracking;
