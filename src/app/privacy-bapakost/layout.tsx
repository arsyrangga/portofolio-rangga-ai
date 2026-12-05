import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kebijakan Privasi - BapaKost | RanggaAI",
  description:
    "Kebijakan Privasi resmi untuk aplikasi game Android BapaKost yang dikembangkan oleh RanggaAI, mencakup akun, cloud save, fitur sosial, Google Play Billing, dan iklan Google AdMob.",
};

export default function PrivacyBapaKostLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
