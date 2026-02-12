
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Printer, 
  Upload, 
  X, 
  ShieldCheck, 
  Clock, 
  FileText, 
  Settings, 
  Layers, 
  Calculator,
  ChevronRight,
  Info,
  Check
} from 'lucide-react';
import { useAuth, API } from '../App';
import { Order, OrderStatus, PrintingParams } from '../types';

const PRINT_PRICES: Record<string, number> = {
  'B/W Print': 2,
  'Color Print': 10,
  'Photo Print': 15,
  'Scanning': 5,
  'Lamination': 20,
  'ID Card Print': 30,
  'Spiral Binding': 40,
};

const PrintingModule: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [files, setFiles] = useState<{name: string, size: string, base64: string}[]>([]);
  
  const [params, setParams] = useState<PrintingParams>({
    serviceType: 'B/W Print',
    pageSize: 'A4',
    isColor: false,
    isDoubleSide: false,
    copies: 1,
    pageRange: 'All',
    totalPagesPerCopy: 1,
    bindingType: 'None'
  });

  useEffect(() => {
    const sessionPhoto = sessionStorage.getItem('temp_print_photo');
    if (sessionPhoto) {
      setFiles([{ name: 'Passport_Layout.png', size: 'Auto', base64: sessionPhoto }]);
      setParams(prev => ({ ...prev, serviceType: 'Photo Print', isColor: true, pageSize: '4x6' }));
      sessionStorage.removeItem('temp_print_photo');
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      // Fix: Cast Array.from result to File[] to resolve 'unknown' type issues
      const selected = Array.from(e.target.files) as File[];
      selected.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFiles(prev => [...prev, {
            name: file.name,
            size: (file.size / 1024).toFixed(1) + ' KB',
            base64: reader.result as string
          }]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const calculateTotal = () => {
    let basePrice = PRINT_PRICES[params.serviceType] || 2;
    if (params.pageSize === 'A3') basePrice += 5;
    if (params.pageSize === 'Legal') basePrice += 2;
    
    let subtotal = basePrice * params.totalPagesPerCopy * params.copies;
    if (params.bindingType === 'Spiral') subtotal += 40;
    if (params.bindingType === 'Staple') subtotal += 2;
    
    return subtotal;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    if (files.length === 0) return alert('Please upload files.');
    
    setIsSubmitting(true);
    const orderId = `PRN-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    
    try {
      const newOrder: Order = {
        id: orderId,
        branch_id: 'MAIN-001',
        userId: user.id,
        serviceId: 'printing-service',
        serviceSlug: 'printing',
        serviceName: `${params.serviceType} Order`,
        category: 'Printing',
        customerName: user.name,
        mobile: user.mobile,
        fieldValues: { 
          total_files: files.length.toString(),
          instructions: `Size: ${params.pageSize}, Sides: ${params.isDoubleSide ? 'Double' : 'Single'}, Range: ${params.pageRange}`
        },
        address: 'In-Shop Pick/Delivery',
        status: OrderStatus.SUBMITTED,
        createdAt: new Date().toISOString(),
        paymentStatus: 'Pending',
        amount: calculateTotal(),
        documents: files.map(f => ({ 
          fieldName: 'Print Job', 
          fileName: f.name, 
          fileType: 'application/octet-stream', 
          url: f.base64 
        })),
        slaDays: 1,
        printingParams: params,
        internalNotes: [],
        completedChecklistIds: []
      };

      const response = await API.saveOrder(newOrder);
      if (response.success) {
        navigate('/dashboard');
      }
    } catch (error) {
      alert("Print job submission failed. Storage might be full.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: File Management */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-8">
               <h1 className="text-3xl font-black text-slate-900 tracking-tight">Print Shop</h1>
               <div className="bg-emerald-50 text-emerald-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                 <Check size={14}/> Professional Queue
               </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest pl-1">
                <Layers size={14}/> Multi-File Manager
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {files.map((f, i) => (
                  <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 group">
                    <div className="flex items-center gap-4 overflow-hidden">
                       <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-orange-600 shadow-sm">
                         <FileText size={24}/>
                       </div>
                       <div className="overflow-hidden">
                          <p className="font-black text-slate-800 text-sm truncate">{f.name}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">{f.size}</p>
                       </div>
                    </div>
                    <button 
                      onClick={() => setFiles(prev => prev.filter((_, idx) => idx !== i))}
                      className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                    >
                      <X size={20}/>
                    </button>
                  </div>
                ))}

                <label className="border-2 border-dashed border-slate-200 rounded-[2rem] p-10 flex flex-col items-center justify-center cursor-pointer hover:border-orange-500 hover:bg-orange-50/50 transition-all group">
                   <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Upload className="text-slate-400" size={32}/>
                   </div>
                   <p className="text-lg font-black text-slate-700">Add Documents</p>
                   <p className="text-sm text-slate-400 font-medium">PDF, JPG, PNG (Max 20MB per file)</p>
                   <input type="file" className="hidden" multiple onChange={handleFileChange} />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Settings & Price */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl border border-slate-100 sticky top-24">
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-8 flex items-center gap-2">
              <Settings size={14}/> Job Configuration
            </h2>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Print Service</label>
                   <select 
                    className="w-full px-6 py-4 rounded-xl bg-slate-50 border-none font-bold outline-none focus:ring-2 focus:ring-orange-500/20"
                    value={params.serviceType}
                    onChange={e => setParams({...params, serviceType: e.target.value})}
                   >
                     {Object.keys(PRINT_PRICES).map(type => <option key={type} value={type}>{type}</option>)}
                   </select>
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Paper Size</label>
                   <select 
                    className="w-full px-6 py-4 rounded-xl bg-slate-50 border-none font-bold outline-none"
                    value={params.pageSize}
                    onChange={e => setParams({...params, pageSize: e.target.value})}
                   >
                     <option value="A4">A4 Standard</option>
                     <option value="A3">A3 Large</option>
                     <option value="Legal">Legal</option>
                     <option value="4x6">4x6 Photo</option>
                     <option value="5x7">5x7 Photo</option>
                   </select>
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Print Sides</label>
                   <select 
                    className="w-full px-6 py-4 rounded-xl bg-slate-50 border-none font-bold outline-none"
                    value={params.isDoubleSide ? 'Double' : 'Single'}
                    onChange={e => setParams({...params, isDoubleSide: e.target.value === 'Double'})}
                   >
                     <option value="Single">Single Side</option>
                     <option value="Double">Double Side</option>
                   </select>
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Total Pages</label>
                   <input 
                    type="number" min="1"
                    className="w-full px-6 py-4 rounded-xl bg-slate-50 border-none font-bold"
                    value={params.totalPagesPerCopy}
                    onChange={e => setParams({...params, totalPagesPerCopy: parseInt(e.target.value) || 1})}
                   />
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Copies</label>
                   <input 
                    type="number" min="1"
                    className="w-full px-6 py-4 rounded-xl bg-slate-50 border-none font-bold"
                    value={params.copies}
                    onChange={e => setParams({...params, copies: parseInt(e.target.value) || 1})}
                   />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-50 flex justify-between items-end">
                <div>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Estimated Total</p>
                   <div className="flex items-center gap-1">
                      <Calculator className="text-orange-600" size={18}/>
                      <span className="text-4xl font-black text-slate-900 tracking-tighter">₹{calculateTotal()}</span>
                   </div>
                </div>
                <button 
                  onClick={handleSubmit}
                  disabled={isSubmitting || files.length === 0}
                  className="bg-orange-600 text-white px-8 py-4 rounded-2xl font-black shadow-xl shadow-orange-100 hover:bg-orange-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? <Clock className="animate-spin" size={20}/> : <><Printer size={20}/> Place Order</>}
                </button>
              </div>

              <div className="bg-orange-50 p-4 rounded-2xl border border-orange-100 flex gap-3">
                 <Info size={18} className="text-orange-600 shrink-0"/>
                 <p className="text-[10px] font-bold text-orange-800 leading-relaxed uppercase">
                   Ensure document content matches selected settings. Admin will verify page count before printing.
                 </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PrintingModule;
