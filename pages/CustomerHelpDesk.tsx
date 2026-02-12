
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LifeBuoy, 
  Briefcase, 
  FileEdit, 
  Camera, 
  GraduationCap, 
  Smartphone, 
  FolderLock, 
  IdCard, 
  Upload, 
  X, 
  ShieldCheck, 
  Clock,
  ArrowRight,
  CheckCircle2,
  FileText,
  PlusCircle
} from 'lucide-react';
import { useAuth, API } from '../App';
import { CustomerRequest, CustomerRequestStatus, LockerDocument } from '../types';

const HELP_SERVICES = [
  { id: 'resume', name: 'Resume / Bio-data Creation', icon: <Briefcase/>, desc: 'Professional resume building for jobs.' },
  { id: 'letter', name: 'Application / Letter Writing', icon: <FileEdit/>, desc: 'Formal letters for offices or schools.' },
  { id: 'photo', name: 'Photo Editing / Background', icon: <Camera/>, desc: 'Remove backgrounds or retouch photos.' },
  { id: 'student', name: 'Student Help Services', icon: <GraduationCap/>, desc: 'Form filling and exam assistance.' },
  { id: 'digital', name: 'Digital Assistance', icon: <Smartphone/>, desc: 'Email setup, DigiLocker or Portal help.' },
  { id: 'design', name: 'Visiting Card / ID Design', icon: <IdCard/>, desc: 'Custom designs for business cards.' },
];

