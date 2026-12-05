"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  Trash2,
  Mail,
  CheckCircle2,
  Clock,
  AlertCircle,
  Smartphone,
  Send,
  Database,
  ArrowLeft,
  FileText,
  Building2,
  ExternalLink,
} from "lucide-react";

type Language = "id" | "en";

interface AppOption {
  id: string;
  name: string;
  category: string;
  notes: string;
  notesEn: string;
}

const APPS: AppOption[] = [
  {
    id: "kas-canggih",
    name: "Kas Canggih",
    category: "Keuangan / Financial",
    notes: "Pencatatan kas, buku kas, transaksi, dan data suara.",
    notesEn: "Cash book, financial transactions, categories, and voice data.",
  },
  {
    id: "siti-chan",
    name: "Siti Chan (Avatar Chat, Talk)",
    category: "AI & Hiburan / AI Entertainment",
    notes: "Profil pengguna, preferensi karakter AI, dan riwayat interaksi.",
    notesEn: "User profile, AI character preferences, and interaction history.",
  },
  {
    id: "novelai",
    name: "Novelai (AI Story & Novel Maker)",
    category: "Produktivitas & Kreatif / Creativity",
    notes: "Profil akun, draf novel, bab cerita, dan data generasi AI.",
    notesEn: "User account, draft stories, novel chapters, and AI generated data.",
  },
  {
    id: "bapakost",
    name: "BapaKost",
    category: "Game Simulasi / Simulation Game",
    notes: "Akun game (username & nama tampilan), cloud save, papan peringkat, pertemanan, dan denah kos publik.",
    notesEn: "Game account (username & display name), cloud saves, leaderboard, friends, and public kos snapshot.",
  },
  {
    id: "lainnya",
    name: "Aplikasi Lainnya (RanggaAI)",
    category: "Lainnya / Other Apps",
    notes: "Seluruh aplikasi resmi yang dipublikasikan oleh developer RanggaAI di Google Play Store.",
    notesEn: "Any other official app published by developer RanggaAI on Google Play Store.",
  },
];

