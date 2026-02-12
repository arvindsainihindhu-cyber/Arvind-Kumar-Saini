
import React from 'react';
import { Archive } from 'lucide-react';

const DataPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-100">
        <div className="flex items-center gap-4 mb-10 pb-6 border-b border-slate-50">
          <div className="bg-amber-50 p-4 rounded-3xl text-amber-600">
            <Archive size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Data Retention Policy</h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Last Updated: October 26, 2023</p>
          </div>
        </div>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">1. Storage Duration</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              To ensure service auditability and client support, we retain application data and document scans for a period of <strong>12 months</strong> following the completion of a service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">2. Archival & Purging</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              After 12 months, records are moved to our <strong>Offline Secure Archive</strong>. Archived data is searchable by Case ID but restricted for general operator access. After a total of 24 months, PII (Personally Identifiable Information) is permanently purged unless required otherwise by law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">3. Data Disposal</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              When the retention period expires, data is disposed of using secure electronic shredding methods to ensure zero recoverability.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">4. Right to Erasure</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Under DPDP Act 2023, you may request early erasure of your identity documents from our platform once your service is "Completed" or "Delivered". Such requests can be made via the Help Desk.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DataPolicy;
