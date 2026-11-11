import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Permohonan Penghapusan Akun & Data - RanggaAI",
  description:
    "Halaman resmi permohonan penghapusan akun dan data pengguna untuk aplikasi Google Play Store yang dikembangkan oleh RanggaAI.",
};

export default function HapusAkunLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

