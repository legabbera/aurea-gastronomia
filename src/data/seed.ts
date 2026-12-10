import { Dish, KitchenOrderItem, StaffUser, TableSession } from '../types/aurea';

export const STAFF_USERS: StaffUser[] = [
  {
    id: 'usr-owner',
    name: 'Helena Montalvo',
    email: 'helena@aureagastronomia.com.br',
    role: 'owner',
    roleLabel: 'Dono / Gerente',
    initials: 'HM',
    avatarUrl:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'usr-cashier',
    name: 'Beatriz Alencar',
    email: 'caixa@aureagastronomia.com.br',
    role: 'cashier',
    roleLabel: 'Caixa & Salão',
    initials: 'BA',
    avatarUrl:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'usr-waiter',
    name: 'Carlos Silva',
    email: 'carlos.salao@aureagastronomia.com.br',
    role: 'waiter',
    roleLabel: 'Garçom Sênior',
    initials: 'CS',
    avatarUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  },
  {
    id: 'usr-kitchen',
    name: 'Chef Rodrigo Vance',
    email: 'cozinha@aureagastronomia.com.br',
    role: 'kitchen',
    roleLabel: 'Cozinha (KDS)',
    initials: 'RV',
    avatarUrl:
      'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=200&q=80',
  },
];

