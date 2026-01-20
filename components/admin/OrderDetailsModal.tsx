
import React from 'react';
import { Order, Language } from '../../types';
import { TRANSLATIONS } from '../../constants';

interface OrderDetailsModalProps {
  order: Order;
  lang: Language;
  onClose: () => void;
}

const OrderDetailsModal: React.FC<OrderDetailsModalProps> = ({ order, lang, onClose }) => {
  const t = TRANSLATIONS[lang];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'cancelled': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'shipping': return 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20';
      default: return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    }
  };

  return (
    <div className="fixed inset-0 z-[600] flex items-center justify-center p-6 md:p-12">
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl animate-in fade-in duration-500"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
        
        {/* Header */}
        <div className="p-8 md:p-12 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <h2 className="text-3xl font-black italic uppercase tracking-tighter text-white">Order Analysis</h2>
              <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusStyle(order.status)}`}>
                {order.status}
              </span>
            </div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Reference: {order.id}</p>
          </div>
          <button 
            onClick={onClose}
            className="w-14 h-14 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all flex items-center justify-center border border-slate-700"
          >
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 space-y-12 hide-scrollbar">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Customer Intel */}
            <div className="space-y-6">
              <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">Customer Node</h3>
              <div className="bg-slate-950 p-8 rounded-[2rem] border border-slate-800 space-y-4">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-black text-xl italic shadow-lg shadow-indigo-600/20">
                    {order.customerName.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-xl font-black italic text-white leading-none">{order.customerName}</div>
                    <div className="text-[10px] text-slate-500 font-bold uppercase mt-2 tracking-widest">Client ID: {order.userId}</div>
                  </div>
                </div>
                <div className="pt-6 border-t border-slate-800 space-y-4">
                  <div className="flex items-start gap-4">
                    <i className="fa-solid fa-location-dot text-indigo-500 mt-1"></i>
                    <p className="text-sm text-slate-300 font-medium leading-relaxed italic">{order.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Transaction Logic */}
            <div className="space-y-6">
              <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">Transit Metadata</h3>
              <div className="bg-slate-950 p-8 rounded-[2rem] border border-slate-800 space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Entry Date</span>
                  <span className="text-sm font-bold text-slate-200">{order.date}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Volume Total</span>
                  <span className="text-2xl font-black italic text-white tracking-tighter">${order.total}</span>
                </div>
                <div className="pt-4 flex gap-3">
                  <button className="flex-1 h-12 bg-slate-800 hover:bg-slate-700 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all">Download PDF</button>
                  <button className="flex-1 h-12 bg-slate-800 hover:bg-slate-700 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all">Resend Memo</button>
                </div>
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em] shrink-0">Ordered Items</h3>
              <div className="h-px flex-1 bg-slate-800"></div>
            </div>

            <div className="space-y-4">
              {order.items.map((item, idx) => (
                <div key={idx} className="bg-slate-950/50 p-6 rounded-[2rem] border border-slate-800 flex items-center gap-8 group hover:bg-slate-800/50 transition-all">
                  <div className="w-20 h-24 bg-slate-900 rounded-xl overflow-hidden border border-slate-800 p-1 flex-shrink-0 group-hover:scale-105 transition-transform duration-500">
                    <img src={item.customImageUrl || item.product.image} className="w-full h-full object-cover rounded-lg mix-blend-lighten" alt="" />
                  </div>
                  <div className="flex-1 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-[9px] font-black text-indigo-500 uppercase tracking-widest mb-1">{item.product.brand}</div>
                        <h4 className="font-black text-lg italic uppercase text-white tracking-tight">{item.product.name[lang]}</h4>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-black italic text-white">${item.product.price * item.quantity}</div>
                        <div className="text-[9px] text-slate-500 font-bold uppercase tracking-widest mt-1">${item.product.price} / unit</div>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-[10px] font-black bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg text-slate-400 uppercase tracking-widest">Size: {item.selectedSize}</span>
                      <span className="text-[10px] font-black bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg text-slate-400 uppercase tracking-widest">Color: {item.selectedColor}</span>
                      <span className="text-[10px] font-black bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg text-slate-400 uppercase tracking-widest">Qty: {item.quantity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-8 md:p-12 border-t border-slate-800 bg-slate-950/50 flex flex-col md:flex-row gap-6">
           <button 
             onClick={onClose}
             className="flex-1 h-16 bg-slate-800 text-slate-400 border border-slate-700 rounded-2xl font-black text-[11px] uppercase tracking-widest hover:text-white hover:bg-slate-700 transition-all"
           >
             Return to Ledger
           </button>
           <button 
             className="flex-1 h-16 bg-indigo-600 text-white rounded-2xl font-black text-[11px] uppercase tracking-widest shadow-xl shadow-indigo-600/20 hover:bg-indigo-500 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4"
           >
             Contact Customer Node
             <i className="fa-solid fa-paper-plane text-[10px]"></i>
           </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailsModal;
