import { getCoffeeBySlug, getAllCoffees } from '@/database/coffee';
import { Highlight } from '@/components/product/highlight';
import { Thermometer, Zap } from 'lucide-react';
import { Hero } from '@/components/product/hero';
import Breadcrumb from '@/components/breadcrumb';

type Props = {
  readonly params: Promise<{
    readonly slug: string;
  }>;
};

// revalida a cada 60 segundos
export const revalidate = 60;

// Gera todas as páginas de produtos no build time
export async function generateStaticParams() {
  const coffees = getAllCoffees();

  return coffees.map((coffee) => ({
    slug: coffee.slug,
  }));
}

export default async function Product({ params }: Readonly<Props>) {
  const { slug } = await params;
  const item = getCoffeeBySlug(slug);

  if (!item) {
    return <div>Product not found</div>;
  }

  const breadCrumbItems = [
    { label: 'Home', href: '/' },
    { label: item.nome || 'Produto' },
  ];

  const infoList = [
    {
      label: 'Temperatura',
      value: item.tipo,
      icon: <Thermometer absoluteStrokeWidth size={48} />,
    },
    {
      label: 'Intensidade',
      value: `Nível: ${item.intensidade}`,
      icon: <Zap absoluteStrokeWidth size={48} />,
    },
  ];

  return (
    <main className="container">
      <Breadcrumb items={breadCrumbItems} />
      <Hero item={item} />
      <Highlight list={infoList} />
    </main>
  );
}
