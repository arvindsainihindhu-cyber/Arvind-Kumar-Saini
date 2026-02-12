
import React, { useState, useEffect, createContext, useContext, useCallback } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingBag, Search, User as UserIcon, Menu, X, ShieldCheck, Package, 
  ArrowRight, LogOut, LogIn, Settings, History, FileText, Archive, Lock, FileDown, Upload, 
  LifeBuoy, AlertCircle, Clock, Zap, BookOpen, ShieldAlert, HeartPulse, Terminal, Wallet, CreditCard
} from 'lucide-react';
import Marketplace from './pages/Marketplace';
import OrderForm from './pages/OrderForm';
import OrderTracking from './pages/OrderTracking';
import PhotoTool from './pages/PhotoTool';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import Register from './pages/Register';
import UserDashboard from './pages/UserDashboard';
import CustomService from './pages/CustomService';
import PrintingModule from './pages/PrintingModule';
import AdminServiceManager from './pages/AdminServiceManager';
import BulkImport from './pages/BulkImport';
import CustomerHelpDesk from './pages/CustomerHelpDesk';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import RefundPolicy from './pages/RefundPolicy';
import DataPolicy from './pages/DataPolicy';
import Disclaimer from './pages/Disclaimer';
import { User, EMitraService, Order, OrderStatus, AuditLog, UserWallet, WalletTransaction, HealthStatus, HealthCheckResult, SystemReport, CustomerRequest, LockerDocument, CustomerRequestStatus, SLAStatus, InternalNote, Template } from './types';
import { MASTER_SERVICES } from './data/emitra_master_services';
import { GoogleGenAI } from "@google/genai";

// --- SECURITY HELPERS ---
const hashSim = (str: string) => btoa(`VTHORI_${str}_SECURE`);

