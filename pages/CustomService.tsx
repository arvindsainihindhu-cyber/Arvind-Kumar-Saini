
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HelpCircle, Upload, X, ShieldCheck, ArrowLeft, Clock } from 'lucide-react';
import { useAuth, API } from '../App';
import { Order, OrderStatus } from '../types';

const CustomService: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    serviceName: '',
    description: '',
    address: ''
  });
  const [files, setFiles] = useState<{file: File, base64: string}[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      // Fix: Cast Array.from result to File[] to resolve 'unknown' type issues
      const selectedFiles = Array.from(e.target.files) as File[];
      selectedFiles.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFiles(prev => [...prev, { file, base64: reader.result as string }]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeFile = (index: number) => setFiles(prev => prev.filter((_, i) => i !== index));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    setIsSubmitting(true);

    const orderId = `CST-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    
    try {
      const newOrder: Order = {
        id: orderId,
        branch_id: 'MAIN-001',
        userId: user.id,
        serviceId: 'custom-req',
        serviceSlug: 'custom-service',
        serviceName: formData.serviceName,
        category: 'Custom Request',
        customerName: user.name,
        mobile: user.mobile,
        fieldValues: { description: formData.description },
        address: formData.address,
        status: OrderStatus.SUBMITTED,
        createdAt: new Date().toISOString(),
        paymentStatus: 'Pending',
        amount: 0, 
        documents: files.map(f => ({ 
          fieldName: 'User Attachment', 
          fileName: f.file.name, 
          fileType: f.file.type, 
          url: f.base64 
        })),
        slaDays: 5,
        isCustomService: true,
        internalNotes: [],
        completedChecklistIds: []
      };

      const response = await API.saveOrder(newOrder);
      if (response.success) {
        navigate('/dashboard');
      }
    } catch (error) {
      alert("Custom request submission failed. Storage might be full.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <button onClick={() => navigate('/')} className="flex items-center text-slate-500 mb-8 font-bold hover:text-orange-600 transition-colors">
        <ArrowLeft size={18} className="mr-2" /> Marketplace
      </button>

      <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl border border-slate-100">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center">
            <HelpCircle size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Apply for Other Service</h1>
            <p className="text-slate-500 font-medium">Can't find what you need? Describe it here and we'll handle it.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Name of Service Needed</label>
            <input 
              required
              className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 focus:border-orange-500 outline-none font-bold text-slate-700"
              placeholder="e.g. Marriage Registration Support, Scholarship Appeal..."
              value={formData.serviceName}
              onChange={e => setFormData({...formData, serviceName: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Describe your Requirement</label>
            <textarea 
              required
              rows={4}
              className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 focus:border-orange-500 outline-none font-bold text-slate-700 resize-none"
              placeholder="Please explain what you need in detail..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Communication Address</label>
            <input 
              required
              className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 focus:border-orange-500 outline-none font-bold text-slate-700"
              placeholder="Full address for verification"
              value={formData.address}
              onChange={e => setFormData({...formData, address: e.target.value})}
            />
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Supporting Documents (Max 5)</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {files.map((f, i) => (
                <div key={i} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-black text-slate-600 truncate max-w-[150px]">{f.file.name}</span>
                  <button type="button" onClick={() => removeFile(i)} className="text-red-500"><X size={16} /></button>
                </div>
              ))}
              {files.length < 5 && (
                <label className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer hover:border-orange-400 hover:bg-orange-50/30 transition-all">
                  <Upload className="text-slate-300 mb-2" />
                  <span className="text-[10px] font-black text-slate-400 uppercase">Click to Attach</span>
                  <input type="file" className="hidden" multiple onChange={handleFileChange} />
                </label>
              )}
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-slate-900 text-white py-6 rounded-2xl font-black text-xl hover:bg-black transition-all flex items-center justify-center gap-3 shadow-xl"
          >
            {isSubmitting ? <Clock className="animate-spin" /> : <ShieldCheck />}
            Submit Custom Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default CustomService;
