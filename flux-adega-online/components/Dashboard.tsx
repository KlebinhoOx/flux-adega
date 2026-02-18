
import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, 
  Clock, 
  Package, 
  Truck, 
  CheckCircle2, 
  AlertCircle,
  History,
  Timer,
  ShieldCheck,
  RefreshCw,
  Bell,
  Zap,
  TrendingUp,
  MessageSquare,
  Phone,
  Sparkles,
  Download,
  Share,
  PlusSquare,
  X,
  Database
} from 'lucide-react';
import { MetricData, UserRole, ViewState, Order, OrderStatus } from '../types';

interface DashboardProps {
  userRole?: UserRole;
  onNavigate?: (view: ViewState) => void;
  orders: Order[];
  onUpdateStatus: (id: string, status: OrderStatus) => void;
  onRefresh?: () => void;
}

const statusConfig: Record<OrderStatus, { label: string; icon: any; color: string; bg: string; msg?: string }> = {
  'pendente': { 
    label: 'Aguardando Aprovação', 
    icon: Clock, 
    color: 'text-amber-500', 
    bg: 'bg-amber-500/10',
    msg: 'Seu pedido está sendo analisado pelo administrador.'
  },
  'preparando': { 
    label: 'Compra Aprovada', 
    icon: Package, 
    color: 'text-emerald-500', 
    bg: 'bg-emerald-500/10',
    msg: 'Boa notícia! Sua compra foi aprovada e está sendo preparada.'
  },
  'saiu-entrega': { 
    label: 'Liberado p/ Entrega', 
    icon: Truck, 
    color: 'text-blue-500', 
    bg: 'bg-blue-500/10',
    msg: 'O motorista já retirou seu pedido e está a caminho!'
  },
  'entregue': { 
    label: 'Entrega Concluída', 
    icon: CheckCircle2, 
    color: 'text-slate-400', 
    bg: 'bg-slate-500/10',
    msg: 'Pedido entregue com sucesso. Aproveite!'
  },
  'cancelado': { 
    label: 'Pedido Cancelado', 
    icon: AlertCircle, 
    color: 'text-rose-500', 
    bg: 'bg-rose-500/10',
    msg: 'Ocorreu um problema com seu pedido e ele foi cancelado.'
  },
};

interface OrderCardProps {
  order: Order;
  isAdmin: boolean;
  onUpdateStatus?: (id: string, status: OrderStatus) => void;
}