const CustomerHelpDesk: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'request' | 'locker' | 'history'>('request');
  const [selectedService, setSelectedService] = useState<string>('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requests, setRequests] = useState<CustomerRequest[]>([]);
  const [lockerDocs, setLockerDocs] = useState<LockerDocument[]>([]);
  const [attachment, setAttachment] = useState<{fileName: string, url: string} | null>(null);

  useEffect(() => {
    if (user) {
      setRequests(API.getCustomerRequests(user.id));
      setLockerDocs(API.getLockerDocuments(user.id));
    }
  }, [user, activeTab]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setAttachment({ fileName: file.name, url: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    if (!selectedService) return alert("Select a service type.");
    
    setIsSubmitting(true);
    await API.saveCustomerRequest({
      userId: user.id,
      userName: user.name,
      mobile: user.mobile,
      serviceType: selectedService,
      description,
      attachment: attachment || undefined
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setSelectedService('');
      setDescription('');
      setAttachment(null);
      setActiveTab('history');
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest mb-4">
          <LifeBuoy size={14}/> Value Added Assistance
        </div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">Digital Help Desk</h1>
        <p className="text-slate-500 font-medium max-w-lg mx-auto leading-relaxed">Expert manual assistance for letters, resume, design, and digital locker management.</p>
      </div>

      <div className="flex gap-4 mb-10 overflow-x-auto pb-4 no-scrollbar justify-center">
         {[
           { id: 'request', label: 'New Help Request', icon: <PlusCircle size={14}/> },
           { id: 'locker', label: 'My Document Locker', icon: <FolderLock size={14}/> },
           { id: 'history', label: 'Help History', icon: <Clock size={14}/> }
         ].map(tab => (
           <button 
             key={tab.id}
             onClick={() => setActiveTab(tab.id as any)}
             className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2 whitespace-nowrap ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' : 'bg-white text-slate-400 border border-slate-100'}`}
           >
             {tab.icon} {tab.label}
           </button>
         ))}
      </div>

      {activeTab === 'request' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
           <div className="lg:col-span-7 bg-white rounded-[2.5rem] p-10 shadow-2xl border border-slate-100">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-8">What do you need help with?</h2>
              <form onSubmit={handleSubmit} className="space-y-8">
                 <div className="grid grid-cols-2 gap-4">
                    {HELP_SERVICES.map(s => (
                      <button 
                        key={s.id}
                        type="button"
                        onClick={() => setSelectedService(s.name)}
                        className={`p-6 rounded-3xl border-2 text-left transition-all ${selectedService === s.name ? 'border-blue-600 bg-blue-50/50' : 'border-slate-50 bg-slate-50/30'}`}
                      >
                         <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${selectedService === s.name ? 'bg-blue-600 text-white' : 'bg-white text-slate-300 shadow-sm'}`}>
                           {s.icon}
                         </div>
                         <h4 className="text-xs font-black text-slate-800 mb-1">{s.name}</h4>
                         <p className="text-[10px] text-slate-400 font-bold leading-tight">{s.desc}</p>
                      </button>
                    ))}
                 </div>

                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Tell us your Requirement</label>
                    <textarea 
                      required
                      rows={4}
                      className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none font-bold text-slate-700 resize-none"
                      placeholder="Please describe exactly what you need..."
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                    />
                 </div>

                 <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Reference Attachment (Optional)</label>
                    {!attachment ? (
                      <label className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50/30 transition-all">
                        <Upload className="text-slate-300 mb-2" />
                        <span className="text-[10px] font-black text-slate-400 uppercase">Click to Attach Reference</span>
                        <input type="file" className="hidden" onChange={handleFileChange} />
                      </label>
                    ) : (
                      <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                         <div className="flex items-center gap-3">
                            <FileText size={18} className="text-blue-600"/>
                            <span className="text-xs font-black text-slate-600">{attachment.fileName}</span>
                         </div>
                         <button type="button" onClick={() => setAttachment(null)} className="text-red-500"><X size={16}/></button>
                      </div>
                    )}
                 </div>

                 <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-slate-900 text-white py-6 rounded-2xl font-black text-lg hover:bg-black transition-all flex items-center justify-center gap-3 shadow-xl"
                 >
                   {isSubmitting ? <Clock className="animate-spin"/> : <LifeBuoy/>}
                   Submit Help Request
                 </button>
              </form>
           </div>

           <div className="lg:col-span-5 space-y-6">
              <div className="bg-blue-600 rounded-[2.5rem] p-10 text-white shadow-xl shadow-blue-100">
                 <h3 className="text-2xl font-black mb-4 flex items-center gap-3"><ShieldCheck/> Verified Desk</h3>
                 <p className="text-blue-100 text-sm font-medium leading-relaxed mb-6">Our operators will manually process your requests within 24 hours. This is an independent help-desk for your daily digital needs.</p>
                 <div className="bg-white/10 p-4 rounded-2xl border border-white/10 text-[10px] font-black uppercase tracking-widest">
                   Status updates via SMS/WhatsApp
                 </div>
              </div>
              <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm">
                 <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Service Features</h4>
                 <div className="space-y-4">
                    {['24h Turnaround', 'Expert Proofreading', 'Professional Designs', 'Safe File Storage'].map((f, i) => (
                      <div key={i} className="flex items-center gap-3 text-slate-700 font-bold text-sm">
                         <div className="w-2 h-2 rounded-full bg-blue-500"/> {f}
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>
      )}

      {activeTab === 'locker' && (
        <div className="bg-white rounded-[3rem] p-12 border border-slate-100 shadow-2xl">
           <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 pb-8 border-b border-slate-50">
              <div>
                 <h2 className="text-3xl font-black text-slate-900 tracking-tight">Digital Document Locker</h2>
                 <p className="text-slate-500 font-medium">Safe storage for your core identity documents. Auto-reusable in eMitra services.</p>
              </div>
              <div className="bg-emerald-50 text-emerald-600 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-emerald-100 flex items-center gap-2">
                 <ShieldCheck size={18}/> AES-256 Encryption Simulation
              </div>
           </div>

           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {['Aadhaar', 'PAN', 'Photo', 'Signature'].map(type => {
                const doc = lockerDocs.find(d => d.docType === type);
                return (
                  <div key={type} className={`p-8 rounded-[2rem] border-2 transition-all flex flex-col items-center text-center ${doc ? 'border-emerald-500 bg-emerald-50/30' : 'border-slate-50 bg-slate-50/50 grayscale opacity-60'}`}>
                    <div className={`w-16 h-16 rounded-3xl flex items-center justify-center mb-6 shadow-sm ${doc ? 'bg-emerald-600 text-white' : 'bg-white text-slate-300'}`}>
                       <FolderLock size={32}/>
                    </div>
                    <h4 className="text-sm font-black text-slate-800 mb-1">{type} Card</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-6">{doc ? 'Verified Store' : 'Not Uploaded'}</p>
                    {doc ? (
                      <button onClick={() => { const nw = window.open(); nw?.document.write(`<img src="${doc.url}" style="max-width:100%"/>`); }} className="bg-white border border-emerald-100 px-4 py-2 rounded-xl text-[10px] font-black text-emerald-600 uppercase tracking-widest">View File</button>
                    ) : (
                      <p className="text-[10px] font-black text-slate-300 uppercase italic">Admin Restricted</p>
                    )}
                  </div>
                );
              })}
           </div>

           <div className="mt-12 bg-slate-900 rounded-[2.5rem] p-8 text-white flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-sm font-medium text-slate-400 max-w-md">Locker documents are managed by our verified kiosk operators. Contact the counter to add or update your identity files.</p>
              <button className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-black text-sm flex items-center gap-3">Contact Support Desk <ArrowRight size={18}/></button>
           </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden">
           <div className="p-10 border-b border-slate-50">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Request Log</h2>
           </div>
           <div className="divide-y divide-slate-50">
              {requests.length > 0 ? requests.map(req => (
                <div key={req.id} className="p-8 hover:bg-slate-50/50 transition-colors flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                   <div className="flex items-center gap-6">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${req.status === CustomerRequestStatus.DONE ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                         <LifeBuoy size={24}/>
                      </div>
                      <div>
                         <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{req.id}</span>
                            <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-widest border ${
                              req.status === CustomerRequestStatus.DONE ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-blue-50 text-blue-600 border-blue-100'
                            }`}>{req.status}</span>
                         </div>
                         <h4 className="text-lg font-black text-slate-800">{req.serviceType}</h4>
                         <p className="text-xs font-bold text-slate-400 mt-1">{new Date(req.createdAt).toLocaleString()}</p>
                      </div>
                   </div>
                   <div className="text-right">
                      <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Admin Feedback</p>
                      <p className="text-sm font-bold text-slate-700 italic">"{req.adminNotes || 'In queue for processing...'}"</p>
                   </div>
                </div>
              )) : (
                <div className="p-32 text-center opacity-30">
                   <LifeBuoy size={64} className="mx-auto mb-4"/>
                   <p className="font-black text-slate-400 uppercase">No requests found.</p>
                </div>
              )}
           </div>
        </div>
      )}
    </div>
  );
};

export default CustomerHelpDesk;
