import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
