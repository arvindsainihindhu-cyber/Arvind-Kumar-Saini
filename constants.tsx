
import React from 'react';
import { 
  FileText, CreditCard, UserCheck, ClipboardList, 
  Printer, Droplets, Zap, GraduationCap, Map, 
  Briefcase, Scan, Landmark, UserPlus, FileSearch,
  History, Smartphone, HardDrive, PhoneCall, ShieldCheck, HeartPulse,
  Sprout, Car, Users, Wallet, HelpCircle, BookOpen
} from 'lucide-react';
import { EMitraService, QueueMode } from './types';

export const EMITRA_SERVICES: EMitraService[] = [
  // --- CERTIFICATES ---
  { 
    id: 'cert-birth', slug: 'birth-certificate', name: 'Birth Certificate', department: 'Local Body', category: 'Certificate', 
    description: 'New birth registration or copy.', price: 50, icon: 'FileText', slaDays: 7,
    requiredDocs: ['Hospital Discharge Slip', 'Parent ID Proof'],
    formFields: [{ id: 'child_name', label: 'Child Name', type: 'text', required: true }, { id: 'dob', label: 'Date of Birth', type: 'date', required: true }],
    is_active: true,
    // Fix: Added missing queue_mode
    queue_mode: QueueMode.HYBRID
  },
  { 
    id: 'cert-income', slug: 'income-certificate', name: 'Income Certificate', department: 'Revenue / SDM', category: 'Certificate', 
    description: 'Praman Patra for scholarship/jobs.', price: 100, icon: 'Landmark', slaDays: 5,
    requiredDocs: ['Aadhaar Card', 'Ration Card', 'Salary Slip'],
    formFields: [{ id: 'annual_income', label: 'Annual Income', type: 'number', required: true }],
    is_active: true,
    // Fix: Added missing queue_mode
    queue_mode: QueueMode.HYBRID
  },

  // --- JAN AADHAAR ---
  { 
    id: 'ja-update', slug: 'jan-aadhaar-update', name: 'Jan Aadhaar Update', department: 'DOIT Rajasthan', category: 'Jan Aadhaar', 
    description: 'Modify member details or address.', price: 50, icon: 'UserCheck', slaDays: 3,
    requiredDocs: ['Jan Aadhaar Card', 'Update Proof'],
    formFields: [{ id: 'jan_aadhar_id', label: 'Jan Aadhaar Number', type: 'text', required: true }],
    is_active: true,
    // Fix: Added missing queue_mode
    queue_mode: QueueMode.TOKEN
  },

  // --- IDENTITY ---
  { 
    id: 'id-pan', slug: 'pan-card-apply', name: 'PAN Card Apply', department: 'Income Tax Dept', category: 'Identity Services', 
    description: 'New Permanent Account Number.', price: 220, icon: 'Briefcase', slaDays: 15,
    requiredDocs: ['Aadhaar Card', 'Photo', 'Signature Scan'],
    formFields: [{ id: 'father_name', label: 'Father Name', type: 'text', required: true }],
    is_active: true,
    // Fix: Added missing queue_mode
    queue_mode: QueueMode.TOKEN
  },

  // --- BILLS ---
  { 
    id: 'bill-elec', slug: 'electricity-bill', name: 'Electricity Bill', department: 'Electricity Board', category: 'Bill Payments', 
    description: 'Pay JVVNL/AVVNL/JDVVNL bills.', price: 10, icon: 'Zap', slaDays: 1,
    requiredDocs: ['Current Bill Copy'],
    formFields: [{ id: 'k_number', label: 'K-Number', type: 'text', required: true }],
    is_active: true,
    // Fix: Added missing queue_mode
    queue_mode: QueueMode.TOKEN
  },

  // --- NEW CATEGORIES ---
  { 
    id: 'agri-soil', slug: 'soil-health-card', name: 'Soil Health Card', department: 'Agriculture Dept', category: 'Agriculture Services', 
    description: 'Apply for soil testing and health card.', price: 20, icon: 'Sprout', slaDays: 10,
    requiredDocs: ['Land Record Copy'],
    formFields: [{ id: 'khasra_no', label: 'Khasra No', type: 'text', required: true }],
    is_active: true,
    // Fix: Added missing queue_mode
    queue_mode: QueueMode.TOKEN
  },
  { 
    id: 'trans-license', slug: 'driving-license-help', name: 'Driving License Help', department: 'Transport Dept', category: 'Transport Services', 
    description: 'Form filling for LL or DL.', price: 250, icon: 'Car', slaDays: 10,
    requiredDocs: ['Aadhaar', 'Age Proof', 'Photo'],
    formFields: [{ id: 'dl_type', label: 'License Class (LMV/MCWG)', type: 'text', required: true }],
    is_active: true,
    // Fix: Added missing queue_mode
    queue_mode: QueueMode.HYBRID
  },
  { 
    id: 'welf-pension', slug: 'ssp-pension-apply', name: 'SSP Pension Apply', department: 'Social Justice', category: 'Social Welfare', 
    description: 'Old age/Widow/Disabled pension.', price: 100, icon: 'HeartPulse', slaDays: 30,
    requiredDocs: ['Jan Aadhaar', 'Bank Passbook', 'Income Proof'],
    formFields: [{ id: 'account_no', label: 'Bank Account No', type: 'text', required: true }],
    is_active: true,
    // Fix: Added missing queue_mode
    queue_mode: QueueMode.TOKEN
  },
  { 
    id: 'bank-bc', slug: 'banking-bc-point-help', name: 'Banking BC Point Help', department: 'Banking / Kiosk', category: 'Banking Assistance', 
    description: 'Assistance for mini-bank opening.', price: 500, icon: 'Wallet', slaDays: 30,
    requiredDocs: ['Police Verification', 'Education Proof'],
    formFields: [{ id: 'location', label: 'Proposed Location', type: 'text', required: true }],
    is_active: true,
    // Fix: Added missing queue_mode
    queue_mode: QueueMode.HYBRID
  }
];

export const SERVICE_ICONS: Record<string, any> = {
  FileText: <FileText className="w-6 h-6" />,
  CreditCard: <CreditCard className="w-6 h-6" />,
  UserCheck: <UserCheck className="w-6 h-6" />,
  ClipboardList: <ClipboardList className="w-6 h-6" />,
  Printer: <Printer className="w-6 h-6" />,
  Zap: <Zap className="w-6 h-6" />,
  Droplets: <Droplets className="w-6 h-6" />,
  GraduationCap: <GraduationCap className="w-6 h-6" />,
  Map: <Map className="w-6 h-6" />,
  Briefcase: <Briefcase className="w-6 h-6" />,
  Scan: <Scan className="w-6 h-6" />,
  Landmark: <Landmark className="w-6 h-6" />,
  UserPlus: <UserPlus className="w-6 h-6" />,
  FileSearch: <FileSearch className="w-6 h-6" />,
  HeartPulse: <HeartPulse className="w-6 h-6" />,
  Sprout: <Sprout className="w-6 h-6" />,
  Car: <Car className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  Wallet: <Wallet className="w-6 h-6" />,
  HelpCircle: <HelpCircle className="w-6 h-6" />,
  BookOpen: <BookOpen className="w-6 h-6" />
};