
import React, { useState, useMemo } from 'react';
import { 
  Wine, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  Receipt, 
  ShoppingBag, 
  ChevronRight, 
  Beer, 
  GlassWater, 
  Snowflake, 
  CheckCircle2,
  QrCode,
  CreditCard,
  Banknote,
  Wallet,
  ArrowLeft,
  LayoutDashboard,
  Loader2,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { Order, ViewState } from '../types';

const categoryIcons: Record<string, any> = {
  "Destilados": Wine,
  "Cervejas Premium": Beer,
  "Cervejas Tradicionais": Beer,
  "Cervejas": Beer,
  "Refrigerantes": GlassWater,
  "Gelo": Snowflake,
  "Todos": ShoppingBag
};

const categoryColors: Record<string, string> = {
  "Destilados": "from-amber-500/20 to-orange-500/5",
  "Cervejas Premium": "from-yellow-400/20 to-amber-600/5",
  "Cervejas Tradicionais": "from-orange-400/20 to-amber-700/5",
  "Refrigerantes": "from-rose-500/20 to-red-600/5",
  "Gelo": "from-cyan-400/20 to-blue-500/5"
};

const ProductVisual = ({ productName, category, staticId, className }: { productName: string, category: string, staticId?: string, className?: string }) => {
  const [hasError, setHasError] = useState(false);

  if (staticId && !hasError) {
    const imgSrc = staticId.startsWith('http') 
      ? staticId 
      : `https://images.unsplash.com/photo-${staticId}?auto=format&fit=crop&w=600&q=80`;

    return (
      <div className={`relative overflow-hidden bg-black/20 ${className}`}>
        <img
          src={imgSrc}
          alt={productName}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover transition-all duration-700 hover:scale-110"
        />
      </div>
    );
  }

  const Icon = categoryIcons[category] || Wine;
  const gradient = categoryColors[category] || "from-slate-700/20 to-slate-800/5";

  return (
    <div className={`flex flex-col items-center justify-center bg-gradient-to-br ${gradient} border border-white/5 ${className}`}>
      <div className="relative">
        <div className="absolute inset-0 blur-2xl opacity-20 bg-white rounded-full"></div>
        <Icon className="text-white/20 relative z-10" size={48} strokeWidth={1} />
      </div>
      <span className="mt-4 text-[10px] text-white/10 font-black uppercase tracking-[0.3em] text-center px-4">
        {productName}
      </span>
    </div>
  );
};

const menuCatalog = [
  {
    category: "Destilados",
    icon: Wine,
    items: [
      { id: 'd1', name: "Whisky Red Label", price: 104.90, desc: "Garrafa 1L", staticId: 'https://images.tcdn.com.br/img/img_prod/584235/whisky_johnnie_walker_red_label_1litro_438982453_1_20200716141015.jpg' },
      { id: 'd2', name: "Vodka Absolut", price: 79.90, desc: "Original 1L", staticId: 'https://mabiliabebidas.com.br/media/imagens/produtos/mabiliabebidas_d73eaf448befc34d5df07df13499c5ff.jpg' },
      { id: 'd3', name: "Gin Tanqueray", price: 109.90, desc: "London Dry 750ml", staticId: 'https://http2.mlstatic.com/gin-tanqueray-1000ml-imported-original-D_NQ_NP_984269-MLB27662832934_062018-F.jpg' },
      { id: 'd4', name: "Licor Amarula", price: 89.90, desc: "Cream 750ml", staticId: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiJ2-vCJ64bPIG4-q2FoBA94WRu7hj1c9CU6zJggTHrygiQBRzLrP2BntiYCFhjqJKX1-OQH1HZ-lfo5CyhRfcvySoj0WswqyHhyphenhyphenBGgQGRxg7ZYrJwqfxCMlRz4corymasqI0n3a8WA-wE3qz8XF9Sx7HhB-V-IwzBRFZkHUYJTHYbaci1VCEDLm_hHKCg/s16000-rw/garrafa-amarula.webp' },
      { id: 'd5', name: "Jack Daniel's", price: 144.90, desc: "Old No. 7", staticId: 'https://wallpapercave.com/wp/eED8jgo.jpg' },
      { id: 'd6', name: "Campari", price: 42.90, desc: "Bitter 900ml", staticId: 'https://img.freepik.com/fotos-premium/flotacao-fotorrealista-de-campari-celebracao-do-por-do-sol-campari-soda-agua-toranja-wedge-rosemary_1020495-725926.jpg?w=1380' },
    ]
  },
  {
    category: "Cervejas Premium",
    icon: Beer,
    items: [
      { id: 'cp1', name: "Heineken Long Neck", price: 6.49, desc: "330ml", staticId: 'https://a-static.mlcdn.com.br/1500x1500/cerveja-heineken-puro-malte-lager-premium-long-neck-6-garrafas-de-330ml/magazineluiza/225339400/b78da7dd9cf77b9ede7579038e77e66c.jpg' },
      { id: 'cp2', name: "Corona Extra", price: 6.99, desc: "330ml", staticId: 'https://http2.mlstatic.com/D_NQ_NP_969114-MLB47153471661_082021-F.jpg' },
      { id: 'cp3', name: "Stella Artois", price: 5.49, desc: "Long Neck 330ml", staticId: 'https://a-static.mlcdn.com.br/800x560/cerveja-stella-artois-puro-malte-premium-american-lager-6-unidades-long-neck-330ml/magazineluiza/226720600/11505fb7039abfd83f1f505833477d4e.jpg' },
      { id: 'cp4', name: "Spaten Garrafa", price: 8.49, desc: "600ml", staticId: 'https://a-static.mlcdn.com.br/800x560/caixa-12-cerveja-puro-malte-spaten-garrafa-600ml/sperienzacomercioltda/0021668-12x/6695188d53fd142813c54fbe47d47748.jpeg' },
      { id: 'cp5', name: "Eisenbahn Pilsen", price: 4.89, desc: "Long Neck 355ml", staticId: 'https://a-static.mlcdn.com.br/800x560/cerveja-eisenbahn-puro-malte-pilsen-6-unidades-long-neck-355ml/magazineluiza/226449600/ed485e33c650ab8e6b72c1d000824867.jpg' },
    ]
  },
  {
    category: "Cervejas Tradicionais",
    icon: Beer,
    items: [
      { id: 'ct1', name: "Skol Pilsen", price: 3.49, desc: "Lata 350ml", staticId: 'https://down-br.img.susercontent.com/file/br-11134207-7qukw-lfzdnk3iukjj15' },
      { id: 'ct2', name: "Brahma Chopp", price: 3.59, desc: "Lata 350ml", staticId: 'https://choppbrahmaexpress.vtexassets.com/arquivos/ids/155702/brahma-lata-350ml.jpg?v=637353454674430000' },
      { id: 'ct3', name: "Antarctica Pilsen", price: 3.39, desc: "Lata 350ml", staticId: 'https://www.big2be.com.br/products/7891991000796.png' },
      { id: 'ct4', name: "Budweiser Lata", price: 3.99, desc: "Lata 350ml", staticId: 'https://http2.mlstatic.com/D_NQ_NP_2X_966155-MLB48940692246_012022-F.jpg' },
      { id: 'ct5', name: "Amstel Lager", price: 3.69, desc: "Lata 269ml", staticId: 'https://a-static.mlcdn.com.br/800x560/cerveja-amstel-lager-puro-malte-12-unidades-lata-269ml/magazineluiza/238030500/f7f895c2a823b5e7b2d1314411dda360.jpg' },
    ]
  },
  {
    category: "Refrigerantes",
    icon: GlassWater, 
    items: [
      { id: 'r1', name: "Coca-Cola Lata", price: 4.49, desc: "350ml", staticId: '1622483767028-3f66f32aef97' },
      { id: 'r2', name: "Coca-Cola 2L", price: 9.90, desc: "Garrafa", staticId: 'https://i5.walmartimages.ca/images/Enlarge/-bo/tle/coca-cola-2-liter-botle.jpg' },
      { id: 'r3', name: "Guaraná Lata", price: 4.49, desc: "350ml", staticId: 'https://acdn-us.mitiendanube.com/stores/003/031/344/products/3e397ff8eb8d978f390a3ae69afc497dawsaccesskeyidakiatclmsgfx4j7tu445expires1697308095signatureh7dq8jdoyc2by9vxem6ykkaei5xs3d-aadea826f609c5aa9e16947161120364-640-0.jpg' },
      { id: 'r4', name: "Sprite Lata", price: 4.90, desc: "350ml", staticId: 'https://http2.mlstatic.com/D_NQ_NP_865821-MLB52029881096_102022-O.webp' },
      { id: 'r5', name: "Fanta Laranja", price: 4.49, desc: "Lata 350ml", staticId: 'https://imgs.extra.com.br/1560062003/1xg.jpg' },
    ]
  },
  {
    category: "Gelo",
    icon: Snowflake,
    items: [
      { id: 'g1', name: "Gelo em Cubo", price: 10.00, desc: "Pacote 5kg", staticId: 'https://http2.mlstatic.com/D_NQ_NP_884036-MLB73652003267_122023-O.webp' },
      { id: 'g4', name: "Gelo Saborizado", price: 8.00, desc: "Coco/Morango", staticId: 'https://cdn.awsli.com.br/600x450/1797/1797970/produto/366807196/anuncio-embalagem-gelo-todos-os-sabores-c5i2t4kp19.jpg' },
    ]
  }
];

const paymentMethods = [
  { id: 'pix', label: 'Pix', icon: QrCode, color: 'text-teal-400' },
  { id: 'credit', label: 'Crédito', icon: CreditCard, color: 'text-blue-400' },
  { id: 'debit', label: 'Débito', icon: Wallet, color: 'text-purple-400' },
  { id: 'cash', label: 'Dinheiro', icon: Banknote, color: 'text-emerald-400' }
];

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
  staticId?: string;
}

interface AdegaInterfaceProps {
  onPlaceOrder?: (order: Order) => void;
  onNavigate?: (view: ViewState) => void;
}

export const AdegaInterface: React.FC<AdegaInterfaceProps> = ({ onPlaceOrder, onNavigate }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [orderSent, setOrderSent] = useState(false);
  const [showMobileCart, setShowMobileCart] = useState(false);
  const [isCheckout, setIsCheckout] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const addToCart = (item: any, category: string) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { 
        id: item.id, 
        name: item.name, 
        price: item.price, 
        quantity: 1, 
        category,
        staticId: item.staticId
      }];
    });
    setOrderSent(false);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0)); 
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const getTotal = () => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  const handleFinishOrder = () => {
    if (!selectedPayment) return;

    setIsSyncing(true);

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 6).toUpperCase(),
      items: cart.map(item => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total: getTotal(),
      paymentMethod: paymentMethods.find(m => m.id === selectedPayment)?.label || 'Não informado',
      status: 'pendente',
      timestamp: Date.now(),
      userName: 'Cliente Vip'
    };

    // Sincronização em Tempo Real simulada
    setTimeout(() => {
      if (onPlaceOrder) onPlaceOrder(newOrder);
      setIsSyncing(false);
      setOrderSent(true);

      setTimeout(() => {
        if (onNavigate) onNavigate(ViewState.DASHBOARD);
        setCart([]);
        setSelectedPayment(null);
        setIsCheckout(false);
        setOrderSent(false);
        setShowMobileCart(false);
      }, 3000);
    }, 1200);
  };

  const filteredCatalog = useMemo(() => {
    return menuCatalog.map(section => ({
      ...section,
      items: section.items.filter(item => 
        (selectedCategory === 'Todos' || section.category.includes(selectedCategory)) &&
        (item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
         item.desc.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    })).filter(section => section.items.length > 0);
  }, [searchTerm, selectedCategory]);

  const CartContent = () => (
    <>
      <div className="p-6 border-b border-white/5 bg-[#0a0a0b] flex items-center justify-between">
        <div className="flex items-center gap-3">
          {isCheckout && !orderSent && (
            <button 
              onClick={() => setIsCheckout(false)}
              className="p-1.5 hover:bg-white/5 rounded-lg text-slate-400 transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          <h3 className="text-white font-bold text-lg flex items-center gap-2">
            <Receipt className="text-amber-500" size={20} />
            {isCheckout ? 'Finalizar Pedido' : 'Sua Comanda'}
          </h3>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {cart.length === 0 && !orderSent ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-600 space-y-4">
            <ShoppingBag size={32} className="opacity-20" />
            <p className="text-sm">Seu carrinho está vazio</p>
          </div>
        ) : !isCheckout ? (
          cart.map((item) => (
            <div key={item.id} className="bg-white/5 rounded-2xl p-3 border border-white/5 flex items-center gap-3 animate-fade-in">
              <div className="w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden bg-slate-900">
                <ProductVisual 
                  productName={item.name}
                  category={item.category}
                  staticId={item.staticId}
                  className="w-full h-full"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-xs font-bold truncate">{item.name}</p>
                <p className="text-amber-500/80 text-[10px] font-mono">{formatCurrency(item.price)}</p>
              </div>
              <div className="flex items-center gap-2 bg-black/40 rounded-lg p-1 border border-white/5">
                <button onClick={() => updateQuantity(item.id, -1)} className="p-1 text-slate-500 hover:text-white transition-colors"><Minus size={10} /></button>
                <span className="text-[10px] font-mono w-4 text-center text-white">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)} className="p-1 text-slate-500 hover:text-white transition-colors"><Plus size={10} /></button>
              </div>
              <button onClick={() => removeFromCart(item.id)} className="text-slate-600 hover:text-rose-500 p-1 transition-colors"><Trash2 size={14} /></button>
            </div>
          ))
        ) : !orderSent ? (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white/[0.02] p-4 rounded-2xl border border-white/5">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-4">Itens Selecionados</span>
              <div className="space-y-2">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between text-[11px]">
                    <span className="text-slate-300">{item.quantity}x {item.name}</span>
                    <span className="text-slate-500 font-mono">{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Pagamento</span>
              <div className="grid grid-cols-2 gap-3">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`flex flex-col items-center justify-center gap-3 p-5 rounded-2xl border transition-all relative overflow-hidden group ${
                      selectedPayment === method.id 
                      ? 'bg-white/10 border-white/20 ring-1 ring-white/10 shadow-[0_0_20px_rgba(255,255,255,0.05)]' 
                      : 'bg-black/20 border-white/5 hover:border-white/10 text-slate-500'
                    }`}
                  >
                    {selectedPayment === method.id && (
                      <div className="absolute top-0 right-0 p-1">
                        <CheckCircle2 size={12} className="text-white" />
                      </div>
                    )}
                    <method.icon size={24} className={selectedPayment === method.id ? method.color : 'text-slate-700 group-hover:text-slate-500'} />
                    <span className={`text-[10px] font-black uppercase tracking-widest ${selectedPayment === method.id ? 'text-white' : ''}`}>
                      {method.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-6 animate-fade-in">
            <div className="relative">
               <div className="absolute inset-0 bg-emerald-500/20 blur-xl animate-pulse rounded-full"></div>
               <div className="relative w-24 h-24 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-2">
                 <ShieldCheck size={48} className="text-emerald-500" />
               </div>
            </div>
            <div>
              <h4 className="text-white font-bold text-xl mb-2">Pedido na Fila!</h4>
              <p className="text-slate-500 text-sm font-light mb-6">
                Sua compra foi enviada automaticamente para a <span className="text-white font-bold">Fila de Aprovação</span> do Administrador.
              </p>
              <button 
                onClick={() => onNavigate && onNavigate(ViewState.DASHBOARD)}
                className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-500 text-black border border-emerald-400 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20"
              >
                <LayoutDashboard size={16} />
                Ver na Fila
              </button>
            </div>
            <div className="flex items-center gap-2 text-slate-600 text-[10px] font-black uppercase tracking-[0.3em]">
               <Zap size={12} className="animate-pulse" />
               Transferência Concluída
            </div>
          </div>
        )}
      </div>

      {!orderSent && (
        <div className="bg-[#0a0a0b] p-6 border-t border-white/5 space-y-4 pb-12 md:pb-6">
          <div className="flex justify-between items-end border-b border-white/5 pb-4">
              <span className="text-slate-500 text-xs uppercase font-bold tracking-widest">{isCheckout ? 'Total a Pagar' : 'Subtotal'}</span>
              <span className="text-3xl font-black text-amber-500 font-mono">
                {formatCurrency(getTotal())}
              </span>
          </div>

          <div className="space-y-3">
            {!isCheckout ? (
              <button 
                onClick={() => setIsCheckout(true)}
                disabled={cart.length === 0}
                className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3
                  ${cart.length === 0 ? 'bg-white/5 text-slate-700 cursor-not-allowed' : 'bg-white text-black hover:bg-amber-400 transform hover:scale-[1.02] shadow-2xl shadow-black/60'}
                `}
              >
                <span>Avançar p/ Pagamento</span>
                <ChevronRight size={16} />
              </button>
            ) : (
              <button 
                onClick={handleFinishOrder}
                disabled={!selectedPayment || isSyncing}
                className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3
                  ${!selectedPayment || isSyncing ? 'bg-white/5 text-slate-700 cursor-not-allowed' : 'bg-emerald-500 text-white hover:bg-emerald-400 transform hover:scale-[1.02] shadow-2xl shadow-emerald-500/30'}
                `}
              >
                {isSyncing ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    <span>Enviando p/ Admin...</span>
                  </>
                ) : (
                  <>
                    <Zap size={18} />
                    <span>Confirmar e Enviar Pedido</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className="flex h-full w-full overflow-hidden bg-[#0a0a0b]">
      <div className="flex-1 flex flex-col h-full min-w-0">
        <div className="p-6 md:p-8 bg-[#0a0a0b]/80 backdrop-blur-xl border-b border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h2 className="text-4xl font-black text-white flex items-center gap-3 tracking-tighter">
                <Wine className="text-amber-500" size={32} />
                Adega <span className="text-slate-700">Flux</span>
              </h2>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.4em] mt-2">Sincronizado com Painel Admin</p>
            </div>
            
            <div className="relative w-full md:w-80 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600 group-focus-within:text-amber-500 transition-colors" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-12 pr-4 py-3 bg-white/5 border border-white/5 rounded-2xl text-white placeholder-slate-700 focus:outline-none focus:border-amber-500/50 transition-all text-sm"
                placeholder="Buscar bebidas..."
              />
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto mt-8 pb-2 scrollbar-hide">
            {['Todos', 'Destilados', 'Cervejas', 'Refrigerantes', 'Gelo'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border
                  ${selectedCategory === cat ? 'bg-white border-transparent text-black' : 'bg-transparent border-white/10 text-slate-500 hover:text-white hover:border-white/30'}
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-12">
          {filteredCatalog.map((section) => (
            <div key={section.category} className="animate-fade-in">
              <div className="flex items-center gap-4 mb-8">
                <span className="text-xs font-black uppercase tracking-[0.5em] text-amber-500/50">{section.category}</span>
                <div className="h-px flex-1 bg-white/5"></div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {section.items.map((item) => (
                  <div key={item.id} className="group bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 rounded-[2rem] p-5 transition-all duration-500 flex flex-col h-full hover:shadow-2xl hover:shadow-black/50">
                    <div className="w-full h-56 rounded-[1.5rem] overflow-hidden mb-6 relative bg-black/40">
                      <ProductVisual 
                        productName={item.name}
                        category={section.category}
                        staticId={item.staticId}
                        className="w-full h-full"
                      />
                      <div className="absolute top-4 right-4">
                        <span className="bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-xl text-xs font-black text-white border border-white/10">
                          {formatCurrency(item.price)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex-1 mb-6">
                      <h4 className="font-bold text-white text-lg mb-1">{item.name}</h4>
                      <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest">{item.desc}</p>
                    </div>

                    <button 
                      onClick={() => addToCart(item, section.category)}
                      className="w-full py-4 rounded-2xl bg-white/5 group-hover:bg-white group-hover:text-black border border-white/5 text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2"
                    >
                      <Plus size={14} />
                      Adicionar
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`
        bg-[#0a0a0b] border-l border-white/5 flex flex-col h-full shadow-2xl transition-all duration-300
        ${showMobileCart ? 'fixed inset-0 w-full z-50' : 'hidden md:flex w-96'}
      `}>
        {showMobileCart && (
          <div className="md:hidden p-4 bg-[#0a0a0b] border-b border-white/5 flex items-center gap-3">
             <button onClick={() => { setShowMobileCart(false); setIsCheckout(false); }} className="p-2 bg-white/5 rounded-xl text-white"><ChevronRight className="rotate-180" size={20} /></button>
             <span className="text-white font-bold">Voltar ao Catálogo</span>
          </div>
        )}
        <CartContent />
      </div>

      {cart.length > 0 && !showMobileCart && (
        <button 
          onClick={() => setShowMobileCart(true)}
          className="md:hidden fixed bottom-24 right-6 bg-amber-500 text-black p-4 rounded-full shadow-2xl z-40 animate-pulse"
        >
          <ShoppingBag size={24} />
          <span className="absolute -top-1 -right-1 bg-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-black">
            {cart.reduce((acc, i) => acc + i.quantity, 0)}
          </span>
        </button>
      )}
    </div>
  );
};
