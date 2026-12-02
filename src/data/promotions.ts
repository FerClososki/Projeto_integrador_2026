import { Product } from '../types';

const selection = [
  { id: 'promo-abaco', name: 'Ábaco Colorido de Madeira', originalPrice: 89.90, image: require('../../assets/images/products/torre.png'), description: 'Explore números e contagens com contas coloridas. Uma forma divertida de praticar as primeiras operações.', ageRecommendation: '3+ anos', material: 'Madeira e metal', category: 'Educativos & STEM' },
  { id: 'promo-tangram', name: 'Tangram Criativo', originalPrice: 49.90, image: require('../../assets/images/products/quebra-cabeca.png'), description: 'Combine peças geométricas de madeira para criar figuras e explorar cores. As duas faces das peças oferecem novas possibilidades para brincar.', ageRecommendation: '2+ anos', pieces: 8, material: 'Madeira', category: 'Educativos & STEM' },
  { id: 'promo-formas', name: 'Tabuleiro de Encaixe de Formas', originalPrice: 79.90, image: require('../../assets/images/products/montar.png'), description: 'Encaixe círculos, triângulos e retângulos coloridos no tabuleiro. Uma brincadeira para explorar formas e exercitar a coordenação motora.', ageRecommendation: '18+ meses', pieces: 7, material: 'Madeira', category: 'Educativos & STEM' },
  { id: 'promo-numeros', name: 'Números de Madeira para Contar', originalPrice: 59.90, image: require('../../assets/images/products/numeros.png'), description: 'Tabuleiro com números e peças coloridas para encaixar, reconhecer os algarismos e brincar com as primeiras contagens.', ageRecommendation: '3+ anos', pieces: 21, material: 'Madeira', category: 'Educativos & STEM' },
  { id: 'promo-boneca', name: 'Boneca com Vestido Rosa', originalPrice: 119.90, image: require('../../assets/images/products/boneca.png'), description: 'Boneca com vestido rosa e cabelos para inventar penteados e histórias. Uma companhia para brincar de cuidar e soltar a imaginação.', ageRecommendation: '3+ anos', material: 'Plástico e tecido', category: 'Bonecas & Bebês' },
  { id: 'promo-cha', name: 'Conjunto de Chá Divertido', originalPrice: 99.90, image: require('../../assets/images/products/cafe.png'), description: 'Bule colorido com xícara e pires para organizar um chá de faz de conta e criar histórias com os amigos.', ageRecommendation: '3+ anos', material: 'Plástico', category: 'Fantasia & Faz de Conta' },
  { id: 'promo-escavadeira', name: 'Escavadeira de Brinquedo', originalPrice: 149.90, image: require('../../assets/images/products/carrinho.png'), description: 'Escavadeira amarela com rodas e braço de escavação para imaginar obras, construir cenários e inventar aventuras.', ageRecommendation: '3+ anos', material: 'Plástico e metal', category: 'Carrinhos & Pistas' },
  { id: 'promo-coelho', name: 'Coelho de Madeira para Empilhar', originalPrice: 69.90, image: require('../../assets/images/products/torre-coelho.png'), description: 'Coelhinho de madeira com peças para empilhar. Uma brincadeira de encaixe que convida a explorar tamanhos e sequências.', ageRecommendation: '3+ anos', material: 'Madeira', category: 'Educativos & STEM' },
  { id: 'promo-medico', name: 'Maleta de Médico Infantil', originalPrice: 89.90, image: require('../../assets/images/products/kit-medico.png'), description: 'Maleta com acessórios de brinquedo para brincar de consultório, cuidar dos bonecos e criar histórias de faz de conta.', ageRecommendation: '3+ anos', material: 'Plástico', category: 'Fantasia & Faz de Conta' },
];

export const promotionProducts: Product[] = selection.map(product => ({
  ...product,
  price: Math.round(product.originalPrice * 60) / 100,
  rating: 0,
  reviewsCount: 0,
}));
