
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { HashRouter, Routes, Route, Link, useNavigate, useLocation, Navigate, useParams } from 'react-router-dom';
import { 
  ShoppingBag, 
  Menu as MenuIcon, 
  X, 
  ArrowLeft, 
  Coffee, 
  Clock, 
  CheckCircle, 
  LayoutDashboard, 
  ClipboardList, 
  Settings,
  Plus,
  Trash2,
  ChevronRight,
  TrendingUp,
  History,
  AlertCircle,
  UserCheck,
  Smartphone,
  HelpCircle,
  Eye,
  Lock,
  Edit,
  Save,
  Image as ImageIcon,
  Upload,
  Camera,
  Store,
  CreditCard
} from 'lucide-react';
import { INITIAL_MENU } from './constants';
import { 
  MenuItem, 
  CartItem, 
  Order, 
  Category, 
  OrderStatus, 
  Temperature, 
  Sweetness 
} from './types';

// --- Types ---
interface StoreSettings {
  storeName: string;
  promptPayNumber: string;
  accountName: string;
  qrCodeImage: string | null;
}

const DEFAULT_SETTINGS: StoreSettings = {
  storeName: 'CHAMAITAI COFFEE',
  promptPayNumber: '08X-XXX-XXXX',
  accountName: 'บจก. ชไมไทย คอฟฟี่',
  qrCodeImage: null
};

// --- Sub-components ---

const Navbar = ({ cartCount, onOpenCart }: { cartCount: number, onOpenCart: () => void }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <nav className="sticky top-0 z-40 bg-[#FDF5E6]/80 backdrop-blur-md border-b border-[#8B5E3C]/10 px-4 py-3 flex items-center justify-between">
      <Link to="/" className="flex items-center space-x-2">
        <div className="w-10 h-10 bg-[#8B5E3C] rounded-full flex items-center justify-center shadow-sm">
          <Coffee className="text-white w-6 h-6" />
        </div>
        <div className="flex flex-col">
          <span className="font-serif text-lg font-bold text-[#4A2C2A] leading-tight">CHAMAITAI</span>
          <span className="text-[10px] uppercase tracking-widest text-[#8B5E3C] font-bold">Coffee</span>
        </div>
      </Link>

      {!isAdmin && (
        <button 
          onClick={onOpenCart}
          className="relative p-2 bg-white rounded-full shadow-sm border border-[#8B5E3C]/10"
        >
          <ShoppingBag className="w-6 h-6 text-[#8B5E3C]" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#2D5A27] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
              {cartCount}
            </span>
          )}
        </button>
      )}
      
      {isAdmin && (
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 text-xs font-bold text-[#2D5A27] bg-[#2D5A27]/10 px-3 py-1.5 rounded-full border border-[#2D5A27]/20">
            <UserCheck className="w-3 h-3" /> STAFF ACCESS
          </div>
          <Link to="/" className="p-2 bg-white rounded-full border border-gray-200 hover:bg-gray-50 transition-colors shadow-sm"><X className="w-4 h-4" /></Link>
        </div>
      )}
    </nav>
  );
};

