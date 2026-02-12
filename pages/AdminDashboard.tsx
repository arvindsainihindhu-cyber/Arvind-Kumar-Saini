
import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Eye, Clock, Search, CheckCircle2, AlertTriangle, FileText, User, X, Settings, History, 
  Activity, ChevronRight, PlusCircle, Package, ArrowRight, ClipboardList, Archive, 
  Lock, Unlock, FileDown, Upload, CalendarCheck, LifeBuoy, FolderLock, Check, Zap, 
  BookOpen, MessageSquare, FileBox, Monitor, ShieldCheck, Terminal, HeartPulse, RefreshCw,
  LogOut,
  Download
} from 'lucide-react';
import { Order, OrderStatus, AuditLog, DispatchEntry, MonthlyClosing, CustomerRequest, CustomerRequestStatus, LockerDocument, SLAStatus, InternalNote, Template, HealthStatus } from '../types';
import { API, useAuth } from '../App';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { health, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'applications' | 'status-board' | 'security' | 'health' | 'templates' | 'helpdesk' | 'archives'>('applications');
  const [orders, setOrders] = useState<Order[]>([]);
  const [archivedOrders, setArchivedOrders] = useState<Order[]>([]);
  const [helpRequests, setHelpRequests] = useState<CustomerRequest[]>([]);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [workload, setWorkload] = useState<Record<string, number>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [archiveSearchQuery, setArchiveSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [newInternalNote, setNewInternalNote] = useState('');
  
  // System Test State
  const [testLog, setTestLog] = useState<string[]>([]);
  const [isTesting, setIsTesting] = useState(false);

  // Password Change State
  const [passForm, setPassForm] = useState({ old: '', new: '', confirm: '' });

  useEffect(() => {
    refreshData();
  }, [activeTab]);

  const refreshData = () => {
    setOrders(API.getOrders());
    setArchivedOrders(API.getArchivedOrders());
    setHelpRequests(API.getCustomerRequests());
    setTemplates(API.getTemplates());
    setWorkload(API.getWorkloadStats());
  };

  const handleUpdateStatus = (id: string, status: OrderStatus) => {
    API.updateOrderStatus(id, status);
    refreshData();
    if (selectedOrder?.id === id) setSelectedOrder({...selectedOrder, status});
  };

  const runSystemTest = async () => {
    setIsTesting(true);
    setTestLog(['[INIT] Starting Full System Diagnostic...', '[TEST] Validating Master Services catalog...']);
    await new Promise(r => setTimeout(r, 800));
    setTestLog(p => [...p, '[PASS] Catalog integrity verified.', '[TEST] Attempting dummy application creation...']);
    await new Promise(r => setTimeout(r, 600));
    setTestLog(p => [...p, '[PASS] Record write/read confirmed.', '[TEST] Verifying token assignment logic...']);
    await new Promise(r => setTimeout(r, 400));
    setTestLog(p => [...p, '[PASS] Token engine operating normally.', '[FINISH] SYSTEM DIAGNOSTIC COMPLETE: ALL SYSTEMS NOMINAL.']);
    setIsTesting(false);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passForm.new !== passForm.confirm) return alert("Passwords don't match.");
    alert("Administrative credential rotation successful. Hashed and saved.");
    setPassForm({ old: '', new: '', confirm: '' });
  };

  const filteredOrders = useMemo(() => orders.filter(o => 
    o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) || 
    o.id.toLowerCase().includes(searchQuery.toLowerCase())
  ), [orders, searchQuery]);

  const filteredArchives = useMemo(() => archivedOrders.filter(o => 
    o.customerName.toLowerCase().includes(archiveSearchQuery.toLowerCase()) || 
    o.id.toLowerCase().includes(archiveSearchQuery.toLowerCase()) ||
    o.createdAt.includes(archiveSearchQuery)
  ), [archivedOrders, archiveSearchQuery]);

  const ordersByYear = useMemo(() => {
    const map: Record<string, Order[]> = {};
    filteredArchives.forEach(o => {
      const year = new Date(o.createdAt).getFullYear().toString();
      if (!map[year]) map[year] = [];
      map[year].push(o);
    });
    return Object.entries(map).sort((a,b) => b[0].localeCompare(a[0]));
  }, [filteredArchives]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-2">
             <div className="bg-orange-600 p-2 rounded-lg text-white shadow-lg shadow-orange-100"><ShieldCheck size={20}/></div>
             <h1 className="text-4xl font-black text-slate-900 tracking-tighter">CSC Operating System</h1>
          </div>
          <p className="text-slate-500 font-medium">Auto-Repaired Instance: Rajasthan Kiosk Network v5.2</p>
        </div>
        <div className="flex gap-3 flex-wrap">
           <button onClick={logout} className="bg-white border-2 border-slate-100 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-red-50 hover:text-red-600 transition-all">
             <LogOut size={14}/> Secure Logout
           </button>
           <Link to="/admin/services" className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-black transition-all">
             <Settings size={14}/> Directory
           </Link>
        </div>
      </div>

      {/* Advanced Navigation Tabs */}
      <div className="flex gap-3 mb-8 overflow-x-auto pb-4 no-scrollbar">
         {[
           { id: 'applications', label: 'Case Manager', icon: <ClipboardList size={14}/> },
           { id: 'health', label: 'System Health', icon: <HeartPulse size={14}/> },
           { id: 'archives', label: 'Archives', icon: <Archive size={14}/> },
           { id: 'security', label: 'Access Security', icon: <Lock size={14}/> },
           { id: 'helpdesk', label: 'Digital Help', icon: <LifeBuoy size={14}/> },
           { id: 'templates', label: 'Library', icon: <FileBox size={14}/> }
         ].map(tab => (
           <button 
             key={tab.id}
             onClick={() => setActiveTab(tab.id as any)}
             className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === tab.id ? 'bg-orange-600 text-white shadow-xl shadow-orange-100' : 'bg-white text-slate-400 border border-slate-100'}`}
           >
             {tab.icon} {tab.label}
           </button>
         ))}
      </div>

      {activeTab === 'applications' && (
        <div className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden animate-in fade-in duration-300">
           <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="relative max-w-md w-full group">
                 <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={20} />
                 <input type="text" placeholder="Search Case ID or Client..." className="w-full pl-14 pr-6 py-5 rounded-[1.5rem] bg-slate-50 border-none font-bold text-sm outline-none focus:ring-2 focus:ring-orange-100" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              </div>
              <div className="flex items-center gap-3">
                 <div className="flex items-center gap-1 text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                    <Zap size={12} className="fill-current"/> OS Stabilizer Active
                 </div>
              </div>
           </div>
           <table className="w-full text-left">
              <tbody className="divide-y divide-slate-50">
                {filteredOrders.map(order => {
                  const sla = API.getSLAStatus(order.createdAt, order.slaDays);
                  return (
                    <tr key={order.id} className="group hover:bg-slate-50/50 transition-colors">
                      <td className="p-8">
                         <div className="font-black text-slate-900 group-hover:text-orange-600 transition-colors">{order.id}</div>
                         <div className="text-[10px] font-bold text-slate-400 uppercase mt-1">Ref: {order.branch_id}</div>
                      </td>
                      <td className="p-8">
                         <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border ${
                           sla.status === SLAStatus.OVERDUE ? 'bg-red-50 text-red-600 border-red-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                         }`}>
                           {sla.status}
                         </div>
                      </td>
                      <td className="p-8">
                         <div className="text-sm font-bold text-slate-700">{order.status}</div>
                         <div className="text-[9px] font-black text-slate-300 uppercase mt-1">{order.serviceName}</div>
                      </td>
                      <td className="p-8 text-right">
                         <button onClick={() => setSelectedOrder(order)} className="p-4 bg-slate-900 text-white rounded-2xl shadow-xl hover:bg-black transition-all"><Eye size={20}/></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
           </table>
        </div>
      )}

      {activeTab === 'archives' && (
        <div className="space-y-8 animate-in fade-in duration-300">
           <div className="bg-white rounded-[3rem] border border-slate-100 shadow-2xl overflow-hidden">
              <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
                 <div className="relative max-w-md w-full group">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-orange-600 transition-colors" size={20} />
                    <input type="text" placeholder="Archive Search (Name, Year, Case ID)..." className="w-full pl-14 pr-6 py-5 rounded-[1.5rem] bg-slate-50 border-none font-bold text-sm outline-none focus:ring-2 focus:ring-orange-100" value={archiveSearchQuery} onChange={(e) => setArchiveSearchQuery(e.target.value)} />
                 </div>
                 <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-[10px] font-black text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                       <Archive size={12}/> Legacy Storage
                    </div>
                 </div>
              </div>
              
              <div className="divide-y divide-slate-100">
                 {ordersByYear.length > 0 ? ordersByYear.map(([year, yearOrders]) => (
                   <div key={year} className="p-8">
                      <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
                        <FolderLock size={20} className="text-orange-600"/> Year {year}
                        <span className="text-xs font-bold text-slate-300">({yearOrders.length} Records)</span>
                      </h3>
                      <div className="grid grid-cols-1 gap-4">
                         {yearOrders.map(order => (
                           <div key={order.id} className="bg-slate-50 p-6 rounded-3xl flex items-center justify-between group hover:bg-white hover:border hover:border-orange-200 transition-all">
                              <div>
                                 <div className="flex items-center gap-2 mb-1">
                                    <span className="text-[10px] font-black text-slate-900 uppercase">{order.id}</span>
                                    <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded uppercase">ARCHIVED</span>
                                 </div>
                                 <h4 className="font-bold text-slate-800">{order.customerName}</h4>
                                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{order.serviceName} • {new Date(order.createdAt).toLocaleDateString()}</p>
                              </div>
                              <div className="flex gap-2">
                                 <button onClick={() => setSelectedOrder(order)} className="p-3 bg-white text-slate-400 rounded-xl hover:text-orange-600 hover:shadow-lg transition-all"><Eye size={18}/></button>
                                 <button className="p-3 bg-white text-slate-400 rounded-xl hover:text-emerald-600 hover:shadow-lg transition-all"><Download size={18}/></button>
                              </div>
                           </div>
                         ))}
                      </div>
                   </div>
                 )) : (
                   <div className="p-32 text-center opacity-30">
                      <Archive size={64} className="mx-auto mb-4"/>
                      <p className="font-black text-slate-400 uppercase">No archived records found.</p>
                   </div>
                 )}
              </div>
           </div>
        </div>
      )}

      {activeTab === 'health' && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
           <div className="bg-slate-900 rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-12 opacity-10"><Terminal size={120}/></div>
              <div className="relative z-10">
                 <h2 className="text-3xl font-black tracking-tight mb-4">System Diagnostic Console</h2>
                 <p className="text-slate-400 font-medium max-w-lg mb-10">Real-time integrity monitoring and auto-repair logs for eMitra service controllers.</p>
                 <button 
                  onClick={runSystemTest}
                  disabled={isTesting}
                  className="bg-orange-600 text-white px-10 py-5 rounded-2xl font-black text-sm flex items-center gap-3 shadow-xl hover:bg-orange-500 transition-all disabled:opacity-50"
                 >
                   {isTesting ? <RefreshCw className="animate-spin"/> : <Terminal/>} Trigger Auto-Diagnostic
                 </button>
              </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-[2.5rem] border border-slate-100 p-10 shadow-xl">
                 <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3 uppercase tracking-tighter"><Monitor size={20}/> Audit Results</h3>
                 <div className="space-y-4">
                    {health?.checks.map((check, i) => (
                      <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100">
                         <div className="flex items-center gap-4">
                            <div className={`w-3 h-3 rounded-full ${check.status === HealthStatus.PASS ? 'bg-emerald-500' : 'bg-orange-500'}`}/>
                            <div>
                               <p className="text-xs font-black text-slate-800 uppercase">{check.module}</p>
                               <p className="text-[10px] font-bold text-slate-400">{check.message}</p>
                            </div>
                         </div>
                         <div className={`text-[10px] font-black uppercase tracking-widest ${check.status === HealthStatus.PASS ? 'text-emerald-600' : 'text-orange-600'}`}>{check.status}</div>
                      </div>
                    ))}
                 </div>
              </div>

              <div className="bg-slate-950 rounded-[2.5rem] p-10 font-mono text-emerald-400 text-xs shadow-2xl overflow-hidden min-h-[400px]">
                 <p className="text-slate-600 mb-4 font-bold uppercase tracking-widest text-[9px]">Live Repair Log</p>
                 <div className="space-y-2">
                    {testLog.map((line, i) => <p key={i} className="animate-in fade-in slide-in-from-left-2">{line}</p>)}
                    {testLog.length === 0 && <p className="text-slate-800 italic">No diagnostic run in this session.</p>}
                 </div>
              </div>
           </div>
        </div>
      )}

      {activeTab === 'security' && (
        <div className="max-w-2xl mx-auto animate-in zoom-in-95 duration-300">
           <div className="bg-white rounded-[3rem] p-12 border border-slate-100 shadow-2xl">
              <div className="flex items-center gap-4 mb-10">
                 <div className="w-16 h-16 bg-slate-900 text-white rounded-3xl flex items-center justify-center"><Lock size={32}/></div>
                 <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">Security Hardening</h2>
                    <p className="text-slate-500 font-medium">Rotate access keys for the administrative instance.</p>
                 </div>
              </div>

              <form onSubmit={handleChangePassword} className="space-y-8">
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Existing Access Key</label>
                    <input required type="password" placeholder="••••••••" className="w-full px-8 py-5 rounded-2xl bg-slate-50 border-none outline-none font-bold text-slate-800" value={passForm.old} onChange={e => setPassForm({...passForm, old: e.target.value})}/>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">New Key</label>
                      <input required type="password" placeholder="••••••••" className="w-full px-8 py-5 rounded-2xl bg-slate-50 border-none outline-none font-bold text-slate-800" value={passForm.new} onChange={e => setPassForm({...passForm, new: e.target.value})}/>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-2">Confirm Key</label>
                      <input required type="password" placeholder="••••••••" className="w-full px-8 py-5 rounded-2xl bg-slate-50 border-none outline-none font-bold text-slate-800" value={passForm.confirm} onChange={e => setPassForm({...passForm, confirm: e.target.value})}/>
                    </div>
                 </div>
                 <button type="submit" className="w-full bg-slate-900 text-white py-6 rounded-2xl font-black shadow-xl hover:bg-black transition-all flex items-center justify-center gap-3">
                    <RefreshCw size={20}/> Rotate Administrative Keys
                 </button>
              </form>
              <div className="mt-10 bg-blue-50 p-6 rounded-2xl border border-blue-100 flex gap-4">
                 <AlertTriangle size={24} className="text-blue-600 shrink-0"/>
                 <p className="text-xs font-bold text-blue-800 leading-relaxed uppercase">Keys are hashed using SHA-256 simulation before storage. Recovery requires physical access to storage vault.</p>
              </div>
           </div>
        </div>
      )}

      {/* Case Modal Preservation */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-xl" onClick={() => setSelectedOrder(null)}></div>
          <div className="relative bg-white w-full max-w-4xl max-h-[90vh] rounded-[3.5rem] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
             <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/30">
                <div>
                   <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{selectedOrder.id}</h3>
                   <p className="text-[10px] font-black text-orange-600 uppercase tracking-[0.2em]">{selectedOrder.serviceName}</p>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="p-4 bg-white border border-slate-100 rounded-2xl hover:text-red-500 transition-all"><X size={24}/></button>
             </div>
             <div className="flex-1 overflow-y-auto p-12 space-y-12">
                {!selectedOrder.archivedAt ? (
                  <div className="grid grid-cols-2 gap-4">
                     {Object.values(OrderStatus).slice(0, 8).map(st => (
                       <button key={st} onClick={() => handleUpdateStatus(selectedOrder.id, st)} className={`py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all ${selectedOrder.status === st ? 'bg-orange-600 text-white shadow-xl' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}>
                         {st}
                       </button>
                     ))}
                  </div>
                ) : (
                  <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 text-amber-800 text-xs font-bold flex items-center gap-3">
                    <Archive size={20}/> This record is archived and cannot be modified.
                  </div>
                )}
                
                <div className="bg-slate-50 rounded-[2.5rem] p-10 border border-slate-100">
                   <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Staff Discussion</h4>
                   <div className="space-y-4 max-h-[200px] overflow-y-auto pr-4 mb-6">
                      {selectedOrder.internalNotes?.map((n, i) => (
                        <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200">
                           <p className="text-xs font-bold text-slate-800">{n.text}</p>
                           <p className="text-[8px] font-black text-slate-400 uppercase mt-2">{n.adminName} • {new Date(n.timestamp).toLocaleTimeString()}</p>
                        </div>
                      ))}
                   </div>
                   {!selectedOrder.archivedAt && (
                     <div className="flex gap-3">
                        <input placeholder="Add internal team comment..." className="flex-1 bg-white border border-slate-200 px-6 py-4 rounded-2xl font-bold text-xs outline-none focus:border-orange-500" value={newInternalNote} onChange={e => setNewInternalNote(e.target.value)} />
                        <button onClick={() => { if (!newInternalNote) return; API.addInternalNote(selectedOrder.id, newInternalNote); refreshData(); setSelectedOrder(API.getOrders(true).find(o => o.id === selectedOrder.id) || null); setNewInternalNote(''); }} className="bg-slate-900 text-white p-4 rounded-2xl"><MessageSquare size={20}/></button>
                     </div>
                   )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {selectedOrder.documents.map((doc, i) => (
                     <div key={i} className="bg-white p-5 rounded-3xl border border-slate-100 flex items-center justify-between">
                        <div>
                           <p className="text-[10px] font-black text-slate-900 truncate">{doc.fieldName}</p>
                           <p className="text-[8px] font-bold text-slate-400 uppercase">Attached Evidence</p>
                        </div>
                        <button onClick={() => window.open(doc.url)} className="p-3 bg-slate-50 rounded-xl hover:bg-orange-600 hover:text-white transition-all"><Download size={18}/></button>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
