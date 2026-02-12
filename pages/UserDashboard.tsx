
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Package, 
  PlusCircle, 
  Search, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Download, 
  ChevronRight, 
  FileText,
  Smartphone,
  Calendar,
  Layers,
  LayoutDashboard
} from 'lucide-react';
import { useAuth } from '../App';
import { Order, OrderStatus } from '../types';

const UserDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      const allOrders: Order[] = JSON.parse(localStorage.getItem('vthori_orders') || '[]');
      const userOrders = allOrders.filter(o => o.userId === user.id);
      setOrders(userOrders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
    }
    setLoading(false);
  }, [user]);

  const getStatusStyle = (status: OrderStatus) => {
    switch(status) {
      case OrderStatus.COMPLETED: return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case OrderStatus.CORRECTION_REQUIRED: return 'bg-amber-50 text-amber-700 border-amber-100 animate-pulse';
      case OrderStatus.PROCESSING: return 'bg-blue-50 text-blue-700 border-blue-100';
      case OrderStatus.REJECTED: return 'bg-red-50 text-red-700 border-red-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Hi, {user?.name}!</h1>
          <p className="text-slate-500 font-medium">Manage your active service applications.</p>
        </div>
        <Link to="/" className="bg-orange-600 text-white px-8 py-4 rounded-[1.5rem] font-black flex items-center gap-2 hover:bg-orange-700 transition-all shadow-xl shadow-orange-100">
          <PlusCircle size={20} /> Apply for New Service
        </Link>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="flex justify-between items-center mb-4">
             <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center"><Layers size={20}/></div>
             <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Total Services</span>
          </div>
          <p className="text-4xl font-black text-slate-900">{orders.length}</p>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm border-l-4 border-l-blue-500">
          <div className="flex justify-between items-center mb-4">
             <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center"><Clock size={20}/></div>
             <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Active Processing</span>
          </div>
          <p className="text-4xl font-black text-slate-900">{orders.filter(o => o.status !== OrderStatus.COMPLETED && o.status !== OrderStatus.REJECTED).length}</p>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm border-l-4 border-l-emerald-500">
          <div className="flex justify-between items-center mb-4">
             <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center"><CheckCircle2 size={20}/></div>
             <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Completed</span>
          </div>
          <p className="text-4xl font-black text-slate-900">{orders.filter(o => o.status === OrderStatus.COMPLETED).length}</p>
        </div>
      </div>

      {/* Applications List */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-slate-50">
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">Recent Applications</h2>
        </div>
        
        <div className="divide-y divide-slate-50">
          {orders.length > 0 ? orders.map(order => (
            <div key={order.id} className="p-8 hover:bg-slate-50/50 transition-colors flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex items-center gap-6">
                <div className={`w-16 h-16 rounded-[1.5rem] border-2 flex items-center justify-center ${getStatusStyle(order.status)}`}>
                  {order.status === OrderStatus.COMPLETED ? <CheckCircle2 size={24}/> : <Clock size={24}/>}
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{order.id}</span>
                    <span className="text-[10px] text-orange-600 font-black uppercase tracking-widest">{order.serviceName}</span>
                  </div>
                  <h3 className="text-xl font-black text-slate-800 tracking-tight">{order.serviceName}</h3>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1 text-[10px] font-black text-slate-400 uppercase">
                      <Calendar size={12}/> {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-black text-slate-400 uppercase">
                      <Smartphone size={12}/> {order.mobile}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
                <div className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border w-full sm:w-auto text-center ${getStatusStyle(order.status)}`}>
                  {order.status}
                </div>
                {order.status === OrderStatus.CORRECTION_REQUIRED ? (
                  <Link to="/track" className="bg-amber-500 text-white px-6 py-2.5 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-amber-600 transition-all shadow-lg shadow-amber-100">
                    Fix Now
                  </Link>
                ) : (
                  <button className="p-3 bg-slate-50 text-slate-400 rounded-xl hover:text-orange-600 hover:bg-orange-50 transition-all border border-slate-100">
                    <Download size={18} />
                  </button>
                )}
                <button 
                  onClick={() => navigate(`/track`)} // Simplification: route to track for detailed view
                  className="p-3 bg-slate-900 text-white rounded-xl hover:bg-black transition-all shadow-lg"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          )) : (
            <div className="p-32 text-center">
              <div className="inline-block p-10 bg-slate-50 rounded-full mb-6">
                <Package size={64} className="text-slate-200" />
              </div>
              <p className="text-xl font-black text-slate-500">No applications found.</p>
              <p className="text-slate-400 font-medium">Ready to start? Select a service from the marketplace.</p>
              <Link to="/" className="inline-block mt-8 text-orange-600 font-black uppercase tracking-widest text-xs border-b-2 border-orange-600 pb-1">Browse Services</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
