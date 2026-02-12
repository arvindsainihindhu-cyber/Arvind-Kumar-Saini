
export enum OrderStatus {
  SUBMITTED = 'Submitted',
  VERIFIED = 'Verified',
  SENT_TO_DEPT = 'Sent to Department',
  APPROVED = 'Approved',
  CORRECTION_REQUIRED = 'Correction Required',
  READY_TO_DELIVER = 'Ready to Deliver',
  DELIVERED = 'Delivered',
  REJECTED = 'Rejected',
  COMPLETED = 'Completed',
  PROCESSING = 'Processing'
}

export enum QueueMode {
  TOKEN = 'TOKEN',
  APPOINTMENT = 'APPOINTMENT',
  HYBRID = 'HYBRID'
}

export enum SLAStatus {
  ON_TIME = 'On Time',
  DUE_SOON = 'Due Soon',
  OVERDUE = 'Overdue'
}

export enum HealthStatus {
  PASS = 'PASS',
  FAIL = 'FAIL',
  REPAIRED = 'REPAIRED'
}

export interface WalletTransaction {
  id: string;
  type: 'CREDIT' | 'DEBIT';
  amount: number;
  description: string;
  timestamp: string;
  orderId?: string;
  balanceAfter: number;
}

export interface UserWallet {
  userId: string;
  balance: number;
  currency: string;
  transactions: WalletTransaction[];
}

export interface HealthCheckResult {
  module: string;
  status: HealthStatus;
  message: string;
  timestamp: string;
}

export interface SystemReport {
  overallStatus: HealthStatus;
  checks: HealthCheckResult[];
  lastAudit: string;
}

export enum CustomerRequestStatus {
  OPEN = 'Open',
  IN_PROGRESS = 'In Progress',
  DONE = 'Done',
  CANCELLED = 'Cancelled'
}

export interface InternalNote {
  id: string;
  adminId: string;
  adminName: string;
  text: string;
  timestamp: string;
}

export interface ServiceChecklistItem {
  id: string;
  label: string;
  isMandatory: boolean;
}

export interface KnowledgeAssist {
  instructions: string[];
  departmentLink?: string;
  commonErrors: string[];
}

export interface Template {
  id: string;
  title: string;
  category: string;
  content: string;
}

export interface CustomerRequest {
  id: string;
  userId: string;
  userName: string;
  mobile: string;
  serviceType: string;
  description: string;
  status: CustomerRequestStatus;
  createdAt: string;
  attachment?: {
    fileName: string;
    url: string;
  };
  adminNotes?: string;
}

export interface LockerDocument {
  id: string;
  userId: string;
  docType: 'Aadhaar' | 'PAN' | 'Photo' | 'Signature' | 'Other';
  fileName: string;
  url: string;
  updatedAt: string;
  aiVerified?: boolean;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  details?: string;
  timestamp: string;
}

export interface DispatchEntry {
  id: string;
  orderId: string;
  dispatchNo: string;
  sentDate: string;
  department: string;
  status: string;
}

export interface MonthlyClosing {
  id: string;
  month: number;
  year: number;
  closedAt: string;
  totalApplications: number;
  totalRevenue: number;
  stats: {
    serviceCounts: Record<string, number>;
    operatorActivity: Record<string, number>;
  };
}

export interface AdminSettings {
  archivePeriodMonths: number;
  kioskName: string;
  autoLockOnPrint: boolean;
}

export interface EMitraService {
  id: string;
  slug: string;
  name: string;
  department: string;
  category: string;
  description: string;
  price: number;
  icon: string;
  requiredDocs: string[];
  optionalDocs?: string[];
  formFields: FormField[];
  slaDays: number;
  queue_mode: QueueMode;
  is_custom?: boolean;
  is_active?: boolean;
  checklist?: ServiceChecklistItem[];
  knowledgeBase?: KnowledgeAssist;
}

export interface Order {
  id: string;
  branch_id: string;
  userId: string;
  serviceId: string;
  serviceSlug: string; 
  serviceName: string;
  category: string;
  customerName: string;
  mobile: string;
  fieldValues: Record<string, string>;
  address: string;
  status: OrderStatus;
  createdAt: string;
  completedAt?: string;
  documents: OrderDocument[];
  paymentStatus: 'Paid' | 'Pending';
  amount: number;
  correctionNotes?: string;
  verificationChecklist?: Record<string, boolean>;
  slaDays: number;
  isCustomService?: boolean;
  printingParams?: PrintingParams;
  appointment?: {
    date: string;
    time: string;
  };
  tokenNumber?: number;
  dispatchId?: string;
  isLocked?: boolean;
  archivedAt?: string;
  closedMonthId?: string;
  assignedOperatorId?: string;
  assignedOperatorName?: string;
  internalNotes: InternalNote[];
  completedChecklistIds: string[];
}

export interface User {
  id: string;
  name: string;
  mobile: string;
  passwordHash: string;
  createdAt: string;
  role?: 'Admin' | 'Operator' | 'User';
}

export type FieldType = 'text' | 'number' | 'date' | 'email' | 'tel';

export interface FormField {
  id: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required: boolean;
}

export interface OrderDocument {
  fieldName: string;
  fileName: string;
  fileType: string;
  url: string; 
  isVerified?: boolean;
  aiAnalysis?: string;
}

export interface PrintingParams {
  serviceType: string;
  pageSize: string;
  isColor: boolean;
  isDoubleSide: boolean;
  copies: number;
  pageRange: string;
  totalPagesPerCopy: number;
  bindingType?: string;
}