export const INITIAL_DISHES: Dish[] = [
  // 4 PRATOS PRINCIPAIS DO DIA (LINHA DE 4 COLUNAS NO TABLET)
  {
    id: 'dish-wagyu',
    name: 'Bife Ancho Wagyu na Brasa',
    subtitle: 'Mousseline de baroa trufada & jus de vinho tinto',
    category: 'Principais',
    station: 'Grelha & Carnes',
    price: 218,
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
    tag: "Chef's Choice",
    isDailySpecial: true,
    available: true,
    sensoryDescription:
      'Corte nobre de marmoreio intenso selado em parrilla de carvão de acácia, crosta caramelizada crocante por fora e interior suculento que derrete ao toque do garfo.',
    ingredients: [
      'Ancho Wagyu A4 (320g)',
      'Batata baroa orgânica',
      'Azeite de trufa negra',
      'Redução de Merlot e tutano',
      'Flor de sal de Mossoró',
    ],
    allergens: ['Lactose (manteiga na mousseline)'],
    prepMethod: 'Selado em brasa a 380°C • Servido ao ponto menos (54°C)',
    prepMinutes: 24,
    pairingSuggestion: 'Cabernet Sauvignon Reserva — Vale dos Vinhedos',
  },
  {
    id: 'dish-risoto',
    name: 'Risoto Nero de Lagostim',
    subtitle: 'Arroz Carnaroli, tinta de lula & limão siciliano',
    category: 'Massas & Risotos',
    station: 'Massas & Molhos',
    price: 174,
    image:
      'https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=900&q=80',
    tag: 'Sem Glúten',
    isDailySpecial: true,
    available: true,
    sensoryDescription:
      'Cremoso, brilhante e aveludado, com notas minerais da tinta de lula fresca equilibradas pela doçura do lagostim grelhado na manteiga noisette e raspas cítricas.',
    ingredients: [
      'Arroz Carnaroli envelhecido',
      'Lagostim inteiro grelhado',
      'Tinta de lula artesanal',
      'Fumet de crustáceos',
      'Zest de limão siciliano',
    ],
    allergens: ['Frutos do mar / Crustáceos', 'Lactose'],
    prepMethod: 'Cocção lenta em bisque aromática • Finalizado al dente',
    prepMinutes: 22,
    pairingSuggestion: 'Chardonnay Barricado ou Espumante Brut Nature',
  },
  {
    id: 'dish-pato',
    name: 'Magret de Pato ao Porto',
    subtitle: 'Pele pururucada, purê de maçã verde & figos assados',
    category: 'Principais',
    station: 'Grelha & Carnes',
    price: 162,
    image:
      'https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?auto=format&fit=crop&w=900&q=80',
    tag: 'Assinatura',
    isDailySpecial: true,
    available: true,
    sensoryDescription:
      'Peito de pato com pele dourada extremamente crocante contrastando com carne rosada macia e molho adocicado de Vinho do Porto Tawny 10 Anos e especiarias.',
    ingredients: [
      'Magret de pato caipira (280g)',
      'Vinho do Porto Tawny',
      'Figo roxo caramelizado',
      'Maçã Granny Smith',
      'Tomilho-limão fresco',
    ],
    allergens: ['Sulfitos (redução de vinho)', 'Lactose'],
    prepMethod: 'Gordura renderizada a frio + finalização em forno combinado',
    prepMinutes: 25,
    pairingSuggestion: 'Pinot Noir — Bourgogne ou Serra Gaúcha',
  },
  {
    id: 'dish-ravioli',
    name: 'Ravioli de Burrata & Tartufo',
    subtitle: 'Massa fresca artesanal, manteiga de sálvia & lâminas de trufa',
    category: 'Massas & Risotos',
    station: 'Massas & Molhos',
    price: 138,
    image:
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80',
    tag: 'Vegetariano',
    isDailySpecial: true,
    available: true,
    sensoryDescription:
      'Massa sedosa de gemas caipiras recheada com coração cremoso de burrata pugliese, envolvida em emulsão aromática de manteiga clarificada, sálvia crocante e trufa negra.',
    ingredients: [
      'Farinha 00 italiana & ovos caipiras',
      'Burrata artesanal',
      'Trufa negra em lâminas',
      'Sálvia fresca',
      'Grana Padano 24 meses',
    ],
    allergens: ['Glúten', 'Lactose', 'Ovos'],
    prepMethod: 'Massa aberta diariamente • Emulsão na frigideira por 4 min',
    prepMinutes: 16,
    pairingSuggestion: 'Sangiovese ou Nebbiolo elegante',
  },

  // PRATOS COMPLEMENTARES DO CARDÁPIO (SEED COMPLETO: 8 PRATOS SOFISTICADOS)
  {
    id: 'dish-crudo',
    name: 'Crudo de Atum Bluefin & Yuzu',
    subtitle: 'Leche de tigre cítrico, ovas de tobiko & gergelim tostado',
    category: 'Entradas',
    station: 'Garde Manger',
    price: 94,
    image:
      'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80',
    tag: 'Fresco & Sem Glúten',
    isDailySpecial: false,
    available: true,
    sensoryDescription:
      'Lombo de atum cortado em lâminas espessas com acidez vibrante de yuzu japonês, toque picante suave de pimenta dedo-de-moça e crocância delicada das ovas.',
    ingredients: ['Atum Bluefin fresco', 'Sumo de Yuzu', 'Ovas Tobiko', 'Rabanete melancia', 'Azeite de coentro'],
    allergens: ['Peixes', 'Gergelim'],
    prepMethod: 'Corte sashimi na hora • Servido sobre gelo britado a 4°C',
    prepMinutes: 10,
    pairingSuggestion: 'Sauvignon Blanc ou Gin Tônica Botânico',
  },
  {
    id: 'dish-tartar',
    name: 'Steak Tartare Trufado na Ponta da Faca',
    subtitle: 'Mignon maturado, gema curada em shoyu & brioche tostado',
    category: 'Entradas',
    station: 'Garde Manger',
    price: 88,
    image:
      'https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=900&q=80',
    tag: 'Clássico da Casa',
    isDailySpecial: false,
    available: true,
    sensoryDescription:
      'Filé mignon picado manualmente na faca para preservar textura, temperado com alcaparras francesas, mostarda Dijon e gema curada cremosa.',
    ingredients: ['Filé mignon central', 'Mostarda Dijon ancienne', 'Alcaparras nonpareilles', 'Gema curada 48h', 'Pão brioche amanteigado'],
    allergens: ['Glúten (brioche)', 'Ovos', 'Mostarda', 'Soja'],
    prepMethod: 'Preparo a frio em bowl resfriado na hora do pedido',
    prepMinutes: 12,
    pairingSuggestion: 'Champagne Brut ou Syrah leve',
  },
  {
    id: 'dish-robalo',
    name: 'Robalo em Crosta de Pistache',
    subtitle: 'Velouté de espumante & aspargos verdes grelhados',
    category: 'Principais',
    station: 'Grelha & Carnes',
    price: 168,
    image:
      'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=80',
    tag: 'Leve',
    isDailySpecial: false,
    available: true,
    sensoryDescription:
      'Posta alta de robalo selvagem com crosta aromática de pistache iraniano e limão, repousada sobre molho sedoso de espumante.',
    ingredients: ['Robalo selvagem (240g)', 'Pistache torrado', 'Espumante Brut', 'Aspargos frescos', 'Manteiga francesa'],
    allergens: ['Peixes', 'Oleaginosas (pistache)', 'Lactose'],
    prepMethod: 'Selado em frigideira antiaderente e finalizado sob salamandra',
    prepMinutes: 20,
    pairingSuggestion: 'Albariño ou Pinot Grigio',
  },
  {
    id: 'dish-millefeuille',
    name: 'Mil-Folhas de Baunilha Bourbon & Caramelo Salgado',
    subtitle: 'Massa folhada invertida caramelizada & creme diplomata',
    category: 'Sobremesas',
    station: 'Confeitaria',
    price: 54,
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80',
    tag: 'Sobremesa Assinatura',
    isDailySpecial: false,
    available: true,
    sensoryDescription:
      'Camadas ultrafinas de massa folhada caramelizada com açúcar mascavo que estalam ao corte, alternadas com creme leve de fava de baunilha de Madagascar.',
    ingredients: ['Massa folhada francesa', 'Fava de baunilha Bourbon', 'Creme de leite fresco', 'Flor de sal', 'Caramelo âmbar'],
    allergens: ['Glúten', 'Lactose', 'Ovos'],
    prepMethod: 'Montado na hora do pedido para preservar crocância extrema',
    prepMinutes: 9,
    pairingSuggestion: 'Vinho Sauternes ou Espresso Duplo',
  },
];

