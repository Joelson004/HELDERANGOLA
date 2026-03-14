import { Category } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 'electronics',
    name: 'Electrónicos',
    icon: 'Smartphone',
    subcategories: ['Smartphones', 'Computadores', 'Telemóveis usados', 'Smart TV', 'Smartwatch', 'PlayStation', 'Xbox', 'Smart Ring']
  },
  {
    id: 'womens-fashion',
    name: 'Moda Feminina',
    icon: 'ShoppingBag',
    subcategories: ['Vestidos', 'Blusas', 'Calças', 'Saias', 'Sapatos femininos']
  },
  {
    id: 'mens-fashion',
    name: 'Moda Masculina',
    icon: 'User',
    subcategories: ['Camisas', 'Calças', 'Casacos', 'Sapatos masculinos']
  },
  {
    id: 'sneakers',
    name: 'Sapatilhas',
    icon: 'Footprints',
    subcategories: ['Sapatilhas de corrida', 'Sapatilhas casuais', 'Sapatilhas desportivas']
  },
  {
    id: 'audio',
    name: 'Áudio',
    icon: 'Headphones',
    subcategories: ['Auscultadores', 'Colunas Bluetooth', 'Microfones', 'Equipamento de som']
  },
  {
    id: 'video',
    name: 'Vídeo',
    icon: 'Video',
    subcategories: ['Câmaras', 'Projectores', 'Equipamento de gravação', 'Acessórios de vídeo']
  },
  {
    id: 'accessories',
    name: 'Acessórios',
    icon: 'Watch',
    subcategories: ['Capas de telemóvel', 'Carregadores', 'Relógios', 'Óculos']
  },
  {
    id: 'miscellaneous',
    name: 'Diversos',
    icon: 'MoreHorizontal',
    subcategories: ['Produtos usados', 'Itens variados', 'Promoções']
  }
];

export const COLORS = {
  primary: '#000000',
  secondary: '#D4AF37', // Gold
  accent: '#FFFFFF'
};

export const PAYMENT_METHODS = [
  'Multicaixa Express',
  'PayPay',
  'Transferência Bancária',
  'Dinheiro na entrega'
];

export const DELIVERY_METHODS = [
  'Entrega por estafeta',
  'Levantamento com o vendedor',
  'Entrega local em Angola'
];