export default function DeleteAccountPage() {
  const [lang, setLang] = useState<Language>("id");
  const [selectedApp, setSelectedApp] = useState<string>("kas-canggih");
  const [userEmail, setUserEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [reason, setReason] = useState("");
  const [copied, setCopied] = useState(false);

  const currentApp = APPS.find((a) => a.id === selectedApp) || APPS[0];
  const developerEmail = "arsyrangga@gmail.com";

  const emailSubject =
    lang === "id"
      ? `Permohonan Penghapusan Akun & Data - ${currentApp.name}`
      : `Account & Data Deletion Request - ${currentApp.name}`;

  const emailBody =
    lang === "id"
      ? `Halo Tim Pengembang RanggaAI,

Saya ingin mengajukan permohonan penghapusan akun beserta seluruh data terkait yang tersimpan di sistem Anda.

Detail Permohonan:
- Nama Aplikasi: ${currentApp.name}
- Nama Pengguna: ${userName || "[Isi nama Anda]"}
- Email Terdaftar: ${userEmail || "[Isi email terdaftar di aplikasi/Google Login]"}
- Alasan (opsional): ${reason || "Ingin menghapus akun secara permanen"}

Saya memahami bahwa proses ini bersifat permanen dan data yang telah dihapus tidak dapat dipulihkan kembali. Mohon diproses sesuai kebijakan privasi dan ketentuan Google Play Store.

Terima kasih.`
      : `Hello RanggaAI Developer Team,

I would like to request the permanent deletion of my account and all associated data stored in your systems.

Request Details:
- Application Name: ${currentApp.name}
- User Name: ${userName || "[Your Name]"}
- Registered Email: ${userEmail || "[Your Registered Email/Google Login]"}
- Reason (optional): ${reason || "Request permanent account deletion"}

I understand that this action is permanent and deleted data cannot be recovered. Please proceed in accordance with your Privacy Policy and Google Play Store policies.

Thank you.`;

  const mailtoLink = `mailto:${developerEmail}?subject=${encodeURIComponent(
    emailSubject
  )}&body=${encodeURIComponent(emailBody)}`;

  const handleCopyTemplate = () => {
    navigator.clipboard.writeText(`Subjek: ${emailSubject}\n\n${emailBody}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 antialiased py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Navigation / Header Bar */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {lang === "id" ? "Kembali ke Beranda" : "Back to Home"}
          </Link>

          {/* Language Switcher */}
          <div className="flex items-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-1">
            <button
              onClick={() => setLang("id")}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                lang === "id"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Bahasa Indonesia
            </button>
            <button
              onClick={() => setLang("en")}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                lang === "en"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* Hero Section */}
        <div className="pt-8 pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-semibold mb-4 border border-emerald-200 dark:border-emerald-800/60">
            <ShieldAlert className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            {lang === "id"
              ? "Kebijakan Data Safety Google Play Store"
              : "Google Play Store Data Safety Policy"}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {lang === "id"
              ? "Permohonan Penghapusan Akun & Data Terkait"
              : "Account & Associated Data Deletion Request"}
          </h1>

          <p className="mt-3 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            {lang === "id" ? (
              <>
                Halaman ini resmi disediakan oleh developer{" "}
                <strong className="text-slate-900 dark:text-white font-semibold">
                  RanggaAI
                </strong>{" "}
                untuk memungkinkan pengguna aplikasi kami di Google Play Store
                (termasuk{" "}
                <strong className="text-slate-900 dark:text-white font-semibold">
                  Kas Canggih
                </strong>
                ) meminta penghapusan akun serta seluruh data pribadi secara
                mudah, transparan, dan permanen.
              </>
            ) : (
              <>
                This official page is provided by developer{" "}
                <strong className="text-slate-900 dark:text-white font-semibold">
                  RanggaAI
                </strong>{" "}
                to allow users of our applications published on the Google Play
                Store (including{" "}
                <strong className="text-slate-900 dark:text-white font-semibold">
                  Kas Canggih
                </strong>
                ) to request the deletion of their accounts and associated
                personal data in an easy, transparent, and permanent manner.
              </>
            )}
          </p>
        </div>

        {/* Developer & App Entity Info Box */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm mb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <Building2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                  {lang === "id" ? "Nama Developer" : "Developer Name"}
                </p>
                <p className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  RanggaAI
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  (Rangga Arsy Prawira)
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <Smartphone className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                  {lang === "id" ? "Aplikasi Terdaftar" : "Applicable Apps"}
                </p>
                <p className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                  Kas Canggih
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === "id"
                    ? "& Aplikasi resmi RanggaAI lainnya"
                    : "& Other official RanggaAI apps"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <Mail className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-400">
                  {lang === "id" ? "Email Dukungan" : "Support Email"}
                </p>
                <a
                  href={`mailto:${developerEmail}`}
                  className="text-base font-bold text-emerald-600 dark:text-emerald-400 hover:underline block mt-0.5"
                >
                  {developerEmail}
                </a>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === "id" ? "Respon 1-2 hari kerja" : "Response within 1-2 work days"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Step-by-Step Instructions */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400">
              <Trash2 className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {lang === "id"
                ? "Langkah-Langkah Meminta Penghapusan Akun"
                : "Steps to Request Account Deletion"}
            </h2>
          </div>

          <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
            {lang === "id"
              ? "Anda dapat memilih salah satu dari dua metode di bawah ini untuk mengajukan permohonan penghapusan akun:"
              : "You can choose either of the following two methods to submit your account deletion request:"}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Method 1: In-App */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-xs font-bold mb-4">
                  <Smartphone className="w-3.5 h-3.5" />
                  {lang === "id"
                    ? "Metode 1: Dari Dalam Aplikasi"
                    : "Method 1: In-App Deletion"}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  {lang === "id"
                    ? "Melalui Menu Aplikasi Kas Canggih"
                    : "Through the Kas Canggih App Menu"}
                </h3>
                <ol className="space-y-3 text-sm text-slate-600 dark:text-slate-400 list-decimal list-inside">
                  <li>
                    {lang === "id"
                      ? "Buka aplikasi di ponsel Android Anda."
                      : "Open the app on your Android device."}
                  </li>
                  <li>
                    {lang === "id"
                      ? "Pastikan Anda telah masuk dengan Akun Google Anda."
                      : "Ensure you are signed in with your Google Account."}
                  </li>
                  <li>
                    {lang === "id"
                      ? "Buka menu Pengaturan atau Profil Akun di pojok navigasi."
                      : "Go to Settings or Profile in the navigation bar."}
                  </li>
                  <li>
                    {lang === "id"
                      ? "Pilih opsi 'Hapus Akun & Data' (Delete Account)."
                      : "Select 'Delete Account & Data'."}
                  </li>
                  <li>
                    {lang === "id"
                      ? "Konfirmasi dialog penghapusan. Akun dan data Anda akan segera diproses."
                      : "Confirm the prompt. Your account and data will be queued for deletion."}
                  </li>
                </ol>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 text-xs text-slate-500">
                {lang === "id"
                  ? "Praktis dilakukan jika aplikasi masih terinstal di perangkat Anda."
                  : "Convenient if the app is still installed on your device."}
              </div>
            </div>

            {/* Method 2: Web Form / Email Request */}
            <div className="rounded-2xl border border-emerald-300 dark:border-emerald-800/80 bg-white dark:bg-slate-900 p-6 shadow-sm flex flex-col justify-between ring-1 ring-emerald-500/10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-bold mb-4">
                  <Mail className="w-3.5 h-3.5" />
                  {lang === "id"
                    ? "Metode 2: Web & Email Resmi (Google Play Listing)"
                    : "Method 2: Web & Official Email (Play Store Link)"}
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  {lang === "id"
                    ? "Tanpa Perlu Membuka Aplikasi (Formulir Web / Email)"
                    : "Without Opening the App (Web Form / Email)"}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                  {lang === "id"
                    ? "Jika Anda telah menghapus (uninstall) aplikasi atau tidak dapat mengakses perangkat, Anda dapat mengajukan permohonan langsung melalui formulir otomatis di bawah atau mengirim email ke pengembang."
                    : "If you have uninstalled the app or lost access to your device, you can submit a deletion request directly using the automated form below or by emailing the developer."}
                </p>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/50 p-3.5 border border-slate-200 dark:border-slate-800 text-xs space-y-1.5">
                  <p className="font-semibold text-slate-800 dark:text-slate-200">
                    {lang === "id" ? "Format Permohonan Email:" : "Email Request Format:"}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {lang === "id" ? "Kirim ke:" : "Send to:"}
                    </span>{" "}
                    {developerEmail}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {lang === "id" ? "Subjek:" : "Subject:"}
                    </span>{" "}
                    Permohonan Penghapusan Akun & Data - [Nama Aplikasi]
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <a
                  href="#interactive-form"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  {lang === "id"
                    ? "Gunakan Generator Formulir di Bawah ↓"
                    : "Use Form Generator Below ↓"}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Data Specification (What is deleted vs retained) */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400">
              <Database className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {lang === "id"
                ? "Jenis Data yang Dihapus dan Disimpan"
                : "Types of Data Deleted and Retained"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Deleted Data */}
            <div className="rounded-2xl border border-red-200 dark:border-red-900/40 bg-red-50/40 dark:bg-red-950/20 p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 rounded-full bg-red-100 dark:bg-red-900/60 text-red-600 dark:text-red-400">
                  <Trash2 className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-red-900 dark:text-red-200">
                  {lang === "id"
                    ? "Data yang Dihapus Secara Permanen"
                    : "Data That Will Be Permanently Deleted"}
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                  <span>
                    <strong>{lang === "id" ? "Informasi Akun:" : "Account Information:"}</strong>{" "}
                    {lang === "id"
                      ? "Nama lengkap, alamat email Google Sign-In, ID pengguna unik, dan foto profil."
                      : "Full name, Google Sign-In email, unique user ID, and profile picture."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                  <span>
                    <strong>{lang === "id" ? "Catatan Transaksi & Kas:" : "Financial & Cash Records:"}</strong>{" "}
                    {lang === "id"
                      ? "Seluruh riwayat pencatatan kas, nominal saldo, buku kas, kategori transaksi, dan catatan tanggal keuangan pengguna."
                      : "All cash entries, balances, categories, date records, and financial transaction history."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                  <span>
                    <strong>{lang === "id" ? "Data Suara & Teks:" : "Voice & Text Data:"}</strong>{" "}
                    {lang === "id"
                      ? "File pemrosesan suara sementara (speech-to-text) dan transkripsi terkait."
                      : "Temporary speech recognition audio processing files and related transcripts."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                  <span>
                    <strong>{lang === "id" ? "Pengidentifikasi Perangkat:" : "Device Identifiers:"}</strong>{" "}
                    {lang === "id"
                      ? "FCM notification token, model perangkat, dan riwayat sesi aplikasi."
                      : "FCM push tokens, device models, and active application session history."}
                  </span>
                </li>
              </ul>
            </div>

            {/* Retained Data */}
            <div className="rounded-2xl border border-amber-200 dark:border-amber-900/40 bg-amber-50/40 dark:bg-amber-950/20 p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="p-1.5 rounded-full bg-amber-100 dark:bg-amber-900/60 text-amber-600 dark:text-amber-400">
                  <AlertCircle className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-amber-900 dark:text-amber-200">
                  {lang === "id"
                    ? "Data yang Mungkin Disimpan Sementara & Alasannya"
                    : "Data That May Be Retained & Reasons"}
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                  <span>
                    <strong>{lang === "id" ? "Catatan Transaksi Resmi (Billing):" : "Official Billing Records:"}</strong>{" "}
                    {lang === "id"
                      ? "Jika pengguna melakukan transaksi berbayar/langganan via Google Play Billing, tanda terima transaksi disimpan sesuai regulasi perpajakan dan audit akuntansi yang berlaku."
                      : "If user made in-app purchases via Google Play Billing, transaction receipts are retained in accordance with tax laws and accounting regulations."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                  <span>
                    <strong>{lang === "id" ? "Log Keamanan & Anti-Fraud:" : "Security & Anti-Fraud Logs:"}</strong>{" "}
                    {lang === "id"
                      ? "Log teknis agregat yang telah dianonimkan (anonymized) untuk mencegah penyalahgunaan sistem dan menjamin keamanan platform."
                      : "Aggregated, anonymized security logs to prevent fraudulent activity and protect system integrity."}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Retention Period Timeline */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400">
              <Clock className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {lang === "id"
                ? "Periode Retensi & Garis Waktu Eksekusi"
                : "Retention Periods & Execution Timeline"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {lang === "id" ? "Tahap 1: Verifikasi" : "Stage 1: Verification"}
              </span>
              <p className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                {lang === "id" ? "1 - 3 Hari Kerja" : "1 - 3 Business Days"}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {lang === "id"
                  ? "Pengecekan dan konfirmasi kepemilikan akun oleh tim teknis kami."
                  : "Verification and identity confirmation by our technical team."}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {lang === "id" ? "Tahap 2: Penghapusan Aktif" : "Stage 2: Active Purge"}
              </span>
              <p className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                {lang === "id" ? "Maksimal 7 Hari" : "Within 7 Days"}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {lang === "id"
                  ? "Akun dinonaktifkan dan seluruh data produksi dihapus permanen dari server aktif."
                  : "Account deactivated and all production records permanently purged from live servers."}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                {lang === "id" ? "Tahap 3: Pembersihan Cadangan" : "Stage 3: Backup Rotation"}
              </span>
              <p className="text-lg font-bold text-slate-900 dark:text-white mt-1">
                {lang === "id" ? "30 Hari Kalender" : "30 Calendar Days"}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {lang === "id"
                  ? "Salinan snapshot cadangan (backup) server ditimpa dan bersih sepenuhnya secara otomatis."
                  : "All encrypted automated backup snapshots are purged and overwritten."}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Request Form Generator */}
        <div
          id="interactive-form"
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm mb-12 scroll-mt-10"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400">
              <Send className="w-5 h-5" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {lang === "id"
                ? "Formulir Cepat Permohonan Penghapusan Akun"
                : "Quick Account Deletion Request Form"}
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            {lang === "id"
              ? "Lengkapi detail di bawah untuk membuat draf permohonan resmi dan langsung mengirimkannya ke developer melalui aplikasi email Anda."
              : "Fill in the details below to generate an official request draft and send it directly to the developer via your email client."}
          </p>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                {lang === "id" ? "1. Pilih Aplikasi" : "1. Select Application"}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {APPS.map((app) => {
                  const isSelected = selectedApp === app.id;
                  return (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => setSelectedApp(app.id)}
                      className={`text-left p-3.5 rounded-xl border transition-all ${
                        isSelected
                          ? "border-emerald-600 bg-emerald-50/60 dark:bg-emerald-950/30 dark:border-emerald-500 ring-2 ring-emerald-600/20"
                          : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-slate-900 dark:text-white">
                          {app.name}
                        </span>
                        {isSelected && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {lang === "id" ? app.notes : app.notesEn}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  {lang === "id" ? "2. Alamat Email Akun Terdaftar *" : "2. Registered Account Email *"}
                </label>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="contoh@gmail.com"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                  required
                />
                <span className="text-[11px] text-slate-500 mt-1 block">
                  {lang === "id"
                    ? "Gunakan email yang terhubung dengan akun Google Anda di aplikasi."
                    : "Use the email associated with your Google account in the app."}
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                  {lang === "id" ? "3. Nama Pengguna (Opsional)" : "3. User Name (Optional)"}
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder={lang === "id" ? "Nama Anda" : "Your name"}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1.5">
                {lang === "id" ? "4. Alasan Penghapusan (Opsional)" : "4. Reason for Deletion (Optional)"}
              </label>
              <textarea
                rows={2}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder={
                  lang === "id"
                    ? "Misal: Tidak lagi menggunakan aplikasi / Masalah privasi..."
                    : "E.g., No longer using the service / Privacy preference..."
                }
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
              />
            </div>

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={mailtoLink}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold py-3 px-6 text-sm transition-colors shadow-sm"
              >
                <Mail className="w-4 h-4" />
                {lang === "id"
                  ? "Buka Email & Kirim Permohonan"
                  : "Open Email & Send Request"}
              </a>

              <button
                type="button"
                onClick={handleCopyTemplate}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold py-3 px-5 text-sm transition-colors"
              >
                <FileText className="w-4 h-4" />
                {copied
                  ? lang === "id"
                    ? "✓ Berhasil Disalin!"
                    : "✓ Copied!"
                  : lang === "id"
                  ? "Salin Draf Teks"
                  : "Copy Text Draft"}
              </button>
            </div>
          </div>
        </div>

        {/* Links to Privacy Policies & Google Play Developer Listing */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm mb-12">
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">
            {lang === "id" ? "Tautan Kebijakan Terkait:" : "Related Policies & Links:"}
          </h3>
          <div className="flex flex-wrap gap-4 text-xs font-semibold">
            <Link
              href="/privacy-bapakost"
              className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Kebijakan Privasi BapaKost
            </Link>
            <Link
              href="/privacy-kas"
              className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Kebijakan Privasi Kas Canggih
            </Link>
            <Link
              href="/privacy-siti.html"
              className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Privacy Policy Siti-chan
            </Link>
            <Link
              href="/privacy-novelai.html"
              className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Privacy Policy Novelai
            </Link>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-xs text-slate-500 dark:text-slate-400 pt-6 border-t border-slate-200 dark:border-slate-800">
          <p>
            © {new Date().getFullYear()} RanggaAI (Rangga Arsy Prawira). All rights reserved.
          </p>
          <p className="mt-1">
            {lang === "id"
              ? "Halaman ini dibuat untuk memenuhi kepatuhan Kebijakan Data Pengguna Google Play Store."
              : "This page complies with Google Play Store User Data & Data Safety requirements."}
          </p>
        </footer>
      </div>
    </div>
  );
}