export const INITIAL_TABLES: TableSession[] = Array.from({ length: 20 }, (_, i) => {
  const num = i + 1;
  if (num === 2) {
    return {
      tableNumber: 2,
      status: 'Ocupada',
      guestName: 'Mesa Sr. Eduardo',
      guestsCount: 2,
      waiterName: 'Carlos Silva',
      openedAt: Date.now() - 42 * 60000,
    };
  }
  if (num === 4) {
    return {
      tableNumber: 4,
      status: 'Ocupada',
      guestName: 'Aniversário Juliana',
      guestsCount: 4,
      waiterName: 'Carlos Silva',
      openedAt: Date.now() - 28 * 60000,
    };
  }
  if (num === 7) {
    return {
      tableNumber: 7,
      status: 'Conta Solicitada',
      guestName: 'Dr. Henrique & Convidados',
      guestsCount: 3,
      waiterName: 'Carlos Silva',
      openedAt: Date.now() - 75 * 60000,
    };
  }
  if (num === 11) {
    return {
      tableNumber: 11,
      status: 'Ocupada',
      guestName: 'Mesa Corporativa',
      guestsCount: 4,
      waiterName: 'Carlos Silva',
      openedAt: Date.now() - 18 * 60000,
    };
  }
  if (num === 15) {
    return {
      tableNumber: 15,
      status: 'Ocupada',
      guestName: 'Casal Reserva VIP',
      guestsCount: 2,
      waiterName: 'Carlos Silva',
      openedAt: Date.now() - 12 * 60000,
    };
  }
  return { tableNumber: num, status: 'Livre' };
});

const now = Date.now();

