import { getAllCoffees } from '@/database/coffee';

export async function GET() {
  const coffees = getAllCoffees();

  return new Response(JSON.stringify(coffees), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
