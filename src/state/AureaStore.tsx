import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ClosedReceipt,
  Dish,
  KitchenOrderItem,
  OrderStatus,
  PaymentMethod,
  StaffUser,
  TableSession,
  UserRole,
} from '../types/aurea';
import {
  INITIAL_DISHES,
  INITIAL_ORDERS,
  INITIAL_TABLES,
  STAFF_USERS,
  formatBRL,
} from '../data/seed';

export type AppScreen = 'splash' | 'login' | 'workspace';

interface AureaPersistedState {
  dishes: Dish[];
  tables: TableSession[];
  orders: KitchenOrderItem[];
  closedReceipts: ClosedReceipt[];
  autoPrintOnSend: boolean;
  soundEnabled: boolean;
}

interface AureaContextValue {
  screen: AppScreen;
  setScreen: (s: AppScreen) => void;
  currentUser: StaffUser | null;
  activeView: UserRole;
  setActiveView: (r: UserRole) => void;
  loginAsRole: (role: UserRole) => void;
  loginWithCredentials: (email: string) => void;
  logout: () => void;
  dishes: Dish[];
  toggleDishDailySpecial: (dishId: string) => void;
  toggleDishAvailable: (dishId: string) => void;
  tables: TableSession[];
  orders: KitchenOrderItem[];
  closedReceipts: ClosedReceipt[];
  autoPrintOnSend: boolean;
  setAutoPrintOnSend: (v: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (v: boolean) => void;
  activePrintOrder: KitchenOrderItem | null;
  setActivePrintOrder: (o: KitchenOrderItem | null) => void;
  sendOrderToKitchen: (payload: {
    tableNumber: number;
    guestLabel?: string;
    dish: Dish;
    quantity: number;
    notes: string;
  }) => KitchenOrderItem;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  markOrderPrinted: (orderId: string) => void;
  closeTableAccount: (
    tableNumber: number,
    paymentMethod: PaymentMethod,
    includeServiceFee: boolean
  ) => ClosedReceipt | null;
  toastMsg: string | null;
  showToast: (msg: string) => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'aurea-gastronomia-state-v1';
const BROADCAST_NAME = 'aurea-gastronomia-sync';

const AureaContext = createContext<AureaContextValue | null>(null);

function playChime(type: 'new-order' | 'ready') {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';

    const now = ctx.currentTime;
    if (type === 'new-order') {
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.setValueAtTime(880, now + 0.12); // A5
    } else {
      osc.frequency.setValueAtTime(659.25, now); // E5
      osc.frequency.setValueAtTime(987.77, now + 0.12); // B5
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc.start(now);
    osc.stop(now + 0.38);
  } catch {
    // Audio blocked prior to user interaction
  }
}

function getDefaultState(): AureaPersistedState {
  return {
    dishes: INITIAL_DISHES,
    tables: INITIAL_TABLES,
    orders: INITIAL_ORDERS,
    closedReceipts: [
      {
        id: 'rec-001',
        tableNumber: 9,
        guestName: 'Mesa Degustação',
        items: [],
        subtotal: 640,
        serviceFee: 64,
        total: 704,
        paymentMethod: 'Cartão Crédito',
        closedAt: Date.now() - 95 * 60000,
        cashierName: 'Beatriz Alencar',
      },
    ],
    autoPrintOnSend: false,
    soundEnabled: true,
  };
}

export function AureaProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<AppScreen>('splash');
  const [currentUser, setCurrentUser] = useState<StaffUser | null>(null);
  const [activeView, setActiveView] = useState<UserRole>('waiter');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [activePrintOrder, setActivePrintOrder] = useState<KitchenOrderItem | null>(
    null
  );

  const [state, setState] = useState<AureaPersistedState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as AureaPersistedState;
    } catch {
      // ignore storage errors
    }
    return getDefaultState();
  });

  const syncPersist = (next: AureaPersistedState) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      if (typeof BroadcastChannel !== 'undefined') {
        const ch = new BroadcastChannel(BROADCAST_NAME);
        ch.postMessage(next);
        ch.close();
      }
    } catch {
      // ignore
    }
  };

  const updateState = (updater: (prev: AureaPersistedState) => AureaPersistedState) => {
    setState((prev) => {
      const next = updater(prev);
      syncPersist(next);
      return next;
    });
  };

  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const ch = new BroadcastChannel(BROADCAST_NAME);
    ch.onmessage = (ev) => {
      if (ev.data) setState(ev.data as AureaPersistedState);
    };
    return () => ch.close();
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 3600);
  };

  const loginAsRole = (role: UserRole) => {
    const user = STAFF_USERS.find((u) => u.role === role) || STAFF_USERS[2];
    setCurrentUser(user);
    setActiveView(user.role);
    setScreen('workspace');
    showToast(`Bem-vindo(a), ${user.name} (${user.roleLabel}).`);
  };

  const loginWithCredentials = (email: string) => {
    const lower = email.toLowerCase();
    const matched =
      STAFF_USERS.find((u) => lower.includes(u.role) || u.email === lower) ||
      STAFF_USERS[0];
    loginAsRole(matched.role);
  };

  const logout = () => {
    setCurrentUser(null);
    setScreen('login');
  };

  const sendOrderToKitchen: AureaContextValue['sendOrderToKitchen'] = ({
    tableNumber,
    guestLabel,
    dish,
    quantity,
    notes,
  }) => {
    const waiterName = currentUser?.name || 'Carlos Silva';
    const newOrder: KitchenOrderItem = {
      id: `kds-${Date.now().toString().slice(-5)}`,
      tableNumber,
      guestLabel: guestLabel?.trim() || undefined,
      dishId: dish.id,
      dishName: dish.name,
      station: dish.station,
      unitPrice: dish.price,
      quantity,
      notes: notes.trim() || 'Padrão da casa',
      waiterName,
      status: 'Pendente',
      createdAt: Date.now(),
      targetMinutes: dish.prepMinutes,
      printedAt: state.autoPrintOnSend ? Date.now() : null,
    };

    updateState((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      tables: prev.tables.map((t) =>
        t.tableNumber === tableNumber
          ? {
              ...t,
              status: t.status === 'Livre' ? 'Ocupada' : t.status,
              guestName: guestLabel?.trim() || t.guestName || `Mesa ${String(tableNumber).padStart(2, '0')}`,
              waiterName,
              openedAt: t.openedAt ?? Date.now(),
            }
          : t
      ),
    }));

    if (state.soundEnabled) playChime('new-order');

    if (state.autoPrintOnSend) {
      setActivePrintOrder(newOrder);
    }

    showToast(
      `🔥 Enviado para Cozinha: ${quantity}x ${dish.name} • Mesa ${String(tableNumber).padStart(2, '0')} (${formatBRL(dish.price * quantity)})`
    );

    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const target = state.orders.find((o) => o.id === orderId);
    updateState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => {
        if (o.id !== orderId) return o;
        return {
          ...o,
          status,
          prepStartedAt:
            status === 'Em Preparo' && !o.prepStartedAt ? Date.now() : o.prepStartedAt,
          readyAt: status === 'Pronto para Servir' ? Date.now() : o.readyAt,
        };
      }),
    }));

    if (status === 'Pronto para Servir' && state.soundEnabled) {
      playChime('ready');
    }

    if (target) {
      showToast(
        status === 'Pronto para Servir'
          ? `🔔 Boqueta: Mesa ${String(target.tableNumber).padStart(2, '0')} — ${target.dishName} PRONTO para servir!`
          : `Status atualizado: ${target.dishName} (${status}).`
      );
    }
  };

  const markOrderPrinted = (orderId: string) => {
    updateState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId ? { ...o, printedAt: Date.now() } : o
      ),
    }));
  };

  const closeTableAccount = (
    tableNumber: number,
    paymentMethod: PaymentMethod,
    includeServiceFee: boolean
  ): ClosedReceipt | null => {
    const tableOrders = state.orders.filter((o) => o.tableNumber === tableNumber);
    if (tableOrders.length === 0) return null;

    const subtotal = tableOrders.reduce(
      (acc, o) => acc + o.unitPrice * o.quantity,
      0
    );
    const serviceFee = includeServiceFee ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
    const total = subtotal + serviceFee;
    const tableInfo = state.tables.find((t) => t.tableNumber === tableNumber);

    const receipt: ClosedReceipt = {
      id: `rec-${Date.now().toString().slice(-5)}`,
      tableNumber,
      guestName: tableInfo?.guestName,
      items: tableOrders,
      subtotal,
      serviceFee,
      total,
      paymentMethod,
      closedAt: Date.now(),
      cashierName: currentUser?.name || 'Beatriz Alencar',
    };

    updateState((prev) => ({
      ...prev,
      orders: prev.orders.filter((o) => o.tableNumber !== tableNumber),
      tables: prev.tables.map((t) =>
        t.tableNumber === tableNumber
          ? { tableNumber, status: 'Livre' }
          : t
      ),
      closedReceipts: [receipt, ...prev.closedReceipts],
    }));

    showToast(
      `✅ Mesa ${String(tableNumber).padStart(2, '0')} fechada (${formatBRL(total)} • ${paymentMethod}).`
    );

    return receipt;
  };

  const toggleDishDailySpecial = (dishId: string) => {
    updateState((prev) => ({
      ...prev,
      dishes: prev.dishes.map((d) =>
        d.id === dishId ? { ...d, isDailySpecial: !d.isDailySpecial } : d
      ),
    }));
  };

  const toggleDishAvailable = (dishId: string) => {
    updateState((prev) => ({
      ...prev,
      dishes: prev.dishes.map((d) =>
        d.id === dishId ? { ...d, available: !d.available } : d
      ),
    }));
  };

  const resetDemoData = () => {
    const fresh = getDefaultState();
    setState(fresh);
    syncPersist(fresh);
    showToast('🔄 Dados de demonstração restaurados com sucesso.');
  };

  return (
    <AureaContext.Provider
      value={{
        screen,
        setScreen,
        currentUser,
        activeView,
        setActiveView,
        loginAsRole,
        loginWithCredentials,
        logout,
        dishes: state.dishes,
        toggleDishDailySpecial,
        toggleDishAvailable,
        tables: state.tables,
        orders: state.orders,
        closedReceipts: state.closedReceipts,
        autoPrintOnSend: state.autoPrintOnSend,
        setAutoPrintOnSend: (v) =>
          updateState((prev) => ({ ...prev, autoPrintOnSend: v })),
        soundEnabled: state.soundEnabled,
        setSoundEnabled: (v) =>
          updateState((prev) => ({ ...prev, soundEnabled: v })),
        activePrintOrder,
        setActivePrintOrder,
        sendOrderToKitchen,
        updateOrderStatus,
        markOrderPrinted,
        closeTableAccount,
        toastMsg,
        showToast,
        resetDemoData,
      }}
    >
      {children}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-[90] max-w-md rounded-xl border border-[#C59B27]/50 bg-[#1E1E1E]/95 px-4 py-3 text-sm font-medium text-[#F5F2EB] shadow-2xl backdrop-blur-md">
          {toastMsg}
        </div>
      )}
    </AureaContext.Provider>
  );
}

export function useAurea() {
  const ctx = useContext(AureaContext);
  if (!ctx) throw new Error('useAurea deve ser usado dentro de AureaProvider');
  return ctx;
}