const CartSidebar = ({ 
  isOpen, 
  onClose, 
  cart, 
  updateQuantity, 
  removeFromCart,
  total 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  cart: CartItem[]; 
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  total: number;
}) => {
  const navigate = useNavigate();

  return (
    <>
      <div 
        className={`fixed inset-0 bg-black/40 transition-opacity z-50 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-4 border-b flex items-center justify-between bg-[#FDF5E6]">
            <h2 className="text-xl font-bold text-[#4A2C2A] flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" /> ตะกร้าสินค้า
            </h2>
            <button onClick={onClose} className="p-1 hover:bg-black/5 rounded-full"><X className="w-6 h-6" /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-400">
                <Coffee className="w-12 h-12 mb-2 opacity-20" />
                <p>ยังไม่มีสินค้าในตะกร้า</p>
              </div>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex gap-3 bg-[#FDF5E6]/50 p-3 rounded-xl">
                  <img src={item.image} className="w-16 h-16 rounded-lg object-cover" alt={item.name} />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h4 className="font-bold text-[#4A2C2A]">{item.name}</h4>
                      <button onClick={() => removeFromCart(item.id)}><Trash2 className="w-4 h-4 text-red-400" /></button>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">
                      {item.temperature} • {item.sweetness} {item.extraShot ? '• Extra Shot' : ''}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#8B5E3C]">฿{item.price * item.quantity}</span>
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                        <button onClick={() => updateQuantity(item.id, -1)} className="px-2 py-1 hover:bg-gray-100">-</button>
                        <span className="px-3 text-sm font-medium">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="px-2 py-1 hover:bg-gray-100">+</button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-6 border-t bg-[#FDF5E6]">
            <div className="flex justify-between items-center mb-6">
              <span className="text-gray-600 font-medium">ยอดรวมทั้งหมด</span>
              <span className="text-2xl font-bold text-[#8B5E3C]">฿{total}</span>
            </div>
            <button 
              disabled={cart.length === 0}
              onClick={() => {
                onClose();
                navigate('/checkout');
              }}
              className="w-full bg-[#8B5E3C] text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-[#8B5E3C]/20 hover:bg-[#724D31] active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100"
            >
              สั่งสินค้าเลย
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// --- Pages ---

const Home = ({ orders, menuItems }: { orders: Order[], menuItems: MenuItem[] }) => {
  const lastOrder = orders.length > 0 ? orders[orders.length - 1] : null;

  return (
    <div className="flex flex-col">
      <header className="relative h-[65vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1200&auto=format&fit=crop" 
          className="absolute inset-0 w-full h-full object-cover brightness-75 scale-105"
          alt="Cafe background"
        />
        <div className="relative z-10 text-center px-6">
          <h1 className="font-serif text-5xl md:text-7xl text-white mb-4 drop-shadow-xl">CHAMAITAI</h1>
          <p className="text-xl text-white/95 font-light mb-10 italic">“กาแฟหอม อุ่นใจ ในทุกแก้ว”</p>
          <Link 
            to="/menu"
            className="inline-flex items-center gap-3 bg-[#8B5E3C] text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-[#2D5A27] transition-all shadow-2xl active:scale-95 hover:shadow-[#8B5E3C]/40"
          >
            ☕ เริ่มสั่งอาหาร
          </Link>
        </div>
      </header>

      {lastOrder && (
        <section className="px-4 -mt-10 mb-10 relative z-20">
          <Link to={`/order-success/${lastOrder.id}`} className="max-w-md mx-auto bg-white p-4 rounded-3xl shadow-xl flex items-center gap-4 border border-[#8B5E3C]/10 animate-fade-in group hover:border-[#8B5E3C]/30 transition-all">
            <div className="w-12 h-12 bg-[#2D5A27]/10 rounded-2xl flex items-center justify-center group-hover:bg-[#2D5A27]/20 transition-colors"><Clock className="text-[#2D5A27] w-6 h-6" /></div>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">ออเดอร์ล่าสุดของคุณ</p>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-[#4A2C2A]">{lastOrder.id}</h4>
                <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded text-[10px] font-bold">{lastOrder.status}</span>
              </div>
            </div>
            <ChevronRight className="text-gray-300 group-hover:text-[#8B5E3C] transition-colors" />
          </Link>
        </section>
      )}

      <section className="px-4 py-12 max-w-4xl mx-auto w-full">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-[#4A2C2A] border-l-4 border-[#8B5E3C] pl-3">เมนูยอดนิยม (Best Sellers)</h2>
          <Link to="/menu" className="text-[#8B5E3C] text-sm font-bold flex items-center gap-1 hover:underline">ดูทั้งหมด <ChevronRight className="w-4 h-4" /></Link>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {menuItems.filter(i => i.available).slice(0, 4).map((item) => (
            <Link key={item.id} to={`/menu`} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#8B5E3C]/5 group">
              <div className="relative aspect-square">
                <img src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={item.name} />
                <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-[10px] font-bold text-[#8B5E3C]">฿{item.price}</div>
              </div>
              <div className="p-3">
                <h3 className="font-bold text-[#4A2C2A] text-sm truncate">{item.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer className="bg-[#4A2C2A] text-[#FDF5E6]/80 p-10 text-center text-sm border-t border-white/5">
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center"><Coffee className="text-white w-6 h-6" /></div>
        </div>
        <p className="mb-2 font-bold text-white">CHAMAITAI COFFEE</p>
        <p className="mb-2 opacity-60 italic">"กาแฟหอม อุ่นใจ ในทุกแก้ว"</p>
        <p className="mb-4 opacity-60">เปิดทุกวัน: 08:00 - 18:00 น.</p>
        
        <div className="pt-8 border-t border-white/10 flex flex-col items-center gap-4">
          <Link to="/admin/login" className="inline-flex items-center gap-2 bg-white/5 text-white/90 hover:bg-[#8B5E3C] hover:text-white transition-all py-3 px-6 rounded-2xl border border-white/10 shadow-lg font-bold">
            <Lock className="w-5 h-5" /> Staff Login
          </Link>
          <div className="flex gap-4 opacity-40">
            <Smartphone className="w-5 h-5" />
            <span>08X-XXX-XXXX</span>
          </div>
          <p className="text-[10px] text-white/20 uppercase tracking-[0.2em] mt-4">© 2024 Chamaitai Coffee. Admin Protected Area.</p>
        </div>
      </footer>
    </div>
  );
};

const AdminLogin = ({ onLogin }: { onLogin: () => void }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234') { // รหัสผ่านตั้งค่าเริ่มต้น
      onLogin();
      navigate('/admin');
    } else {
      setError(true);
      setPin('');
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-w-sm bg-white p-10 rounded-[40px] shadow-2xl border border-gray-100 text-center space-y-8 animate-fade-in">
        <div className="w-20 h-20 bg-[#4A2C2A]/5 rounded-[32px] flex items-center justify-center mx-auto">
          <Lock className="w-10 h-10 text-[#4A2C2A]" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-[#4A2C2A]">Staff Access Only</h2>
          <p className="text-gray-400 text-sm mt-1">กรุณาระบุรหัสผ่านเพื่อเข้าสู่ระบบหลังบ้าน</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <input 
            type="password" 
            autoFocus
            maxLength={4}
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            placeholder="PIN (4 หลัก)"
            className={`w-full text-center text-3xl font-black tracking-[1em] py-5 bg-gray-50 border-2 rounded-3xl outline-none transition-all ${error ? 'border-red-400 bg-red-50 text-red-500' : 'border-gray-100 focus:border-[#8B5E3C] text-[#4A2C2A]'}`}
          />
          {error && <p className="text-red-500 text-xs font-bold animate-shake">รหัสผ่านไม่ถูกต้อง ลองใหม่ีกครั้ง</p>}
          <button 
            type="submit"
            className="w-full bg-[#4A2C2A] text-white py-5 rounded-2xl font-black shadow-xl shadow-[#4A2C2A]/20 active:scale-95 transition-all"
          >
            เข้าสู่ระบบ
          </button>
        </form>
        
        <Link to="/" className="block text-gray-400 text-xs font-bold hover:text-[#8B5E3C] transition-colors">กลับหน้าหลัก (ลูกค้า)</Link>
      </div>
    </div>
  );
};

// --- Admin Components ---

const AdminLayout = ({ children, isAuthorized }: { children: React.ReactNode, isAuthorized: boolean }) => {
  if (!isAuthorized) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <aside className="hidden md:flex w-72 bg-white border-r flex-col fixed inset-y-0 shadow-lg z-50">
        <div className="p-8 border-b flex items-center gap-4 bg-[#FDF5E6]/30">
          <div className="w-10 h-10 bg-[#4A2C2A] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-[#4A2C2A]/20"><Coffee className="w-6 h-6" /></div>
          <div>
            <span className="block font-black text-[#4A2C2A] leading-tight text-lg">CHAMAITAI</span>
            <span className="text-[10px] font-bold text-[#8B5E3C] uppercase tracking-[0.2em]">Coffee Staff</span>
          </div>
        </div>
        <nav className="flex-1 p-6 space-y-2">
          <Link to="/admin" className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-[#8B5E3C]/10 hover:text-[#8B5E3C] transition-all text-gray-400 font-bold"><LayoutDashboard className="w-5 h-5" /> ภาพรวมร้าน</Link>
          <Link to="/admin/orders" className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-[#8B5E3C]/10 hover:text-[#8B5E3C] transition-all text-gray-400 font-bold"><ClipboardList className="w-5 h-5" /> รายการสั่งซื้อ</Link>
          <Link to="/admin/menu" className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-[#8B5E3C]/10 hover:text-[#8B5E3C] transition-all text-gray-400 font-bold"><MenuIcon className="w-5 h-5" /> จัดการเมนู</Link>
          <Link to="/admin/settings" className="flex items-center gap-3 px-5 py-4 rounded-2xl hover:bg-[#8B5E3C]/10 hover:text-[#8B5E3C] transition-all text-gray-400 font-bold"><Settings className="w-5 h-5" /> ตั้งค่าร้าน</Link>
        </nav>
        <div className="p-6 border-t">
          <Link to="/" className="flex items-center gap-3 px-5 py-4 rounded-2xl text-red-500 hover:bg-red-50 transition-all font-bold text-sm"><X className="w-5 h-5" /> กลับหน้าบ้าน</Link>
        </div>
      </aside>

      <main className="flex-1 md:ml-72 bg-gray-50 min-h-screen">
        {children}
      </main>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t flex items-center justify-around p-3 z-50 rounded-t-[32px] shadow-2xl">
        <Link to="/admin" className="flex flex-col items-center gap-1 p-2 text-[#8B5E3C]"><LayoutDashboard className="w-6 h-6" /><span className="text-[10px] font-black uppercase">Dashboard</span></Link>
        <Link to="/admin/orders" className="flex flex-col items-center gap-1 p-2 text-gray-300"><ClipboardList className="w-6 h-6" /><span className="text-[10px] font-black uppercase">Orders</span></Link>
        <Link to="/admin/menu" className="flex flex-col items-center gap-1 p-2 text-gray-300"><MenuIcon className="w-6 h-6" /><span className="text-[10px] font-black uppercase">Menu</span></Link>
        <Link to="/admin/settings" className="flex flex-col items-center gap-1 p-2 text-gray-300"><Settings className="w-6 h-6" /><span className="text-[10px] font-black uppercase">Setup</span></Link>
      </div>
    </div>
  );
};

const AdminDashboard = ({ orders }: { orders: Order[] }) => {
  const [showGuide, setShowGuide] = useState(false);
  
  const stats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const todayOrders = orders.filter(o => o.createdAt.startsWith(today));
    const totalSales = orders.reduce((sum, o) => (o.status === OrderStatus.COMPLETED || o.status === OrderStatus.PAID || o.status === OrderStatus.READY) ? sum + o.total : sum, 0);
    const pendingCount = orders.filter(o => o.status === OrderStatus.PENDING).length;

    return { todayCount: todayOrders.length, totalSales, pendingCount };
  }, [orders]);

  return (
    <div className="p-8 pb-32 space-y-8 animate-fade-in">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-[#4A2C2A] mb-1">ภาพรวมของร้าน</h1>
          <p className="text-gray-400 text-sm">ข้อมูลอัปเดตแบบเรียลไทม์ {new Date().toLocaleDateString('th-TH')}</p>
        </div>
        <button 
          onClick={() => setShowGuide(true)}
          className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-xl font-bold text-sm hover:bg-blue-100 transition-colors"
        >
          <HelpCircle className="w-5 h-5" /> วิธีใช้งานหลังบ้าน
        </button>
      </header>

      {/* Admin Quick Guide Modal */}
      {showGuide && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowGuide(false)} />
          <div className="relative w-full max-w-lg bg-white rounded-[40px] p-10 shadow-2xl animate-fade-in">
            <h2 className="text-2xl font-black text-[#4A2C2A] mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-2xl flex items-center justify-center"><HelpCircle className="text-blue-600" /></div>
              คู่มือการใช้ระบบหลังบ้าน
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold shrink-0">1</div>
                <p className="text-gray-600 text-sm">ดู <b>"รายการสั่งซื้อ"</b> เมื่อมีออเดอร์ใหม่เข้ามา (สถานะจะเป็นสีเหลือง <span className="text-yellow-600 font-bold">Pending</span>)</p>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold shrink-0">2</div>
                <p className="text-gray-600 text-sm">คลิก <b>"จัดการออเดอร์"</b> เพื่อดู <b>รูปสลิป</b> ที่ลูกค้าแนบมา และตรวจสอบยอดโอนใน App ธนาคารของคุณ</p>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold shrink-0">3</div>
                <p className="text-gray-600 text-sm">หากยอดถูกต้อง ให้เลือกสถานะ <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold">Paid</span> เพื่อยืนยันว่าได้รับเงินแล้ว</p>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold shrink-0">4</div>
                <p className="text-gray-600 text-sm">เปลี่ยนเป็นสถานะ <span className="bg-green-100 text-green-700 px-2 py-0.5 rounded font-bold">Ready</span> เมื่อทำเสร็จ เพื่อให้ลูกค้ามามารับ</p>
              </div>
            </div>
            <button 
              onClick={() => setShowGuide(false)}
              className="w-full mt-10 bg-[#4A2C2A] text-white py-4 rounded-2xl font-black shadow-lg"
            >
              เข้าใจแล้ว เริ่มใช้งานเลย
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 group hover:shadow-lg transition-all">
          <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 text-orange-600 group-hover:scale-110 transition-transform"><History className="w-7 h-7" /></div>
          <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-1">ออเดอร์วันนี้</p>
          <h3 className="text-4xl font-black text-[#4A2C2A]">{stats.todayCount} <span className="text-sm font-bold text-gray-300">รายการ</span></h3>
        </div>
        <div className="bg-[#4A2C2A] p-8 rounded-[32px] shadow-2xl text-white group hover:scale-[1.02] transition-all">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-[#FDF5E6]"><TrendingUp className="w-7 h-7" /></div>
          <p className="text-white/40 text-xs font-black uppercase tracking-widest mb-1">ยอดขายรวม</p>
          <h3 className="text-4xl font-black">฿{stats.totalSales}</h3>
        </div>
        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 group hover:shadow-lg transition-all">
          <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-6 text-red-600 group-hover:animate-pulse"><AlertCircle className="w-7 h-7" /></div>
          <p className="text-gray-400 text-xs font-black uppercase tracking-widest mb-1">รอตรวจสลิป</p>
          <h3 className="text-4xl font-black text-[#4A2C2A]">{stats.pendingCount} <span className="text-sm font-bold text-gray-300">ออเดอร์</span></h3>
        </div>
      </div>

      <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-[#4A2C2A] flex items-center gap-3"><Clock className="w-6 h-6 text-[#8B5E3C]" /> ออเดอร์ล่าสุด</h3>
          <Link to="/admin/orders" className="text-[#8B5E3C] text-sm font-bold hover:underline">ดูออเดอร์ทั้งหมด</Link>
        </div>
        
        <div className="space-y-4">
          {orders.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-[32px] border-2 border-dashed border-gray-100">
               <Coffee className="w-12 h-12 text-gray-200 mx-auto mb-4" />
               <p className="text-gray-400 font-bold">ยังไม่มีออเดอร์เข้ามาในขณะนี้</p>
            </div>
          ) : (
            orders.slice().reverse().slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-[24px] hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-gray-100 group">
                <div className="flex items-center gap-5">
                   <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center font-black text-[#8B5E3C] text-xs">#{order.id.split('-').pop()}</div>
                   <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-black text-[#4A2C2A]">{order.customerName}</span>
                        <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">• {order.phone}</span>
                      </div>
                      <div className="text-xs text-gray-500 font-medium">฿{order.total} • {order.items.length} รายการ • {new Date(order.createdAt).toLocaleTimeString()}</div>
                   </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className={`text-[10px] font-black uppercase px-4 py-2 rounded-full shadow-sm ${
                    order.status === OrderStatus.PENDING ? 'bg-yellow-400 text-white' : 
                    order.status === OrderStatus.COMPLETED ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'
                  }`}>
                    {order.status}
                  </div>
                  <ChevronRight className="text-gray-200 group-hover:text-[#8B5E3C] transition-colors" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

const AdminOrders = ({ orders, updateOrderStatus }: { orders: Order[], updateOrderStatus: (id: string, status: OrderStatus) => void }) => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  return (
    <div className="p-8 pb-32 animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-[#4A2C2A]">การจัดการออเดอร์</h1>
        <p className="text-gray-400 text-sm">ตรวจสอบความถูกต้องของสลิปและปรับเปลี่ยนสถานะการจัดทำ</p>
      </header>

      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 border-b border-gray-100">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">OrderID</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">ลูกค้า</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">ยอดรวม</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">สถานะ</th>
                <th className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">การจัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.slice().reverse().map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-8 py-6 font-black text-[#8B5E3C]">{order.id}</td>
                  <td className="px-8 py-6">
                    <div className="font-black text-[#4A2C2A]">{order.customerName}</div>
                    <div className="text-[10px] font-bold text-gray-400">{order.phone}</div>
                  </td>
                  <td className="px-8 py-6 font-black text-[#4A2C2A]">฿{order.total}</td>
                  <td className="px-8 py-6">
                    <span className={`text-[9px] font-black uppercase px-3 py-1.5 rounded-full shadow-sm ${
                      order.status === OrderStatus.PENDING ? 'bg-yellow-100 text-yellow-700' :
                      order.status === OrderStatus.PAID ? 'bg-blue-100 text-blue-700' :
                      order.status === OrderStatus.READY ? 'bg-green-100 text-green-700' :
                      order.status === OrderStatus.COMPLETED ? 'bg-gray-800 text-white' :
                      'bg-gray-100 text-gray-400'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <button 
                      onClick={() => setSelectedOrder(order)}
                      className="bg-white border border-gray-200 text-[#4A2C2A] px-4 py-2 rounded-xl text-xs font-black shadow-sm group-hover:bg-[#8B5E3C] group-hover:text-white transition-all flex items-center gap-2"
                    >
                      <Eye className="w-3 h-3" /> ตรวจสอบสลิป
                    </button>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-gray-300 font-bold italic">ยังไม่มีข้อมูลออเดอร์ในระบบ</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setSelectedOrder(null)} />
          <div className="relative w-full max-w-4xl bg-white rounded-[40px] overflow-hidden animate-fade-in flex flex-col md:flex-row max-h-[90vh] shadow-2xl">
            <div className="flex-1 overflow-y-auto p-10 space-y-8">
              <header className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-black text-[#8B5E3C] uppercase tracking-widest">การจัดการออเดอร์</span>
                  <h2 className="text-3xl font-black text-[#4A2C2A]">{selectedOrder.id}</h2>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="p-3 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors"><X className="w-6 h-6 text-gray-400" /></button>
              </header>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-8">
                  <div className="bg-gray-50 p-6 rounded-[24px] space-y-4">
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-200 pb-3">ข้อมูลลูกค้า</h4>
                    <div className="space-y-1">
                      <p className="font-black text-[#4A2C2A] text-lg">{selectedOrder.customerName}</p>
                      <p className="text-gray-500 font-bold flex items-center gap-2"><Smartphone className="w-4 h-4" /> {selectedOrder.phone}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-200 pb-3">รายการที่สั่ง</h4>
                    <div className="space-y-3">
                      {selectedOrder.items.map(item => (
                        <div key={item.id} className="flex gap-4 items-center">
                          <img src={item.image} className="w-12 h-12 rounded-xl object-cover shadow-sm" alt="" />
                          <div className="flex-1">
                            <p className="text-sm font-black text-[#4A2C2A] leading-tight">{item.quantity}x {item.name}</p>
                            <p className="text-[10px] text-gray-400 italic font-medium">{item.temperature} • หวาน {item.sweetness} {item.extraShot ? '+ Extra' : ''}</p>
                          </div>
                          <span className="font-black text-[#4A2C2A]">฿{item.price * item.quantity}</span>
                        </div>
                      ))}
                      <div className="pt-4 border-t-2 border-dashed flex justify-between items-center mt-4">
                        <span className="font-black text-gray-400">ยอดรวมทั้งหมด</span>
                        <span className="text-3xl font-black text-[#8B5E3C]">฿{selectedOrder.total}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-200 pb-3">ปรับสถานะออเดอร์</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {Object.values(OrderStatus).map((status) => (
                        <button 
                          key={status}
                          onClick={() => {
                            updateOrderStatus(selectedOrder.id, status);
                            setSelectedOrder(null);
                          }}
                          className={`text-[10px] py-4 rounded-2xl border-2 font-black transition-all ${selectedOrder.status === status ? 'bg-[#4A2C2A] border-[#4A2C2A] text-white shadow-lg' : 'border-gray-100 text-gray-400 hover:border-gray-200'}`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:w-96 bg-[#FDF5E6] p-10 flex flex-col space-y-6 border-l border-gray-100">
               <h4 className="text-[10px] font-black text-[#8B5E3C] uppercase tracking-widest border-b border-[#8B5E3C]/10 pb-3">หลักฐานการโอน</h4>
               <div className="flex-1 relative group cursor-zoom-in">
                  <img src={selectedOrder.paymentSlip} className="w-full rounded-[32px] shadow-2xl shadow-[#8B5E3C]/20 border-4 border-white" alt="Slip" />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-[32px]">
                     <span className="bg-white text-black px-4 py-2 rounded-full font-bold text-xs shadow-xl">คลิกเพื่อดูรูปขยาย</span>
                  </div>
               </div>
               <a href={selectedOrder.paymentSlip} download={`slip-${selectedOrder.id}.png`} className="w-full bg-white text-[#4A2C2A] py-4 rounded-2xl font-black text-center shadow-lg hover:bg-gray-50 transition-colors">ดาวน์โหลดรูปสลิป</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Menu = ({ onAddToCart, menuItems }: { onAddToCart: (item: CartItem) => void, menuItems: MenuItem[] }) => {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'ALL'>('ALL');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  
  // Customization state
  const [temp, setTemp] = useState<Temperature | undefined>(undefined);
  const [sweet, setSweet] = useState<Sweetness | undefined>(undefined);
  const [extraShot, setExtraShot] = useState(false);

  const filteredMenu = selectedCategory === 'ALL' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const handleOpenDetail = (item: MenuItem) => {
    if (!item.available) return;
    setSelectedItem(item);
    setTemp(item.options?.temperatures?.[0]);
    setSweet(item.options?.sweetnessLevels?.[0]);
    setExtraShot(false);
  };

  const handleAddToCart = () => {
    if (!selectedItem) return;
    
    const cartItem: CartItem = {
      id: Math.random().toString(36).substr(2, 9),
      menuItemId: selectedItem.id,
      name: selectedItem.name,
      price: selectedItem.price + (extraShot ? (selectedItem.options?.extraShotPrice || 0) : 0),
      quantity: 1,
      temperature: temp,
      sweetness: sweet,
      extraShot: extraShot,
      image: selectedItem.image
    };

    onAddToCart(cartItem);
    setSelectedItem(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 pb-32">
      <div className="flex gap-2 overflow-x-auto pb-6 scrollbar-hide">
        {['ALL', ...Object.values(Category)].map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat as any)}
            className={`px-6 py-2.5 rounded-full font-bold text-sm whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-[#8B5E3C] text-white shadow-lg' : 'bg-white text-gray-400 border border-gray-100 hover:border-[#8B5E3C]/30'}`}
          >
            {cat === 'ALL' ? 'ทั้งหมด' : cat === Category.COFFEE ? '☕ กาแฟ' : '🍪 ขนม'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {filteredMenu.map(item => (
          <div 
            key={item.id} 
            className={`bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100 flex p-3 gap-4 group hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer ${!item.available ? 'opacity-60 grayscale' : ''}`}
            onClick={() => handleOpenDetail(item)}
          >
            <div className="w-28 h-28 shrink-0 overflow-hidden rounded-2xl relative">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              {!item.available && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold uppercase tracking-widest">หมด (Sold Out)</span>
                </div>
              )}
            </div>
            <div className="flex-1 flex flex-col justify-between py-1">
              <div>
                <h3 className="font-bold text-[#4A2C2A] text-lg mb-1">{item.name}</h3>
                <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{item.description}</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-black text-[#8B5E3C] text-lg">฿{item.price}</span>
                <button 
                  disabled={!item.available}
                  className={`bg-[#8B5E3C]/10 text-[#8B5E3C] p-2 rounded-xl group-hover:bg-[#8B5E3C] group-hover:text-white transition-all ${!item.available ? 'opacity-0' : ''}`}
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedItem(null)} />
          <div className="relative w-full max-w-lg bg-white rounded-t-[40px] sm:rounded-[40px] overflow-hidden animate-slide-up flex flex-col max-h-[90vh]">
            <img src={selectedItem.image} className="w-full h-64 object-cover" alt="" />
            <button onClick={() => setSelectedItem(null)} className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white p-2 rounded-full hover:bg-white/40 transition-all"><X className="w-6 h-6" /></button>
            
            <div className="p-8 space-y-8 overflow-y-auto">
              <div>
                <h2 className="text-3xl font-black text-[#4A2C2A]">{selectedItem.name}</h2>
                <p className="text-gray-400 mt-2 text-sm">{selectedItem.description}</p>
              </div>

              {selectedItem.options?.temperatures && (
                <div className="space-y-3">
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Temperature</h4>
                  <div className="flex gap-3">
                    {selectedItem.options.temperatures.map(t => (
                      <button 
                        key={t}
                        onClick={() => setTemp(t)}
                        className={`flex-1 py-3 rounded-2xl font-bold transition-all border-2 ${temp === t ? 'bg-[#8B5E3C] border-[#8B5E3C] text-white shadow-lg shadow-[#8B5E3C]/20' : 'border-gray-100 text-gray-400'}`}
                      >
                        {t === Temperature.HOT ? '🔥 ร้อน' : '🧊 เย็น'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedItem.options?.sweetnessLevels && (
                <div className="space-y-3">
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest">Sweetness</h4>
                  <div className="grid grid-cols-3 gap-3">
                    {selectedItem.options.sweetnessLevels.map(s => (
                      <button 
                        key={s}
                        onClick={() => setSweet(s)}
                        className={`py-3 rounded-2xl text-[10px] font-bold transition-all border-2 ${sweet === s ? 'bg-[#8B5E3C] border-[#8B5E3C] text-white shadow-lg' : 'border-gray-100 text-gray-400'}`}
                      >
                        {s === Sweetness.LESS ? 'หวานน้อย' : s === Sweetness.NORMAL ? 'ปกติ' : 'หวานมาก'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedItem.options?.extraShotPrice && (
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                  <div>
                    <h4 className="font-bold text-[#4A2C2A] text-sm">เพิ่มช็อตกาแฟ</h4>
                    <p className="text-[10px] text-gray-400">+ ฿{selectedItem.options.extraShotPrice}</p>
                  </div>
                  <button 
                    onClick={() => setExtraShot(!extraShot)}
                    className={`w-12 h-6 rounded-full transition-all flex items-center px-1 ${extraShot ? 'bg-[#2D5A27]' : 'bg-gray-200'}`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${extraShot ? 'translate-x-6' : 'translate-x-0'}`} />
                  </button>
                </div>
              )}

              <button 
                onClick={handleAddToCart}
                className="w-full bg-[#8B5E3C] text-white py-5 rounded-3xl font-black text-xl shadow-2xl shadow-[#8B5E3C]/20 hover:bg-[#724D31] active:scale-95 transition-all mt-4"
              >
                เพิ่มลงตะกร้า • ฿{selectedItem.price + (extraShot ? (selectedItem.options?.extraShotPrice || 0) : 0)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Checkout = ({ cart, total, onOrderPlaced, storeSettings }: { cart: CartItem[], total: number, onOrderPlaced: (order: Order) => void, storeSettings: StoreSettings }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [slip, setSlip] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSlip(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slip) {
      alert('กรุณาแนบสลิปการโอนเงิน');
      return;
    }

    setLoading(true);
    
    setTimeout(() => {
      const newOrder: Order = {
        id: `CT-${Math.floor(1000 + Math.random() * 9000)}`,
        customerName: name,
        phone,
        items: [...cart],
        total,
        status: OrderStatus.PENDING,
        createdAt: new Date().toISOString(),
        paymentSlip: slip,
        pickupMethod: 'Take Away'
      };

      onOrderPlaced(newOrder);
      setLoading(false);
      navigate(`/order-success/${newOrder.id}`);
    }, 1500);
  };

  if (cart.length === 0) return <Navigate to="/menu" />;

  const promptPayQrUrl = storeSettings.qrCodeImage || `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`PromptPay:${storeSettings.promptPayNumber} Amount:${total}`)}`;

  return (
    <div className="max-w-xl mx-auto px-4 py-8 pb-32 animate-fade-in">
      <Link to="/menu" className="inline-flex items-center gap-2 text-gray-400 font-bold text-sm mb-6 hover:text-[#8B5E3C] transition-colors"><ArrowLeft className="w-4 h-4" /> กลับไปเลือกเมนู</Link>
      
      <h1 className="text-3xl font-black text-[#4A2C2A] mb-8">ยืนยันคำสั่งซื้อ</h1>

      <div className="space-y-6">
        <div className="bg-[#FDF5E6] p-8 rounded-[40px] border border-[#8B5E3C]/10 space-y-6 text-center">
          <h3 className="font-bold text-[#8B5E3C]">ขั้นตอนการชำระเงิน</h3>
          <div className="bg-white p-6 rounded-3xl shadow-sm inline-block mx-auto border-4 border-[#8B5E3C]/5">
            <img src={promptPayQrUrl} className="w-56 h-56 object-contain" alt="PromptPay QR" />
          </div>
          <div className="space-y-2">
            <p className="text-3xl font-black text-[#4A2C2A]">฿{total}</p>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">PromptPay: {storeSettings.promptPayNumber}</p>
            <p className="text-[10px] text-gray-400 italic">ชื่อบัญชี: {storeSettings.accountName}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest pl-2">ข้อมูลผู้สั่ง</h4>
            <input 
              required
              placeholder="ชื่อของคุณ"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full bg-white border border-gray-100 p-5 rounded-2xl outline-none focus:border-[#8B5E3C] transition-all font-bold"
            />
            <input 
              required
              type="tel"
              placeholder="เบอร์โทรศัพท์"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full bg-white border border-gray-100 p-5 rounded-2xl outline-none focus:border-[#8B5E3C] transition-all font-bold"
            />
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest pl-2">แนบสลิปการโอน</h4>
            <label className={`block w-full border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all ${slip ? 'border-[#2D5A27] bg-[#2D5A27]/5' : 'border-gray-100 hover:border-[#8B5E3C]'}`}>
              <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
              {slip ? (
                <div className="flex flex-col items-center gap-2">
                  <div className="w-12 h-12 bg-[#2D5A27] rounded-full flex items-center justify-center text-white"><CheckCircle className="w-6 h-6" /></div>
                  <p className="text-[#2D5A27] font-bold">แนบสลิปเรียบร้อยแล้ว</p>
                  <p className="text-[10px] text-gray-400">คลิกเพื่อเปลี่ยนรูป</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-gray-300">
                  <Plus className="w-10 h-10" />
                  <p className="font-bold">อัปโหลดสลิปที่นี่</p>
                </div>
              )}
            </label>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-[#8B5E3C] text-white py-6 rounded-3xl font-black text-xl shadow-2xl shadow-[#8B5E3C]/20 hover:bg-[#724D31] active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? 'กำลังส่งคำสั่งซื้อ...' : 'ยืนยันการสั่งซื้อ'}
          </button>
        </form>
      </div>
    </div>
  );
};

const OrderSuccess = ({ orders }: { orders: Order[] }) => {
  const { orderId } = useParams();
  const order = orders.find(o => o.id === orderId);

  if (!order) return <Navigate to="/" />;

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-md bg-white p-10 rounded-[40px] shadow-2xl border border-gray-100 text-center space-y-8 animate-fade-in">
        <div className="w-24 h-24 bg-green-50 rounded-[32px] flex items-center justify-center mx-auto">
          <CheckCircle className="w-12 h-12 text-green-500" />
        </div>
        
        <div>
          <h2 className="text-3xl font-black text-[#4A2C2A]">สั่งซื้อสำเร็จ!</h2>
          <p className="text-gray-400 text-sm mt-2">ออเดอร์หมายเลข <span className="font-bold text-[#8B5E3C]">#{order.id}</span></p>
        </div>

        <div className="bg-[#FDF5E6] p-6 rounded-3xl text-left space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm"><Clock className="w-5 h-5 text-orange-400" /></div>
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">สถานะปัจจุบัน</p>
              <p className="font-bold text-[#4A2C2A]">{order.status}</p>
            </div>
          </div>
          <p className="text-[11px] text-[#8B5E3C] leading-relaxed italic">* ทางร้านจะตรวจสอบสลิปและเริ่มเตรียมเครื่องดื่มให้คุณทันที กรุณารอการอัปเดตสถานะ</p>
        </div>

        <div className="space-y-3">
          <Link to="/" className="block w-full bg-[#4A2C2A] text-white py-5 rounded-2xl font-black shadow-xl active:scale-95 transition-all">กลับสู่หน้าหลัก</Link>
          <button onClick={() => window.print()} className="block w-full text-gray-400 text-sm font-bold py-2">พิมพ์ใบเสร็จ</button>
        </div>
      </div>
    </div>
  );
};

const AdminSettings = ({ settings, onUpdateSettings }: { settings: StoreSettings, onUpdateSettings: (s: StoreSettings) => void }) => {
  const [formData, setFormData] = useState<StoreSettings>(settings);
  const qrInputRef = useRef<HTMLInputElement>(null);

  const handleQrUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, qrCodeImage: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(formData);
    alert('บันทึกการตั้งค่าเรียบร้อยแล้ว!');
  };

  return (
    <div className="p-8 pb-32 max-w-2xl animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-[#4A2C2A]">ตั้งค่าร้านค้า</h1>
        <p className="text-gray-400 text-sm">จัดการข้อมูลบัญชีธนาคารและ QR Code สำหรับรับเงิน</p>
      </header>

      <form onSubmit={handleSave} className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100 space-y-8">
        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">ชื่อร้าน</label>
            <input 
              required
              value={formData.storeName}
              onChange={e => setFormData(prev => ({ ...prev, storeName: e.target.value }))}
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 outline-none focus:border-[#8B5E3C] transition-all font-bold"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">เบอร์ PromptPay</label>
              <input 
                required
                value={formData.promptPayNumber}
                onChange={e => setFormData(prev => ({ ...prev, promptPayNumber: e.target.value }))}
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 outline-none focus:border-[#8B5E3C] transition-all font-bold"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">ชื่อบัญชี</label>
              <input 
                required
                value={formData.accountName}
                onChange={e => setFormData(prev => ({ ...prev, accountName: e.target.value }))}
                className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 outline-none focus:border-[#8B5E3C] transition-all font-bold"
              />
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">รูป QR Code ของร้าน</label>
            <div 
              onClick={() => qrInputRef.current?.click()}
              className="relative aspect-square max-w-[280px] mx-auto bg-gray-50 rounded-[32px] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-all overflow-hidden group"
            >
              {formData.qrCodeImage ? (
                <>
                  <img src={formData.qrCodeImage} className="w-full h-full object-contain p-4" alt="Store QR" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                     <Camera className="text-white w-8 h-8" />
                     <span className="text-white text-xs font-bold ml-2">เปลี่ยนรูป QR</span>
                  </div>
                </>
              ) : (
                <>
                  <CreditCard className="w-12 h-12 text-gray-300 mb-2" />
                  <p className="text-xs font-bold text-gray-400">คลิกเพื่ออัปโหลด QR Code</p>
                  <p className="text-[10px] text-gray-300 italic px-6 text-center mt-2">(หากไม่อัปโหลด ระบบจะเจน QR อัตโนมัติจากเบอร์ PromptPay)</p>
                </>
              )}
            </div>
            <input 
              type="file" 
              ref={qrInputRef} 
              onChange={handleQrUpload} 
              accept="image/*" 
              className="hidden" 
            />
            {formData.qrCodeImage && (
              <button 
                type="button" 
                onClick={(e) => { e.stopPropagation(); setFormData(prev => ({ ...prev, qrCodeImage: null })); }} 
                className="block mx-auto text-red-400 text-[10px] font-black uppercase tracking-widest hover:text-red-500"
              >
                ลบรูป QR และใช้ระบบอัตโนมัติ
              </button>
            )}
          </div>
        </div>

        <button type="submit" className="w-full bg-[#4A2C2A] text-white py-5 rounded-2xl font-black shadow-xl shadow-[#4A2C2A]/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2">
          <Save className="w-5 h-5" /> บันทึกการตั้งค่าร้าน
        </button>
      </form>
    </div>
  );
};

const AdminMenu = ({ menuItems, onUpdateMenu }: { menuItems: MenuItem[], onUpdateMenu: (items: MenuItem[]) => void }) => {
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [tempImage, setTempImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleAvailability = (id: string) => {
    const updated = menuItems.map(item => item.id === id ? { ...item, available: !item.available } : item);
    onUpdateMenu(updated);
  };

  const deleteItem = (id: string) => {
    if (window.confirm('คุณต้องการลบเมนูนี้ใช่หรือไม่?')) {
      const updated = menuItems.filter(item => item.id !== id);
      onUpdateMenu(updated);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setTempImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newItem: MenuItem = {
      id: editingItem?.id || Math.random().toString(36).substr(2, 9),
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      price: Number(formData.get('price')),
      category: formData.get('category') as Category,
      image: tempImage || (formData.get('image') as string) || 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=400&h=400&auto=format&fit=crop',
      available: editingItem ? editingItem.available : true,
      options: editingItem?.options || (formData.get('category') === Category.COFFEE ? {
        temperatures: [Temperature.HOT, Temperature.ICED],
        sweetnessLevels: [Sweetness.LESS, Sweetness.NORMAL, Sweetness.EXTRA],
        extraShotPrice: 15
      } : undefined)
    };

    if (isAdding) {
      onUpdateMenu([...menuItems, newItem]);
    } else {
      onUpdateMenu(menuItems.map(i => i.id === newItem.id ? newItem : i));
    }
    closeModal();
  };

  const closeModal = () => {
    setEditingItem(null);
    setIsAdding(false);
    setTempImage(null);
  };

  const openEdit = (item: MenuItem) => {
    setEditingItem(item);
    setTempImage(item.image);
    setIsAdding(false);
  };

  const openAdd = () => {
    setEditingItem(null);
    setTempImage(null);
    setIsAdding(true);
  };

  return (
    <div className="p-8 pb-32 space-y-8 animate-fade-in">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-[#4A2C2A] mb-1">จัดการเมนู</h1>
          <p className="text-gray-400 text-sm">เพิ่ม แก้ไข หรือซ่อนเมนูที่ของหมด</p>
        </div>
        <button 
          onClick={openAdd}
          className="flex items-center gap-2 bg-[#8B5E3C] text-white px-6 py-3 rounded-2xl font-black shadow-lg shadow-[#8B5E3C]/20 hover:scale-105 active:scale-95 transition-all"
        >
          <Plus className="w-5 h-5" /> เพิ่มเมนูใหม่
        </button>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map(item => (
          <div key={item.id} className={`bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100 p-5 space-y-4 group hover:shadow-xl transition-all ${!item.available ? 'opacity-60 grayscale' : ''}`}>
            <div className="relative h-48 rounded-2xl overflow-hidden">
               <img src={item.image} className="w-full h-full object-cover" alt={item.name} />
               <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black text-[#8B5E3C] shadow-sm uppercase tracking-widest">{item.category === Category.COFFEE ? '☕ กาแฟ' : '🍪 ขนม'}</div>
            </div>
            
            <div className="flex justify-between items-start">
              <div className="flex-1 pr-4">
                <h3 className="font-black text-[#4A2C2A] text-lg leading-tight">{item.name}</h3>
                <p className="text-[#8B5E3C] font-black text-xl mt-1">฿{item.price}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => openEdit(item)} className="p-2 bg-gray-50 text-gray-400 hover:text-blue-500 rounded-xl transition-colors"><Edit className="w-5 h-5" /></button>
                <button onClick={() => deleteItem(item.id)} className="p-2 bg-gray-50 text-gray-400 hover:text-red-500 rounded-xl transition-colors"><Trash2 className="w-5 h-5" /></button>
              </div>
            </div>

            <div className="pt-4 border-t flex items-center justify-between">
               <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-black uppercase tracking-widest ${item.available ? 'text-green-600' : 'text-gray-400'}`}>
                    {item.available ? 'เปิดขายอยู่' : 'ปิดชั่วคราว'}
                  </span>
               </div>
               <button 
                  onClick={() => toggleAvailability(item.id)}
                  className={`relative w-12 h-6 rounded-full transition-all flex items-center px-1 ${item.available ? 'bg-green-500' : 'bg-gray-200'}`}
               >
                  <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform ${item.available ? 'translate-x-6' : 'translate-x-0'}`} />
               </button>
            </div>
          </div>
        ))}
      </div>

      {(editingItem || isAdding) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={closeModal} />
          <form onSubmit={handleSave} className="relative w-full max-w-lg bg-white rounded-[40px] p-8 shadow-2xl animate-fade-in space-y-6 overflow-y-auto max-h-[90vh]">
            <header className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-black text-[#4A2C2A]">{isAdding ? 'เพิ่มเมนูใหม่' : 'แก้ไขเมนู'}</h2>
              <button type="button" onClick={closeModal} className="p-2 bg-gray-100 rounded-xl"><X /></button>
            </header>

            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">รูปภาพเมนู</label>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="relative h-48 w-full bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-all overflow-hidden group"
                >
                  {tempImage ? (
                    <>
                      <img src={tempImage} className="w-full h-full object-cover" alt="Preview" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                         <Camera className="text-white w-8 h-8" />
                         <span className="text-white text-xs font-bold ml-2">เปลี่ยนรูปใหม่</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <Upload className="w-10 h-10 text-gray-300 mb-2" />
                      <p className="text-xs font-bold text-gray-400">คลิกเพื่ออัปโหลดรูปภาพ</p>
                    </>
                  )}
                </div>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  className="hidden" 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">ชื่อเมนู</label>
                <input required name="name" defaultValue={editingItem?.name} className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 outline-none focus:border-[#8B5E3C] transition-all font-bold" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">ราคา (บาท)</label>
                  <input required type="number" name="price" defaultValue={editingItem?.price} className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 outline-none focus:border-[#8B5E3C] transition-all font-bold" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">หมวดหมู่</label>
                  <select name="category" defaultValue={editingItem?.category || Category.COFFEE} className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 outline-none focus:border-[#8B5E3C] transition-all font-bold">
                    <option value={Category.COFFEE}>☕ กาแฟ</option>
                    <option value={Category.SNACKS}>🍪 ขนม/ของทานเล่น</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">คำอธิบาย</label>
                <textarea name="description" defaultValue={editingItem?.description} className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3 outline-none focus:border-[#8B5E3C] transition-all font-bold h-24" />
              </div>
            </div>

            <button type="submit" className="w-full bg-[#8B5E3C] text-white py-5 rounded-2xl font-black shadow-xl shadow-[#8B5E3C]/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 mt-4">
              <Save className="w-5 h-5" /> บันทึกข้อมูลเมนู
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('chm_menu');
    return saved ? JSON.parse(saved) : INITIAL_MENU;
  });
  
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('chm_cart');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('chm_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [storeSettings, setStoreSettings] = useState<StoreSettings>(() => {
    const saved = localStorage.getItem('chm_settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('chm_menu', JSON.stringify(menuItems));
  }, [menuItems]);

  useEffect(() => {
    localStorage.setItem('chm_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('chm_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('chm_settings', JSON.stringify(storeSettings));
  }, [storeSettings]);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (item: CartItem) => {
    setCart(prev => [...prev, item]);
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const onOrderPlaced = (newOrder: Order) => {
    setOrders(prev => [...prev, newOrder]);
    setCart([]);
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(order => order.id === orderId ? { ...order, status: newStatus } : order));
  };

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />
        
        <CartSidebar 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
          cart={cart}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          total={total}
        />

        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Home orders={orders} menuItems={menuItems} />} />
            <Route path="/menu" element={<Menu onAddToCart={addToCart} menuItems={menuItems} />} />
            <Route path="/checkout" element={<Checkout cart={cart} total={total} onOrderPlaced={onOrderPlaced} storeSettings={storeSettings} />} />
            <Route path="/order-success/:orderId" element={<OrderSuccess orders={orders} />} />
            
            <Route path="/admin/login" element={<AdminLogin onLogin={() => setIsAdminLoggedIn(true)} />} />
            
            <Route path="/admin" element={
              <AdminLayout isAuthorized={isAdminLoggedIn}>
                <AdminDashboard orders={orders} />
              </AdminLayout>
            } />
            <Route path="/admin/orders" element={
              <AdminLayout isAuthorized={isAdminLoggedIn}>
                <AdminOrders orders={orders} updateOrderStatus={updateOrderStatus} />
              </AdminLayout>
            } />
            <Route path="/admin/menu" element={
              <AdminLayout isAuthorized={isAdminLoggedIn}>
                <AdminMenu menuItems={menuItems} onUpdateMenu={setMenuItems} />
              </AdminLayout>
            } />
            <Route path="/admin/settings" element={
              <AdminLayout isAuthorized={isAdminLoggedIn}>
                <AdminSettings settings={storeSettings} onUpdateSettings={setStoreSettings} />
              </AdminLayout>
            } />
            
            <Route path="/admin/*" element={<Navigate to="/admin/login" replace />} />
          </Routes>
        </div>

        <Routes>
          <Route path="/" element={
            <div className="fixed bottom-8 right-8 md:hidden z-30">
              <Link to="/menu" className="w-16 h-16 bg-[#8B5E3C] text-white rounded-[24px] flex items-center justify-center shadow-2xl shadow-[#8B5E3C]/40 animate-bounce transition-all active:scale-90">
                <Coffee className="w-8 h-8" />
              </Link>
            </div>
          } />
        </Routes>
      </div>
    </HashRouter>
  );
}
