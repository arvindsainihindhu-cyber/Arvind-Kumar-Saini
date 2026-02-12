
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Upload, ArrowLeft, ShieldCheck, CheckCircle2, FileText, AlertCircle, Clock, Info } from 'lucide-react';
import { API } from '../App';

const BulkImport: React.FC = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [summary, setSummary] = useState<{ imported: number, skipped: number } | null>(null);

  const handleImport = async () => {
    if (!data.trim()) return;
    setIsProcessing(true);
    
    // Simple simulation of Excel/CSV parsing
    // Format: Name, Mobile, Service, Date, Notes
    const lines = data.trim().split('\n');
    const rows = lines.map(line => {
      const parts = line.split(',').map(p => p.trim());
      return {
        name: parts[0],
        mobile: parts[1],
        service: parts[2],
        date: parts[3],
        notes: parts[4]
      };
    }).filter(r => r.name && r.mobile && r.service);

    const result = await API.bulkImport(rows);
    setSummary(result);
    setIsProcessing(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link to="/admin" className="flex items-center text-slate-500 hover:text-orange-600 mb-8 font-bold transition-all">
        <ArrowLeft size={18} className="mr-2" /> Back to Dashboard
      </Link>

      <div className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center shadow-sm">
            <Upload size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Bulk Application Import</h1>
            <p className="text-slate-500 font-medium">Auto-create records from external Excel/CSV data.</p>
          </div>
        </div>

        <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 mb-8">
           <div className="flex items-center gap-3 mb-4 text-slate-400">
              <Info size={18}/>
              <h4 className="text-[10px] font-black uppercase tracking-widest">Import Instructions</h4>
           </div>
           <p className="text-xs font-medium text-slate-600 leading-relaxed">
             Paste your data rows below. Use one line per record. <br/>
             Format: <span className="font-black text-slate-900">Name, Mobile, Service Name, Date (YYYY-MM-DD), Notes</span>
           </p>
        </div>

        <div className="space-y-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Data Entry (Paste from Excel)</label>
            <textarea 
              rows={10} 
              className="w-full px-8 py-6 rounded-[2rem] bg-slate-50 border-2 border-slate-100 focus:bg-white focus:border-blue-500 outline-none font-mono text-sm transition-all"
              placeholder="Example: Rajesh Kumar, 9876543210, Birth Certificate, 2023-10-01, Urgent request"
              value={data}
              onChange={(e) => setData(e.target.value)}
            />
          </div>

          {!summary ? (
            <button 
              onClick={handleImport}
              disabled={isProcessing || !data.trim()}
              className="w-full bg-slate-900 text-white py-6 rounded-[1.5rem] font-black text-xl hover:bg-black transition-all flex items-center justify-center gap-4 disabled:opacity-50 shadow-2xl"
            >
              {isProcessing ? <Clock className="animate-spin"/> : <ShieldCheck />}
              Validate & Import Records
            </button>
          ) : (
            <div className="animate-in fade-in zoom-in-95 duration-500">
               <div className="bg-emerald-50 rounded-[2.5rem] p-8 border border-emerald-100 text-center space-y-4">
                  <div className="w-16 h-16 bg-white text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 size={32}/>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">Import Complete</h3>
                  <div className="flex justify-center gap-10 py-4">
                     <div className="text-center">
                        <p className="text-3xl font-black text-emerald-600">{summary.imported}</p>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Success</p>
                     </div>
                     <div className="text-center">
                        <p className="text-3xl font-black text-amber-600">{summary.skipped}</p>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Skipped (Dups)</p>
                     </div>
                  </div>
                  <button 
                    onClick={() => {setSummary(null); setData('');}}
                    className="text-xs font-black text-emerald-700 uppercase tracking-widest border-b-2 border-emerald-200 pb-1"
                  >
                    Start Another Import
                  </button>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BulkImport;
