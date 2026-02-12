
import React from 'react';
import { AlertCircle } from 'lucide-react';

const Disclaimer: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-100">
        <div className="flex items-center gap-4 mb-10 pb-6 border-b border-slate-50">
          <div className="bg-red-50 p-4 rounded-3xl text-red-600">
            <AlertCircle size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Disclaimer</h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Last Updated: October 26, 2023</p>
          </div>
        </div>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">1. Non-Affiliation Notice</h2>
            <p className="text-slate-600 leading-relaxed font-medium bg-red-50 p-6 rounded-2xl border border-red-100">
              Vthori eMitra is a private platform providing <strong>Assisted eMitra Services</strong>. We are NOT a government body, agency, or official representative of the Government of Rajasthan. We act as a facilitator using official portals (SSO, eMitra, CSC) on your behalf.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">2. Information Accuracy</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              The information on this portal is for general guidance. While we strive for accuracy, government rules, prices, and required documents change frequently. Users are advised to cross-verify details with official government notifications.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">3. Liability</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              We shall not be held liable for any loss, delay, or damage resulting from the rejection of applications by government departments, internet outages, or portal downtimes of official government websites.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">4. Educational Use</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Guides and knowledge base instructions provided in our "Staff Discussion" and "Knowledge Base" sections are for training and assistance only. They do not constitute legal advice.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;
