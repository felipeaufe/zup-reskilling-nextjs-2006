import { Header } from '@/components/header';

export default async function PrivateLayout({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
