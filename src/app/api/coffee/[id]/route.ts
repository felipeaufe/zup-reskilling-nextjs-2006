import { getCoffeeById } from '@/database/coffee';

type Params = {
  params: {
    id: string;
  };
};

export async function GET(_request: Request, { params }: Params) {
  const { id } = params;
  const coffee = getCoffeeById(id);

  if (!coffee) {
    return new Response(JSON.stringify({ message: 'Not found' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return new Response(JSON.stringify(coffee), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}
