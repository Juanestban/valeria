import { TopNav } from '@/components/TopNav';

export default function AppLayout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <TopNav />
      <main className="main">{children}</main>
    </>
  );
}
