import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Permohonan Penghapusan Akun & Data (Account Deletion) - RanggaAI",
  description:
    "Halaman resmi permohonan penghapusan akun dan data pengguna untuk aplikasi Google Play Store (Kas Canggih dan aplikasi lainnya) yang dikembangkan oleh RanggaAI.",
};

export default function DeleteAccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