export const INITIAL_ORDERS: KitchenOrderItem[] = [
  {
    id: 'kds-101',
    tableNumber: 4,
    guestLabel: 'Aniversário Juliana',
    dishId: 'dish-wagyu',
    dishName: 'Bife Ancho Wagyu na Brasa',
    station: 'Grelha & Carnes',
    unitPrice: 218,
    quantity: 2,
    notes: '1 Ao ponto menos • 1 Bem passado sem cebola',
    waiterName: 'Carlos Silva',
    status: 'Em Preparo',
    createdAt: now - 14 * 60000,
    prepStartedAt: now - 11 * 60000,
    targetMinutes: 24,
    printedAt: now - 14 * 60000,
  },
  {
    id: 'kds-102',
    tableNumber: 11,
    guestLabel: 'Mesa Corporativa',
    dishId: 'dish-risoto',
    dishName: 'Risoto Nero de Lagostim',
    station: 'Massas & Molhos',
    unitPrice: 174,
    quantity: 2,
    notes: 'Sem pimenta na finalização • Limão à parte',
    waiterName: 'Carlos Silva',
    status: 'Pendente',
    createdAt: now - 4 * 60000,
    targetMinutes: 22,
  },
  {
    id: 'kds-103',
    tableNumber: 2,
    guestLabel: 'Mesa Sr. Eduardo',
    dishId: 'dish-crudo',
    dishName: 'Crudo de Atum Bluefin & Yuzu',
    station: 'Garde Manger',
    unitPrice: 94,
    quantity: 1,
    notes: 'Servir imediatamente — Entrada VIP',
    waiterName: 'Carlos Silva',
    status: 'Pronto para Servir',
    createdAt: now - 16 * 60000,
    prepStartedAt: now - 14 * 60000,
    readyAt: now - 2 * 60000,
    targetMinutes: 10,
    printedAt: now - 16 * 60000,
  },
  {
    id: 'kds-104',
    tableNumber: 15,
    guestLabel: 'Casal Reserva VIP',
    dishId: 'dish-pato',
    dishName: 'Magret de Pato ao Porto',
    station: 'Grelha & Carnes',
    unitPrice: 162,
    quantity: 1,
    notes: 'Molho do Porto à parte • Pele bem crocante',
    waiterName: 'Carlos Silva',
    status: 'Pronto para Servir',
    createdAt: now - 26 * 60000,
    prepStartedAt: now - 23 * 60000,
    readyAt: now - 1 * 60000,
    targetMinutes: 25,
    printedAt: now - 26 * 60000,
  },
  {
    id: 'kds-105',
    tableNumber: 7,
    guestLabel: 'Dr. Henrique & Convidados',
    dishId: 'dish-ravioli',
    dishName: 'Ravioli de Burrata & Tartufo',
    station: 'Massas & Molhos',
    unitPrice: 138,
    quantity: 3,
    notes: 'Já servido na mesa',
    waiterName: 'Carlos Silva',
    status: 'Entregue',
    createdAt: now - 58 * 60000,
    prepStartedAt: now - 54 * 60000,
    readyAt: now - 38 * 60000,
    targetMinutes: 16,
    printedAt: now - 58 * 60000,
  },
  {
    id: 'kds-106',
    tableNumber: 7,
    guestLabel: 'Dr. Henrique & Convidados',
    dishId: 'dish-millefeuille',
    dishName: 'Mil-Folhas de Baunilha Bourbon & Caramelo Salgado',
    station: 'Confeitaria',
    unitPrice: 54,
    quantity: 2,
    notes: 'Já servido na mesa',
    waiterName: 'Carlos Silva',
    status: 'Entregue',
    createdAt: now - 32 * 60000,
    prepStartedAt: now - 30 * 60000,
    readyAt: now - 21 * 60000,
    targetMinutes: 9,
    printedAt: now - 32 * 60000,
  },
];

export function formatBRL(val: number): string {
  return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