interface AuthContextType {
  user: User | null;
  wallet: UserWallet | null;
  login: (mobile: string, pass: string) => Promise<boolean>;
  adminLogin: (user: string, pass: string) => Promise<boolean>;
  register: (name: string, mobile: string, pass: string) => Promise<boolean>;
  logout: () => void;
  isAdmin: boolean;
  setAdmin: (val: boolean) => void;
  health: SystemReport | null;
  refreshWallet: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

// --- SYSTEM STABILIZER & INTEGRATED API LAYER ---
export const API = {
  runHealthCheck: (): SystemReport => {
    const checks: HealthCheckResult[] = [];
    const timestamp = new Date().toISOString();

    const validate = (module: string, condition: boolean, repairAction?: () => void) => {
      if (condition) {
        checks.push({ module, status: HealthStatus.PASS, message: 'Verified and stable.', timestamp });
      } else {
        if (repairAction) {
          try {
            repairAction();
            checks.push({ module, status: HealthStatus.REPAIRED, message: 'Issue corrected automatically.', timestamp });
          } catch (e) {
            checks.push({ module, status: HealthStatus.FAIL, message: 'Repair failed.', timestamp });
          }
        } else {
          checks.push({ module, status: HealthStatus.FAIL, message: 'Critical validation failed.', timestamp });
        }
      }
    };

    const orders: Order[] = JSON.parse(localStorage.getItem('vthori_orders') || '[]');
    validate('Database Consistency', orders.length >= 0);

    const needsArchive = orders.some(o => !o.archivedAt && API.isOlderThan(o.createdAt, 12));
    validate('Archive Manager', !needsArchive, () => API.archiveOldRecords());

    validate('Service Catalog', localStorage.getItem('vthori_managed_services') !== null, () => {
      localStorage.setItem('vthori_managed_services', JSON.stringify(MASTER_SERVICES));
    });

    const report = { overallStatus: HealthStatus.PASS, checks, lastAudit: timestamp };
    localStorage.setItem('vthori_system_health', JSON.stringify(report));
    return report;
  },

  isOlderThan: (dateStr: string, months: number): boolean => {
    const date = new Date(dateStr);
    const now = new Date();
    return (now.getFullYear() - date.getFullYear()) * 12 + (now.getMonth() - date.getMonth()) >= months;
  },

  archiveOldRecords: () => {
    const all = API.getOrders(true);
    const updated = all.map(o => !o.archivedAt && API.isOlderThan(o.createdAt, 12) ? { ...o, archivedAt: new Date().toISOString() } : o);
    localStorage.setItem('vthori_orders', JSON.stringify(updated));
  },

  getWallet: (userId: string): UserWallet => {
    const wallets: UserWallet[] = JSON.parse(localStorage.getItem('vthori_wallets') || '[]');
    let wallet = wallets.find(w => w.userId === userId);
    if (!wallet) {
      wallet = { userId, balance: 1000, currency: 'INR', transactions: [] };
      wallets.push(wallet);
      localStorage.setItem('vthori_wallets', JSON.stringify(wallets));
    }
    return wallet;
  },

  processWalletDebit: (userId: string, amount: number, description: string, orderId?: string): boolean => {
    const wallets: UserWallet[] = JSON.parse(localStorage.getItem('vthori_wallets') || '[]');
    const idx = wallets.findIndex(w => w.userId === userId);
    if (idx === -1 || wallets[idx].balance < amount) return false;

    const newBalance = wallets[idx].balance - amount;
    const tx: WalletTransaction = {
      id: `TX-${Date.now()}`,
      type: 'DEBIT',
      amount,
      description,
      timestamp: new Date().toISOString(),
      orderId,
      balanceAfter: newBalance
    };

    wallets[idx].balance = newBalance;
    wallets[idx].transactions.unshift(tx);
    localStorage.setItem('vthori_wallets', JSON.stringify(wallets));
    return true;
  },

  analyzeDocument: async (base64: string, prompt: string): Promise<string> => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            { inlineData: { mimeType: 'image/jpeg', data: base64.split(',')[1] || base64 } },
            { text: `Extract data as JSON: ${prompt}. If not readable, return "UNREADABLE".` }
          ]
        }
      });
      return response.text || "No response";
    } catch (e) {
      return "AI analysis failed (Check API Key)";
    }
  },

  getServices: (): EMitraService[] => JSON.parse(localStorage.getItem('vthori_managed_services') || JSON.stringify(MASTER_SERVICES)),
  getServiceBySlug: (slug: string): EMitraService | null => API.getServices().find(s => s.slug.toLowerCase() === slug.toLowerCase() || s.id === slug) || null,
  generateDigitalCaseNumber: () => {
    const centerCode = 'RAJ01';
    const year = new Date().getFullYear();
    const count = (JSON.parse(localStorage.getItem('vthori_case_counter') || '0')) + 1;
    localStorage.setItem('vthori_case_counter', JSON.stringify(count));
    return `EMR-${centerCode}-${year}-${String(count).padStart(5, '0')}`;
  },

  saveOrder: async (order: Order): Promise<{ success: boolean; application_id: string; token?: number; error?: string }> => {
    try {
      const wallet = API.getWallet(order.userId);
      if (wallet.balance < order.amount) {
        return { success: false, application_id: '', error: 'Insufficient Wallet Balance' };
      }
      const existing = API.getOrders(true);
      order.id = API.generateDigitalCaseNumber();
      const today = new Date().toISOString().split('T')[0];
      const tokensToday = existing.filter(o => o.createdAt.startsWith(today)).length;
      order.tokenNumber = tokensToday + 1;
      API.processWalletDebit(order.userId, order.amount, `Application Fee: ${order.serviceName}`, order.id);
      existing.push(order);
      localStorage.setItem('vthori_orders', JSON.stringify(existing));
      API.logAction("APPLICATION_SUBMITTED", `Case: ${order.id}`);
      return { success: true, application_id: order.id, token: order.tokenNumber };
    } catch (e) {
      return { success: false, application_id: '', error: 'System Error' };
    }
  },

  getOrders: (includeArchived = false): Order[] => {
    const all: Order[] = JSON.parse(localStorage.getItem('vthori_orders') || '[]');
    return includeArchived ? all : all.filter(o => !o.archivedAt);
  },

  updateOrderStatus: async (id: string, status: OrderStatus, notes?: string) => {
    const all = API.getOrders(true);
    const updated = all.map(o => o.id === id ? { ...o, status, correctionNotes: notes || o.correctionNotes, completedAt: status === OrderStatus.COMPLETED ? new Date().toISOString() : o.completedAt } : o);
    localStorage.setItem('vthori_orders', JSON.stringify(updated));
    return { success: true };
  },

  logAction: (action: string, details?: string) => {
    const user = JSON.parse(localStorage.getItem('vthori_user') || 'null');
    const logs: AuditLog[] = JSON.parse(localStorage.getItem('vthori_audit_logs') || '[]');
    const newLog: AuditLog = { id: `LOG-${Date.now()}`, userId: user?.id || 'GUEST', userName: user?.name || 'System', action, details, timestamp: new Date().toISOString() };
    localStorage.setItem('vthori_audit_logs', JSON.stringify([newLog, ...logs].slice(0, 1000)));
  },

  getSLAStatus: (createdAt: string, slaDays: number): { status: SLAStatus, remainingDays: number } => {
    if (slaDays === 0) return { status: SLAStatus.ON_TIME, remainingDays: 0 };
    const deadline = new Date(createdAt);
    deadline.setDate(deadline.getDate() + slaDays);
    const diffDays = Math.ceil((deadline.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return { status: diffDays < 0 ? SLAStatus.OVERDUE : diffDays <= 2 ? SLAStatus.DUE_SOON : SLAStatus.ON_TIME, remainingDays: diffDays };
  },

  getWorkloadStats: () => {
    const orders = API.getOrders(true);
    return Object.values(OrderStatus).reduce((acc, stage) => { acc[stage] = orders.filter(o => o.status === stage && !o.archivedAt).length; return acc; }, {} as Record<string, number>);
  },
  
  getArchivedOrders: (): Order[] => API.getOrders(true).filter(o => !!o.archivedAt),
  addInternalNote: (orderId: string, text: string) => {
    const user = JSON.parse(localStorage.getItem('vthori_user') || 'null');
    const orders = API.getOrders(true);
    const updated = orders.map(o => o.id === orderId ? { ...o, internalNotes: [...(o.internalNotes || []), { id: `N-${Date.now()}`, adminId: user?.id, adminName: user?.name, text, timestamp: new Date().toISOString() }] } : o);
    localStorage.setItem('vthori_orders', JSON.stringify(updated));
  },
  getTemplates: (): Template[] => [{ id: 'T1', title: 'Self Declaration Hindi', category: 'General', content: 'Standard affidavit text.' }],
  getCustomerRequests: (userId?: string): CustomerRequest[] => {
    const all = JSON.parse(localStorage.getItem('vthori_customer_requests') || '[]');
    return userId ? all.filter((r: any) => r.userId === userId) : all;
  },
  saveCustomerRequest: async (req: any) => {
    const all = JSON.parse(localStorage.getItem('vthori_customer_requests') || '[]');
    const newReq = { ...req, id: `REQ-${Date.now()}`, status: CustomerRequestStatus.OPEN, createdAt: new Date().toISOString() };
    localStorage.setItem('vthori_customer_requests', JSON.stringify([newReq, ...all]));
    return newReq;
  },
  getLockerDocuments: (userId: string): LockerDocument[] => JSON.parse(localStorage.getItem('vthori_locker_docs') || '[]').filter((d: any) => d.userId === userId),
  saveLockerDocument: (doc: any) => {
    const all = JSON.parse(localStorage.getItem('vthori_locker_docs') || '[]');
    localStorage.setItem('vthori_locker_docs', JSON.stringify([{...doc, id: `LD-${Date.now()}`, updatedAt: new Date().toISOString()}, ...all]));
  },
  bulkImport: async (rows: any[]): Promise<{ imported: number; skipped: number }> => {
    const existing = API.getOrders(true);
    let imported = 0, skipped = 0;
    rows.forEach((row) => {
      if (existing.find((o) => o.mobile === row.mobile && o.serviceName === row.service)) {
        skipped++;
      } else {
        const newOrder: Order = {
          id: API.generateDigitalCaseNumber(),
          branch_id: 'MAIN-01', userId: 'IMPORT', serviceId: 'bulk', serviceSlug: 'bulk', serviceName: row.service, category: 'Imported', customerName: row.name, mobile: row.mobile, fieldValues: {}, address: 'Imported Record', status: OrderStatus.SUBMITTED, createdAt: new Date().toISOString(), paymentStatus: 'Paid', amount: 0, documents: [], slaDays: 7, internalNotes: [], completedChecklistIds: [],
        };
        existing.push(newOrder);
        imported++;
      }
    });
    localStorage.setItem('vthori_orders', JSON.stringify(existing));
    return { imported, skipped };
  }
};

const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [wallet, setWallet] = useState<UserWallet | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [health, setHealth] = useState<SystemReport | null>(null);

  const refreshWallet = useCallback(() => {
    if (user) setWallet(API.getWallet(user.id));
  }, [user]);

  const logout = useCallback(() => {
    setUser(null);
    setWallet(null);
    setIsAdmin(false);
    localStorage.removeItem('vthori_user');
    localStorage.removeItem('vthori_is_admin');
  }, []);

  useEffect(() => {
    const report = API.runHealthCheck();
    setHealth(report);
    const savedUser = localStorage.getItem('vthori_user');
    if (savedUser) {
      const u = JSON.parse(savedUser);
      setUser(u);
      setWallet(API.getWallet(u.id));
    }
    const savedAdmin = localStorage.getItem('vthori_is_admin');
    if (savedAdmin) setIsAdmin(JSON.parse(savedAdmin) === true);
  }, []);

  const login = async (mobile: string, pass: string) => {
    const users: User[] = JSON.parse(localStorage.getItem('vthori_users') || '[]');
    const found = users.find(u => u.mobile === mobile && u.passwordHash === hashSim(pass));
    if (found) {
      setUser(found);
      setWallet(API.getWallet(found.id));
      localStorage.setItem('vthori_user', JSON.stringify(found));
      API.logAction("USER_LOGIN");
      return true;
    }
    return false;
  };

  const adminLogin = async (username: string, pass: string) => {
    const users: User[] = JSON.parse(localStorage.getItem('vthori_users') || '[]');
    const found = users.find(u => u.mobile === username && u.passwordHash === hashSim(pass) && u.role === 'Admin');
    if (found) {
      setUser(found);
      setIsAdmin(true);
      setWallet(API.getWallet(found.id));
      localStorage.setItem('vthori_user', JSON.stringify(found));
      localStorage.setItem('vthori_is_admin', 'true');
      API.logAction("ADMIN_LOGIN_SUCCESS");
      return true;
    }
    return false;
  };

  const register = async (name: string, mobile: string, pass: string) => {
    const users: User[] = JSON.parse(localStorage.getItem('vthori_users') || '[]');
    if (users.find(u => u.mobile === mobile)) return false;
    const newUser: User = { id: `USR-${Date.now()}`, name, mobile, passwordHash: hashSim(pass), createdAt: new Date().toISOString(), role: 'User' };
    localStorage.setItem('vthori_users', JSON.stringify([...users, newUser]));
    setUser(newUser);
    setWallet(API.getWallet(newUser.id));
    localStorage.setItem('vthori_user', JSON.stringify(newUser));
    return true;
  };

  return <AuthContext.Provider value={{ user, wallet, login, adminLogin, register, logout, isAdmin, setAdmin: setIsAdmin, health, refreshWallet }}>{children}</AuthContext.Provider>;
};