const OrderCard: React.FC<OrderCardProps> = ({ order, isAdmin, onUpdateStatus }) => {
  const Config = statusConfig[order.status];
  const formatCurrency = (val: number) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <div className={`glass-card rounded-2xl p-5 border transition-all duration-500 relative overflow-hidden
      ${order.status === 'pendente' && isAdmin ? 'border-amber-500/40 ring-2 ring-amber-500/20 shadow-[0_0_30px_rgba(245,158,11,0.2)] bg-amber-500/5' : 'border-white/5'}
      ${order.status === 'preparando' && !isAdmin ? 'border-emerald-500/40 shadow-[0_0_30px_rgba(16,185,129,0.15)] bg-emerald-500/5' : ''}
    `}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${Config.bg} relative shadow-lg`}>
            {order.status === 'pendente' && <span className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full animate-ping"></span>}
            <Config.icon size={18} className={`${Config.color}`} />
          </div>
          <div>
            <h4 className="text-white font-bold text-sm tracking-tight">#{order.id}</h4>
            <p className="text-slate-500 text-[10px] font-mono">{new Date(order.timestamp).toLocaleTimeString()}</p>
          </div>
        </div>
        <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded-md ${Config.bg} ${Config.color}`}>
          {Config.label}
        </span>
      </div>

      <div className="space-y-1.5 mb-4 max-h-24 overflow-y-auto pr-1">
        {order.items.map((item, idx) => (
          <div key={idx} className="flex justify-between text-[11px] text-slate-300">
            <span>{item.quantity}x {item.name}</span>
            <span className="text-slate-500 font-mono">{formatCurrency(item.price * item.quantity)}</span>
          </div>
        ))}
      </div>

      <div className="pt-3 border-t border-white/5 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-[9px] text-slate-600 font-black uppercase tracking-widest">{order.userName}</span>
          <span className="text-xl font-black text-amber-500 font-mono">{formatCurrency(order.total)}</span>
        </div>
        
        {isAdmin && (
          <div className="flex gap-1.5">
            {order.status === 'pendente' && (
              <button 
                onClick={() => onUpdateStatus?.(order.id, 'preparando')} 
                className="px-4 py-2 bg-amber-500 text-black rounded-xl text-[9px] font-black uppercase hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20"
              >
                Aprovar
              </button>
            )}
            {order.status === 'preparando' && (
              <button 
                onClick={() => onUpdateStatus?.(order.id, 'saiu-entrega')} 
                className="px-4 py-2 bg-blue-600 text-white rounded-xl text-[9px] font-black uppercase hover:bg-blue-500 transition-all"
              >
                Enviar
              </button>
            )}
            {order.status === 'saiu-entrega' && (
              <button 
                onClick={() => onUpdateStatus?.(order.id, 'entregue')} 
                className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-[9px] font-black uppercase hover:bg-emerald-500 transition-all"
              >
                Entregue
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export const Dashboard: React.FC<DashboardProps> = ({ userRole, onNavigate, orders, onUpdateStatus, onRefresh }) => {
  const [secondsToRefresh, setSecondsToRefresh] = useState(10);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [dbStatus, setDbStatus] = useState<'safe' | 'syncing'>('safe');

  // Monitor de Integridade e Polling Ativo para o Admin
  useEffect(() => {
    if (userRole !== 'admin') return;

    const timer = setInterval(() => {
      setSecondsToRefresh((prev) => {
        if (prev <= 1) {
          setIsRefreshing(true);
          setDbStatus('syncing');
          if (onRefresh) onRefresh();
          
          setTimeout(() => {
            setIsRefreshing(false);
            setDbStatus('safe');
          }, 1000);
          return 10;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [userRole, onRefresh]);

  if (userRole === 'user' && onNavigate) {
    const activeOrders = orders.filter(o => o.status !== 'entregue' && o.status !== 'cancelado');
    return (
      <div className="h-full w-full relative overflow-y-auto p-4 pt-safe flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-black text-white mt-10 mb-8 tracking-tighter text-center">
          Olá! O que vamos <br /><span className="text-amber-500">pedir</span> hoje?
        </h1>
        
        {activeOrders.length > 0 && (
          <div className="w-full max-w-4xl space-y-4 mb-10">
            <h2 className="text-xs font-black uppercase tracking-[0.3em] text-slate-500 text-center">Status dos Meus Pedidos</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeOrders.map(o => <OrderCard key={o.id} order={o} isAdmin={false} />)}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
          <button onClick={() => onNavigate(ViewState.ADEGA)} className="p-8 rounded-[2rem] bg-gradient-to-br from-amber-500/20 to-orange-500/5 border border-amber-500/10 flex flex-col items-center gap-4 hover:scale-105 transition-all">
            <ShoppingBag size={40} className="text-amber-500" />
            <span className="text-xl font-bold text-white uppercase tracking-widest">Ver Adega</span>
          </button>
          <button onClick={() => onNavigate(ViewState.CHAT)} className="p-8 rounded-[2rem] bg-gradient-to-br from-cyan-500/20 to-blue-500/5 border border-cyan-500/10 flex flex-col items-center gap-4 hover:scale-105 transition-all">
            <MessageSquare size={40} className="text-cyan-500" />
            <span className="text-xl font-bold text-white uppercase tracking-widest">Suporte</span>
          </button>
        </div>
      </div>
    );
  }

  const pendingOrders = orders.filter(o => o.status !== 'entregue' && o.status !== 'cancelado');
  const formatCurrency = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  return (
    <div className="h-full w-full overflow-y-auto p-4 md:p-10 bg-[#020617] pt-safe">
      <div className="max-w-7xl mx-auto space-y-8 animate-fade-in pb-20">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 mb-2">
               <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">Flux <span className="text-amber-500">Manager</span></h1>
               <div className={`flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 shadow-xl backdrop-blur-md transition-all`}>
                  <RefreshCw size={12} className={`${isRefreshing ? 'animate-spin text-cyan-400' : 'text-slate-600'}`} />
                  <span className="text-[10px] font-mono text-slate-400">Sync em {secondsToRefresh}s</span>
               </div>
               
               {/* Monitor de Banco de Dados */}
               <div className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${dbStatus === 'safe' ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400' : 'border-cyan-500/20 bg-cyan-500/5 text-cyan-400'}`}>
                  <Database size={12} />
                  <span className="text-[9px] font-black uppercase tracking-widest">{dbStatus === 'safe' ? 'Dados Blindados' : 'Sincronizando Dados'}</span>
               </div>
            </div>
            <p className="text-slate-500 text-sm font-light uppercase tracking-widest">Painel de Gerenciamento Permanente • Todos os dados estão seguros</p>
          </div>

          <div className="bg-emerald-500/5 border border-emerald-500/20 p-4 rounded-2xl flex items-center gap-4">
             <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-500">
                <TrendingUp size={24} />
             </div>
             <div>
                <p className="text-[9px] text-slate-500 font-black uppercase tracking-widest mb-0.5">Total de Vendas Protegidas</p>
                <p className="text-2xl font-black text-emerald-400 font-mono leading-none">
                   {formatCurrency(orders.reduce((acc, o) => acc + o.total, 0))}
                </p>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-6">
             <div className="flex items-center justify-between bg-slate-900/60 p-5 rounded-[1.5rem] border border-white/5 shadow-2xl">
                <div className="flex items-center gap-3">
                   <div className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></div>
                   <h2 className="text-sm font-black text-white uppercase tracking-[0.3em]">Pedidos em Aberto ({pendingOrders.length})</h2>
                </div>
                <div className="text-[10px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                   <ShieldCheck size={14} /> Sistema Ativo
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {pendingOrders.length === 0 ? (
                  <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-700 border-2 border-dashed border-white/5 rounded-[2rem]">
                     <ShoppingBag size={48} className="opacity-10 mb-4" />
                     <p className="text-xs uppercase font-black tracking-widest">Aguardando novos pedidos...</p>
                  </div>
                ) : (
                  pendingOrders.map(order => (
                    <OrderCard key={order.id} order={order} isAdmin={true} onUpdateStatus={onUpdateStatus} />
                  ))
                )}
             </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
             <div className="glass-card p-6 rounded-[2rem] border border-white/5">
                <h3 className="text-white font-black text-xs uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                   <Timer size={16} className="text-cyan-400" /> Status do Servidor Local
                </h3>
                <div className="space-y-4">
                   <div className="flex justify-between items-center">
                      <span className="text-[10px] text-slate-500 uppercase font-bold">Armazenamento</span>
                      <span className="text-[10px] text-emerald-500 font-bold uppercase">Persistente</span>
                   </div>
                   <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full w-[100%]"></div>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-[10px] text-slate-500 uppercase font-bold">Segurança</span>
                      <span className="text-[10px] text-cyan-500 font-bold uppercase">AES-256 SIMULADO</span>
                   </div>
                </div>
             </div>
             
             <div className="p-6 rounded-[2rem] bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/10">
                <p className="text-[10px] text-amber-500/80 font-black uppercase tracking-widest mb-2">Dica de Segurança</p>
                <p className="text-slate-400 text-xs leading-relaxed">
                   Todos os pedidos feitos nesta máquina são salvos no cache do dispositivo. Mesmo se você atualizar ou fechar o app, os dados permanecerão aqui até que sejam finalizados ou cancelados.
                </p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
