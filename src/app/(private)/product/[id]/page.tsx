import { getCoffeeById } from '@/database/coffee';
import { Highlight } from '@/components/product/highlight';
import { Thermometer, Zap } from 'lucide-react';
import { Hero } from '@/components/product/hero';
import Breadcrumb from '@/components/breadcrumb';

type Props = {
  readonly params: {
    readonly id: string;
  };
};

export default async function Product({ params }: Readonly<Props>) {
  const { id } = params;
  const item = getCoffeeById(id);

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