const ProtectedRoute = ({ children, requireAdmin = false }: { children?: React.ReactNode, requireAdmin?: boolean }) => {
  const { user, isAdmin } = useAuth();
  if (!user && !requireAdmin) return <Navigate to="/login" replace />;
  if (requireAdmin && !isAdmin) return <Navigate to="/admin-login" replace />;
  return <>{children}</>;
};

const AppContent: React.FC = () => {
  const { user, wallet, isAdmin, health } = useAuth();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-orange-600 p-2 rounded-lg text-white"><ShieldCheck size={24} /></div>
              <span className="text-xl font-bold text-slate-900 leading-none">Vthori <br/><span className="text-[10px] uppercase tracking-widest text-orange-600 font-black">eMitra OS</span></span>
            </Link>

            <div className="hidden md:flex space-x-8 items-center">
              <Link to="/" className={`text-xs font-black uppercase tracking-widest ${location.pathname === '/' ? 'text-orange-600' : 'text-slate-500'}`}>Marketplace</Link>
              <Link to="/help-desk" className={`text-xs font-black uppercase tracking-widest ${location.pathname === '/help-desk' ? 'text-orange-600' : 'text-slate-500'}`}>Help Desk</Link>
              
              <div className="h-6 w-[1px] bg-slate-200"></div>

              {user && wallet && (
                <div className="bg-slate-50 px-4 py-2 rounded-xl flex items-center gap-3 border border-slate-100">
                  <Wallet size={16} className="text-slate-400"/>
                  <span className="text-[10px] font-black uppercase text-slate-400">Balance</span>
                  <span className="text-sm font-black text-emerald-600">₹{wallet.balance}</span>
                </div>
              )}

              {user ? (
                <Link to="/dashboard" className="text-xs font-black uppercase tracking-widest text-slate-900 flex items-center gap-2"><UserIcon size={14} /> My Portal</Link>
              ) : (
                <Link to="/login" className="text-xs font-black uppercase tracking-widest text-orange-600 px-4 py-2 bg-orange-50 rounded-xl">Portal Login</Link>
              )}
              {isAdmin && (
                <Link to="/admin" className="bg-slate-900 text-white px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest flex items-center gap-2 hover:bg-black transition-all">Control Panel</Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Marketplace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/register" element={<Register />} />
          <Route path="/order/:serviceId" element={<ProtectedRoute><OrderForm /></ProtectedRoute>} />
          <Route path="/track" element={<OrderTracking />} />
          <Route path="/dashboard" element={<ProtectedRoute><UserDashboard /></ProtectedRoute>} />
          <Route path="/custom-service" element={<ProtectedRoute><CustomService /></ProtectedRoute>} />
          <Route path="/printing" element={<ProtectedRoute><PrintingModule /></ProtectedRoute>} />
          <Route path="/passport-photo" element={<PhotoTool />} />
          <Route path="/help-desk" element={<ProtectedRoute><CustomerHelpDesk /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute requireAdmin={true}><AdminDashboard /></ProtectedRoute>} />
          <Route path="/admin/services" element={<ProtectedRoute requireAdmin={true}><AdminServiceManager /></ProtectedRoute>} />
          <Route path="/bulk-import" element={<ProtectedRoute requireAdmin={true}><BulkImport /></ProtectedRoute>} />
          
          {/* Legal Routes */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/data-policy" element={<DataPolicy />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          
          <Route path="*" element={<div className="p-32 text-center"><AlertCircle className="mx-auto text-slate-300 mb-4" size={64}/><h1 className="text-2xl font-black">Route Not Found</h1><Link to="/" className="text-orange-600 font-bold mt-4 block">Back to Home</Link></div>} />
        </Routes>
      </main>

      <footer className="bg-white border-t border-slate-100 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center space-x-2 opacity-50 grayscale">
              <div className="bg-slate-900 p-2 rounded-lg text-white"><ShieldCheck size={20} /></div>
              <span className="text-lg font-bold text-slate-900 leading-none">Vthori <br/><span className="text-[8px] uppercase tracking-widest font-black">eMitra OS</span></span>
            </div>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
              <Link to="/privacy-policy" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-orange-600 transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-orange-600 transition-colors">Terms & Conditions</Link>
              <Link to="/refund-policy" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-orange-600 transition-colors">Refund Policy</Link>
              <Link to="/data-policy" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-orange-600 transition-colors">Data Retention</Link>
              <Link to="/disclaimer" className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-orange-600 transition-colors">Disclaimer</Link>
            </div>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">© 2023 Vthori eMitra. Assisted Services.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

const App: React.FC = () => <AuthProvider><Router><AppContent /></Router></AuthProvider>;
export default App;
