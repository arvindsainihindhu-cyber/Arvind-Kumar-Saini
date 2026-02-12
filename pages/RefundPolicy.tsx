
import React from 'react';
import { CreditCard } from 'lucide-react';

const RefundPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-100">
        <div className="flex items-center gap-4 mb-10 pb-6 border-b border-slate-50">
          <div className="bg-emerald-50 p-4 rounded-3xl text-emerald-600">
            <CreditCard size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Refund & Cancellation</h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Last Updated: October 26, 2023</p>
          </div>
        </div>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">1. Cancellation Policy</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Applications can be cancelled within <strong>30 minutes</strong> of submission, provided they have not yet been marked as "Verified" or "Sent to Department" by our operators. Once processing begins, cancellation is not possible.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">2. Non-Refundable Government Fees</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Any fees paid directly to the Government of Rajasthan or other departments are <strong>non-refundable</strong> as per government norms, regardless of whether the application is approved or rejected.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">3. Kiosk Fee Refunds</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Refunds for the Kiosk Processing Fee are only issued if we are unable to process the application due to a system failure or clerical error on our part. Refunds are not issued if the government department rejects the application due to user-provided data errors.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">4. Wallet Credits</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Refunds will be credited back to your <strong>Vthori Digital Wallet</strong> within 3-5 business days. Cash withdrawals from the wallet are subject to physical kiosk verification.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;
