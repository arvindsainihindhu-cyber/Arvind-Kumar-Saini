
import { EMitraService, QueueMode } from '../types';

export const MASTER_SERVICES: EMitraService[] = [
  // --- SDM / CERTIFICATE SERVICES (Revenue) ---
  { 
    id: 'sdm-caste-scst', slug: 'caste-certificate-sc-st', name: 'Caste Certificate (SC/ST)', department: 'Revenue / SDM', category: 'Certificate', 
    description: 'Caste certificate for Scheduled Castes and Scheduled Tribes.', price: 100, icon: 'UserCheck', slaDays: 10,
    requiredDocs: ['Aadhaar Card', 'Ration Card', 'Self Declaration', 'Land Record / Old Caste Proof'],
    formFields: [{ id: 'caste', label: 'Caste Name', type: 'text', required: true }], is_active: true, queue_mode: QueueMode.HYBRID,
    checklist: [
      { id: 'ck1', label: 'Check Applicant Surname', isMandatory: true },
      { id: 'ck2', label: 'Verify Land Registry Year', isMandatory: true },
      { id: 'ck3', label: 'Check Self Declaration Stamp', isMandatory: false }
    ],
    knowledgeBase: {
      instructions: ['Scan all documents in 300DPI.', 'Ensure Ration Card members match Aadhaar names.'],
      commonErrors: ['Mismatch in Father Name', 'Expired Residence Proof']
    }
  },
  { 
    id: 'sdm-caste-obc', slug: 'caste-certificate-obc', name: 'Caste Certificate (OBC)', department: 'Revenue / SDM', category: 'Certificate', 
    description: 'Caste certificate for Other Backward Classes (Creamy/Non-Creamy).', price: 100, icon: 'UserCheck', slaDays: 10,
    requiredDocs: ['Aadhaar Card', 'Income Certificate', 'Self Declaration', 'Address Proof'],
    formFields: [{ id: 'caste', label: 'Sub-Caste', type: 'text', required: true }], is_active: true, queue_mode: QueueMode.HYBRID
  },
  { 
    id: 'sdm-caste-mbc', slug: 'caste-certificate-mbc', name: 'Caste Certificate (MBC)', department: 'Revenue / SDM', category: 'Certificate', 
    description: 'Caste certificate for Most Backward Classes.', price: 100, icon: 'UserCheck', slaDays: 10,
    requiredDocs: ['Aadhaar Card', 'Income Proof', 'Voter ID'],
    formFields: [], is_active: true, queue_mode: QueueMode.TOKEN
  },
  { 
    id: 'sdm-domicile', slug: 'domicile-certificate', name: 'Domicile Certificate (Mool Niwas)', department: 'Revenue / SDM', category: 'Certificate', 
    description: 'Rajasthan Resident Certificate (Mool Niwas Praman Patra).', price: 100, icon: 'Map', slaDays: 7,
    requiredDocs: ['Aadhaar Card', 'Ration Card', 'Voter ID', 'Educational Docs'],
    formFields: [{ id: 'residence_years', label: 'Years of Residence', type: 'number', required: true }], is_active: true, queue_mode: QueueMode.HYBRID
  },
  { 
    id: 'sdm-income', slug: 'income-certificate', name: 'Income Certificate', department: 'Revenue / SDM', category: 'Certificate', 
    description: 'Certificate for scholarship, jobs, and government aid eligibility.', price: 80, icon: 'Wallet', slaDays: 5,
    requiredDocs: ['Salary Slip / Income Proof', 'Aadhaar Card', 'Ration Card'],
    formFields: [{ id: 'annual_income', label: 'Total Annual Income', type: 'number', required: true }], is_active: true, queue_mode: QueueMode.TOKEN
  },
  { 
    id: 'sdm-ews', slug: 'ews-certificate', name: 'EWS Certificate', department: 'Revenue / SDM', category: 'Certificate', 
    description: 'Economically Weaker Section certificate for General category.', price: 150, icon: 'ShieldCheck', slaDays: 15,
    requiredDocs: ['Income Proof', 'Aadhaar', 'Property Proof', 'Self Declaration'],
    formFields: [{ id: 'family_income', label: 'Family Annual Income', type: 'number', required: true }], is_active: true, queue_mode: QueueMode.APPOINTMENT
  },
  { 
    id: 'sdm-solvency', slug: 'solvency-certificate', name: 'Solvency Certificate', department: 'Revenue / SDM', category: 'Certificate', 
    description: 'Financial solvency certificate for contractors and business.', price: 500, icon: 'Landmark', slaDays: 21,
    requiredDocs: ['Property Docs', 'Bank Statements', 'Valuation Report'],
    formFields: [], is_active: true, queue_mode: QueueMode.APPOINTMENT
  },
  { 
    id: 'sdm-bonafide', slug: 'bonafide-certificate', name: 'Bonafide Certificate', department: 'Revenue / SDM', category: 'Certificate', 
    description: 'General bonafide for students and employees.', price: 100, icon: 'FileText', slaDays: 5,
    requiredDocs: ['Aadhaar', 'School/College ID'],
    formFields: [], is_active: true, queue_mode: QueueMode.TOKEN
  },

  // --- LOCAL BODY SERVICES ---
  { 
    id: 'lb-birth', slug: 'birth-certificate-reg', name: 'Birth Registration', department: 'Municipal/Gram Panchayat', category: 'Local Body Services', 
    description: 'Registration of new birth and issuance of certificate.', price: 50, icon: 'FileText', slaDays: 15,
    requiredDocs: ['Hospital Slip', 'Parent Aadhaar', 'Affidavit if late'],
    formFields: [{ id: 'child_name', label: 'Child Name', type: 'text', required: true }], is_active: true, queue_mode: QueueMode.TOKEN
  },
  { 
    id: 'lb-marriage', slug: 'marriage-registration', name: 'Marriage Registration', department: 'Municipal/Gram Panchayat', category: 'Local Body Services', 
    description: 'Official registration of marriage and certificate issuance.', price: 250, icon: 'Users', slaDays: 30,
    requiredDocs: ['Wedding Card', 'Photos', 'Witness ID', 'Aadhaar of Couple'],
    formFields: [], is_active: true, queue_mode: QueueMode.APPOINTMENT
  },

  // --- IDENTITY & UIDAI ---
  { 
    id: 'id-pan-new', slug: 'apply-new-pan-card', name: 'New PAN Card Application', department: 'Income Tax Dept', category: 'Identity Services', 
    description: 'Apply for fresh Permanent Account Number (Form 49A).', price: 210, icon: 'CreditCard', slaDays: 15,
    requiredDocs: ['Aadhaar Card', 'Two Passport Photos', 'Signature Scan'],
    formFields: [{ id: 'father_name', label: 'Father Name', type: 'text', required: true }], is_active: true, queue_mode: QueueMode.TOKEN
  },
  { 
    id: 'id-voter-new', slug: 'voter-id-registration', name: 'New Voter ID Registration', department: 'Election Commission', category: 'Identity Services', 
    description: 'Register for new Voter ID (Form 6) for 18+ citizens.', price: 100, icon: 'FileSearch', slaDays: 25,
    requiredDocs: ['Aadhaar', 'Age Proof', 'Photo', 'Address Proof'],
    formFields: [{ id: 'ac_name', label: 'Assembly Constituency', type: 'text', required: true }], is_active: true, queue_mode: QueueMode.HYBRID
  },

  // --- SHOP & PRINTING SERVICES ---
  { 
    id: 'pr-photo', slug: 'passport-photo-print', name: 'Passport Photo Printing', department: 'General', category: 'Utility & Printing Services', 
    description: 'Instant print of professional passport photos (12 copies).', price: 80, icon: 'Printer', slaDays: 0,
    requiredDocs: ['Digital Image'],
    formFields: [], is_active: true, queue_mode: QueueMode.TOKEN
  }
];
