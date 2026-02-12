
import React from 'react';
import { ShieldCheck } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-slate-100">
        <div className="flex items-center gap-4 mb-10 pb-6 border-b border-slate-50">
          <div className="bg-orange-50 p-4 rounded-3xl text-orange-600">
            <ShieldCheck size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Privacy Policy</h1>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Last Updated: October 26, 2023</p>
          </div>
        </div>

        <div className="prose prose-slate max-w-none space-y-8">
          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">1. Introduction & DPDP Compliance</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Vthori eMitra ("we", "us", or "our") operates as a digital service portal providing assisted eMitra and CSC services in Rajasthan. This Privacy Policy is formulated in compliance with India's <strong>Digital Personal Data Protection (DPDP) Act 2023</strong>. We are committed to protecting the personal data of our customers ("Data Principals") through secure processing and transparency.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">2. Data We Collect</h2>
            <p className="text-slate-600 leading-relaxed font-medium mb-4">
              To provide assisted government services, we collect the following types of information:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600 font-medium">
              <li><strong>Identity Proofs:</strong> Aadhaar numbers, PAN card details, Voter IDs, and photos for application processing.</li>
              <li><strong>Contact Information:</strong> Mobile numbers and addresses for service delivery and tracking.</li>
              <li><strong>Service Data:</strong> Income certificates, land records, and other documents required by government departments.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">3. Purpose of Collection</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              We collect this data solely for the purpose of facilitating your applications through the official eMitra and CSC portals. We act as an <strong>Assisted Service Provider</strong>. Your data is only shared with relevant Government Departments for service fulfillment.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">4. Admin Access & Security</h2>
            <p className="text-slate-600 leading-relaxed font-medium">
              Only authorized Administrative Staff and Kiosk Operators have access to your documents. Our system employs end-to-end audit logging to track all data access. No data is shared with third-party marketing agencies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-4">5. Your Rights</h2>
            <p className="text-slate-600 leading-relaxed font-medium mb-4">
              Under the DPDP Act 2023, you have the following rights:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-600 font-medium">
              <li>Right to Access and Correction of your data.</li>
              <li>Right to withdraw consent at any time.</li>
              <li>Right to grievance redressal regarding data handling.</li>
              <li>Right to Erasure/Deletion once the service is complete (subject to government audit rules).</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
