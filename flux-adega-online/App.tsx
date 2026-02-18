
import React, { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ChatInterface } from './components/ChatInterface';
import { AdegaInterface } from './components/AdegaInterface';
import { ImageGenerator } from './components/ImageGenerator';
import { LoginScreen } from './components/LoginScreen';
import { ViewState, UserRole, Order } from './types';

function App() {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  
  // Função de carregamento ultra-segura com recuperação de erro
  const loadOrdersSecurely = useCallback((): Order[] => {
    try {
      const saved = localStorage.getItem('flux_orders');
      const backup = localStorage.getItem('flux_orders_backup');
      
      if (!saved && backup) {
        console.warn("Recuperando dados do backup de segurança...");
        return JSON.parse(backup);
      }
      
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Erro ao ler banco de dados local, tentando backup...", e);
      const backup = localStorage.getItem('flux_orders_backup');
      return backup ? JSON.parse(backup) : [];
    }
  }, []);

  const [orders, setOrders] = useState<Order[]>(loadOrdersSecurely);

  // Sincronização em Tempo Real entre Abas e Persistência
  useEffect(() => {
    const syncWithStorage = (e: StorageEvent) => {
      if (e.key === 'flux_orders') {
        const updated = loadOrdersSecurely();
        setOrders(updated);
      }
    };

    window.addEventListener('storage', syncWithStorage);
    return () => window.removeEventListener('storage', syncWithStorage);
  }, [loadOrdersSecurely]);

  // Persistência em Duplo Canal (Main + Backup)
  useEffect(() => {
    const dataString = JSON.stringify(orders);
    localStorage.setItem('flux_orders', dataString);
    // O backup garante que se um for apagado acidentalmente, o outro sobrevive
    localStorage.setItem('flux_orders_backup', dataString);
  }, [orders]);

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setCurrentView(ViewState.DASHBOARD);
    setOrders(loadOrdersSecurely());
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentView(ViewState.DASHBOARD);
  };

  const handlePlaceOrder = (newOrder: Order) => {
    setOrders(prev => {
      const updated = [newOrder, ...prev];
      // Forçamos a escrita imediata para garantir persistência antes de qualquer re-render
      localStorage.setItem('flux_orders', JSON.stringify(updated));
      return updated;
    });
  };

  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prev => {
      const updated = prev.map(order => 
        order.id === orderId ? { ...order, status } : order
      );
      localStorage.setItem('flux_orders', JSON.stringify(updated));
      return updated;
    });
  };

  const renderView = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return (
          <Dashboard 
            userRole={userRole} 
            onNavigate={setCurrentView} 
            orders={orders} 
            onUpdateStatus={handleUpdateOrderStatus}
            onRefresh={() => setOrders(loadOrdersSecurely())}
          />
        );
      case ViewState.IMAGINE:
        return userRole === 'admin' ? <ImageGenerator /> : <AdegaInterface onPlaceOrder={handlePlaceOrder} onNavigate={setCurrentView} />;
      case ViewState.CHAT:
        return <ChatInterface userRole={userRole} />;
      case ViewState.ADEGA:
        return <AdegaInterface onPlaceOrder={handlePlaceOrder} onNavigate={setCurrentView} />;
      default:
        return <Dashboard userRole={userRole} onNavigate={setCurrentView} orders={orders} onUpdateStatus={handleUpdateOrderStatus} onRefresh={() => setOrders(loadOrdersSecurely())} />;
    }
  };

  if (!userRole) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="relative flex h-screen w-full overflow-hidden bg-slate-950 selection:bg-cyan-500/30">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full filter blur-[100px] opacity-30 animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full filter blur-[100px] opacity-30 animate-blob animation-delay-2000"></div>
      </div>

      <Sidebar 
        currentView={currentView} 
        onChangeView={setCurrentView} 
        userRole={userRole}
        onLogout={handleLogout}
      />
      
      <main className="relative z-10 flex-1 h-full flex flex-col overflow-hidden pb-20 md:pb-0">
        <div className="flex-1 overflow-hidden p-2 md:p-4">
          <div className="h-full w-full rounded-3xl glass-panel overflow-hidden shadow-2xl ring-1 ring-white/5">
            {renderView()}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
