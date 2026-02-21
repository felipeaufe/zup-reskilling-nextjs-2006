import 'server-only';

export type Coffee = {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  tipo: string;
  intensidade: number;
  origemGrao: string;
  volumeMl: number;
  disponivel: boolean;
  categoria: string;
  linkImagem: string;
};

export function getAllCoffees(): Coffee[] {
  return coffees;
}

export function getCoffeeById(id: string): Coffee | undefined {
  return coffees.find((c) => c.id === id);
}

const coffees: Coffee[] = [
  {
    id: 'coffee-001',
    nome: 'Espresso Clássico',
    descricao:
      'Café intenso e encorpado, extraído na pressão ideal para realçar notas de chocolate amargo e caramelo.',
    preco: 7.9,
    tipo: 'Quente',
    intensidade: 5,
    origemGrao: 'Blend Brasil',
    volumeMl: 35,
    disponivel: true,
    categoria: 'Tradicional',
    linkImagem: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3',
  },
  {
    id: 'coffee-002',
    nome: 'Cappuccino Cremoso',
    descricao:
      'Espresso com leite vaporizado e uma camada generosa de espuma cremosa, finalizado com chocolate em pó.',
    preco: 14.9,
    tipo: 'Quente',
    intensidade: 3,
    origemGrao: 'Blend Especial da Casa',
    volumeMl: 200,
    disponivel: true,
    categoria: 'Com Leite',
    linkImagem: 'https://images.unsplash.com/photo-1770494347735-4a6b50086124',
  },
  {
    id: 'coffee-003',
    nome: 'Latte Baunilha',
    descricao:
      'Espresso suave com leite vaporizado e toque delicado de xarope natural de baunilha.',
    preco: 16.5,
    tipo: 'Quente',
    intensidade: 2,
    origemGrao: 'Arábica 100%',
    volumeMl: 250,
    disponivel: true,
    categoria: 'Especial',
    linkImagem: 'https://images.unsplash.com/photo-1647200172013-01ba3d595aae',
  },
  {
    id: 'coffee-004',
    nome: 'Mocha Artesanal',
    descricao:
      'Combinação equilibrada de espresso, leite vaporizado e chocolate meio amargo derretido.',
    preco: 17.9,
    tipo: 'Quente',
    intensidade: 4,
    origemGrao: 'Blend Premium',
    volumeMl: 220,
    disponivel: true,
    categoria: 'Chocolate',
    linkImagem:
      'https://images.pexels.com/photos/2396220/pexels-photo-2396220.jpeg',
  },
  {
    id: 'coffee-005',
    nome: 'Affogato Italiano',
    descricao:
      'Uma bola de sorvete de creme coberta com espresso quente recém extraído.',
    preco: 18.5,
    tipo: 'Quente',
    intensidade: 4,
    origemGrao: 'Blend Intenso',
    volumeMl: 120,
    disponivel: true,
    categoria: 'Sobremesa',
    linkImagem: 'https://images.unsplash.com/photo-1696522692156-7340b681c3bb',
  },
  {
    id: 'coffee-006',
    nome: 'Macchiato Caramelo',
    descricao:
      'Espresso marcado com espuma de leite e finalizado com calda de caramelo artesanal.',
    preco: 15.5,
    tipo: 'Quente',
    intensidade: 4,
    origemGrao: 'Blend Especial',
    volumeMl: 150,
    disponivel: true,
    categoria: 'Especial',
    linkImagem: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c',
  },
];
