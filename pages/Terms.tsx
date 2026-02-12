
import React from 'react';
import { FileText } from 'lucide-react';

const Terms: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-100">
        <div className="flex items-center gap-4 mb-10 pb-6 border-b border-slate-50">
          <div className="bg-blue-50 p-4 rounded-3xl text-blue-600">
            <FileText size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Terms & Conditions</h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Last Updated: October 26, 2023</p>
          </div>
        </div>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">1. Nature of Service</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Vthori eMitra is an <strong>Assisted Service Platform</strong>. We assist citizens in applying for various government schemes and utility services. We are an authorized private kiosk operator and <strong>not</strong> the government entity itself.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">2. User Responsibilities</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Users are responsible for the accuracy and authenticity of the documents and information provided. Providing forged documents or false information is a punishable offense under Indian law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">3. Service Fees</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              The total cost for a service includes the <strong>Government Fee</strong> and a <strong>Kiosk Processing Fee</strong> (Assistance Charge). By using our services, you agree to pay these charges through the provided wallet system.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">4. No Warranty of Approval</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              We facilitate the application process. The final approval, rejection, or delay of any application is solely at the discretion of the respective Government Department. We do not guarantee outcomes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">5. Platform Usage</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Unauthorized access to the Administrative OS or attempts to breach our security will result in immediate termination of the account and potential legal action under the IT Act.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Terms;
