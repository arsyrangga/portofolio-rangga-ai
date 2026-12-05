"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Inter, IBM_Plex_Mono } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

type Language = "id" | "en";

type Section = {
  id: string;
  number: string;
  title: Record<Language, string>;
};

const SECTIONS: Section[] = [
  {
    id: "informasi",
    number: "01",
    title: {
      id: "Informasi yang Kami Kumpulkan",
      en: "Information We Collect",
    },
  },
  {
    id: "penggunaan",
    number: "02",
    title: {
      id: "Cara Kami Menggunakan Informasi",
      en: "How We Use Information",
    },
  },
  {
    id: "pihak-ketiga",
    number: "03",
    title: {
      id: "Iklan (Google AdMob) & Pihak Ketiga",
      en: "Ads (Google AdMob) & Third-Party Services",
    },
  },
  {
    id: "keamanan",
    number: "04",
    title: {
      id: "Penyimpanan dan Keamanan Data",
      en: "Data Storage and Security",
    },
  },
  {
    id: "retensi",
    number: "05",
    title: {
      id: "Retensi dan Penghapusan Data",
      en: "Data Retention and Deletion",
    },
  },
  {
    id: "hak",
    number: "06",
    title: {
      id: "Hak dan Kontrol Pengguna",
      en: "User Rights and Controls",
    },
  },
  {
    id: "anak",
    number: "07",
    title: {
      id: "Privasi Anak-anak",
      en: "Children's Privacy",
    },
  },
  {
    id: "perubahan",
    number: "08",
    title: {
      id: "Perubahan Kebijakan Privasi",
      en: "Changes to This Privacy Policy",
    },
  },
  {
    id: "kontak",
    number: "09",
    title: {
      id: "Hubungi Kami",
      en: "Contact Us",
    },
  },
];

// Warm terracotta palette aligned with the BapaKost app theme
const C = {
  bg: "#FFFFFF",
  surface: "#FAF7F5",
  ink: "#1E1815",
  inkSoft: "#635750",
  border: "#EAE2DC",
  accent: "#B8522E",
  accentSoft: "#FDF1EC",
};

export default function PrivacyBapaKostPage() {
  const [lang, setLang] = useState<Language>("id");
  const [activeId, setActiveId] = useState<string>(SECTIONS[0].id);
  const [navOpen, setNavOpen] = useState(false);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const OFFSET = 140;

    function computeActive() {
      let current = SECTIONS[0].id;
      for (const s of SECTIONS) {
        const el = sectionRefs.current[s.id];
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top - OFFSET <= 0) {
          current = s.id;
        }
      }

      const scrolledToBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (scrolledToBottom) current = SECTIONS[SECTIONS.length - 1].id;

      setActiveId((prev) => (prev === current ? prev : current));
    }

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        computeActive();
        ticking = false;
      });
    }

    computeActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  function goTo(id: string) {
    const el = sectionRefs.current[id];
    if (!el) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    el.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
    setNavOpen(false);
  }

  return (
    <div
      className={`${inter.variable} ${plexMono.variable} min-h-screen`}
      style={{
        backgroundColor: C.bg,
        color: C.ink,
        fontFamily: "var(--font-body)",
      }}
    >
      {/* Top bar */}
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-sm"
        style={{
          borderColor: C.border,
          backgroundColor: "rgba(255,255,255,0.88)",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-lg text-sm font-bold"
              style={{ backgroundColor: C.accent, color: "#fff" }}
            >
              B
            </span>
            <span className="text-[15px] font-semibold">BapaKost</span>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className="flex items-center rounded-lg border p-0.5 text-xs"
              style={{ borderColor: C.border, backgroundColor: C.surface }}
            >
              <button
                type="button"
                onClick={() => setLang("id")}
                className="rounded-md px-2.5 py-1 font-medium transition-colors focus:outline-none focus-visible:ring-2"
                style={{
                  backgroundColor: lang === "id" ? C.accent : "transparent",
                  color: lang === "id" ? "#fff" : C.inkSoft,
                }}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang("en")}
                className="rounded-md px-2.5 py-1 font-medium transition-colors focus:outline-none focus-visible:ring-2"
                style={{
                  backgroundColor: lang === "en" ? C.accent : "transparent",
                  color: lang === "en" ? "#fff" : C.inkSoft,
                }}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setNavOpen((v) => !v)}
              className="rounded-md border px-3 py-1.5 text-xs font-medium lg:hidden focus:outline-none focus-visible:ring-2"
              style={{ borderColor: C.border, color: C.inkSoft }}
              aria-expanded={navOpen}
              aria-controls="mobile-toc"
            >
              {navOpen
                ? lang === "id"
                  ? "Tutup"
                  : "Close"
                : lang === "id"
                ? "Daftar isi"
                : "Contents"}
            </button>
          </div>
        </div>

        {navOpen && (
          <nav
            id="mobile-toc"
            className="border-t px-5 py-3 lg:hidden"
            style={{ borderColor: C.border }}
          >
            <ul className="flex flex-col gap-0.5">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => goTo(s.id)}
                    className="flex w-full items-baseline gap-3 rounded-md px-2 py-2 text-left text-sm focus:outline-none focus-visible:ring-2"
                    style={{ color: C.inkSoft }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: C.accent,
                        fontSize: "11px",
                      }}
                    >
                      {s.number}
                    </span>
                    <span>{s.title[lang]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-14 pb-10 md:px-8">
        <div
          className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium"
          style={{
            backgroundColor: C.accentSoft,
            color: C.accent,
            fontFamily: "var(--font-mono)",
          }}
        >
          {lang === "id" ? "Diperbarui 5 Des 2026" : "Updated Dec 5, 2026"}
        </div>
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight md:text-5xl">
          {lang === "id" ? "Kebijakan Privasi" : "Privacy Policy"}
        </h1>
        <p
          className="mt-3 max-w-2xl text-base leading-relaxed md:text-lg"
          style={{ color: C.inkSoft }}
        >
          {lang === "id" ? (
            <>
              Aplikasi game <strong>BapaKost</strong> (
              <code className="text-sm">com.bapakost.app</code>) dikembangkan
              oleh <strong>RanggaAI</strong>. Kami berkomitmen melindungi
              privasi pemain dan mengelola data secara transparan. Dengan
              menggunakan aplikasi ini, Anda menyetujui praktik yang dijelaskan
              dalam Kebijakan Privasi ini.
            </>
          ) : (
            <>
              The <strong>BapaKost</strong> mobile game (
              <code className="text-sm">com.bapakost.app</code>) is developed by{" "}
              <strong>RanggaAI</strong>. We are committed to protecting player
              privacy and handling data transparently. By using this app, you
              agree to the practices described in this Privacy Policy.
            </>
          )}
        </p>
      </section>

      {/* Body: sidebar + content */}
      <div className="mx-auto max-w-6xl gap-12 px-5 pb-24 md:px-8 lg:flex">
        <aside className="hidden lg:block lg:w-64 lg:flex-shrink-0">
          <nav className="sticky top-24 flex flex-col gap-0.5">
            <p
              className="mb-3 text-xs font-semibold uppercase tracking-wide"
              style={{ color: C.inkSoft }}
            >
              {lang === "id" ? "Daftar isi" : "Table of contents"}
            </p>
            {SECTIONS.map((s) => {
              const isActive = activeId === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(s.id)}
                  className="group flex items-baseline gap-3 rounded-md py-1.5 pl-3 text-left text-sm transition-colors focus:outline-none focus-visible:ring-2"
                  style={{
                    color: isActive ? C.ink : C.inkSoft,
                    borderLeft: `2px solid ${isActive ? C.accent : C.border}`,
                    fontWeight: isActive ? 600 : 400,
                  }}
                  aria-current={isActive ? "true" : undefined}
                >
                  <span className="leading-snug">{s.title[lang]}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="min-w-0 flex-1">
          <div className="flex flex-col gap-12">
            {/* 01 */}
            <SectionBlock
              refCb={(el) => (sectionRefs.current["informasi"] = el)}
              id="informasi"
              number="01"
              title={SECTIONS[0].title[lang]}
            >
              <SubEntry
                title={
                  lang === "id"
                    ? "1. Informasi Akun (Opsional)"
                    : "1. Account Information (Optional)"
                }
              >
                <p style={{ color: C.inkSoft }}>
                  {lang === "id"
                    ? "BapaKost dapat dimainkan secara lokal tanpa mendaftar akun. Jika Anda memilih untuk membuat akun guna memakai fitur cloud save dan sosial, kami mengumpulkan:"
                    : "BapaKost can be played locally without creating an account. If you choose to register an account for cloud saves and social features, we collect:"}
                </p>
                <SimpleList
                  items={
                    lang === "id"
                      ? [
                          "Username unik (3–32 karakter huruf, angka, atau garis bawah).",
                          "Nama tampilan (display name, 2–40 karakter) untuk profil, papan peringkat, dan daftar teman.",
                          "Kata sandi yang langsung di-hash secara kriptografis di server (kami tidak menyimpan kata sandi dalam bentuk teks biasa).",
                          "Token sesi autentikasi (JWT) yang disimpan secara terenkripsi di perangkat Anda.",
                        ]
                      : [
                          "Unique username (3–32 alphanumeric or underscore characters).",
                          "Display name (2–40 characters) shown on profiles, leaderboards, and friend lists.",
                          "Password stored on the server only as a cryptographic hash (never in plain text).",
                          "Authentication session token (JWT) stored encrypted on your device.",
                        ]
                  }
                />
                <p style={{ color: C.inkSoft }}>
                  {lang === "id"
                    ? "Aplikasi tidak meminta alamat email atau nomor telepon saat pendaftaran akun permainan."
                    : "The app does not require an email address or phone number to register a game account."}
                </p>
              </SubEntry>

              <SubEntry
                title={
                  lang === "id"
                    ? "2. Data Progres Permainan & Cloud Save"
                    : "2. Game Progress & Cloud Save Data"
                }
              >
                <p style={{ color: C.inkSoft }}>
                  {lang === "id"
                    ? "Progres permainan Anda (tata letak kamar dan fasilitas kos, kas/keuangan virtual dalam game, penghuni fiktif, misi, cabang kos, serta preferensi bahasa, suara, dan notifikasi) disimpan secara lokal di perangkat Anda. Jika Anda masuk ke akun dan melakukan sinkronisasi, data save permainan beserta checksum integritas (SHA-256) dan nomor revisi diunggah ke server resmi BapaKost untuk pencadangan."
                    : "Your game progress (kos room layout and facilities, virtual in-game cash, fictional tenants, quests, branches, and language, sound, and notification preferences) is stored locally on your device. When signed in and syncing, your save payload along with an integrity checksum (SHA-256) and revision number is uploaded to the official BapaKost server for backup."}
                </p>
              </SubEntry>

              <SubEntry
                title={
                  lang === "id"
                    ? "3. Data Sosial, Papan Peringkat, dan Kunjungan Kos"
                    : "3. Social Features, Leaderboards, and Kos Visits"
                }
              >
                <SimpleList
                  items={
                    lang === "id"
                      ? [
                          "Papan Peringkat & Musim: menampilkan nama tampilan, kekayaan bersih (net worth) virtual, reputasi, jumlah kamar terisi, hari permainan, liga, dan penyelesaian tantangan mingguan.",
                          "Kunjungan Kos Publik (Opsional): hanya aktif jika Anda menyalakan opsi 'Izinkan pemain lain mengunjungi kosku' di Pengaturan. Data yang dibagikan terbatas pada denah kos cabang aktif (distrik, level & gelar Juragan, rating bintang, reputasi, status/tema/fasilitas kamar, area umum, dan peran/level staf). Nama penghuni kos dan saldo uang Anda tidak pernah dibagikan.",
                          "Pertemanan & Pelaporan: menyimpan daftar permintaan/hubungan pertemanan serta laporan penyalahgunaan antar pemain (alasan laporan) untuk moderasi komunitas.",
                        ]
                      : [
                          "Leaderboards & Seasons: displays your display name, virtual net worth, reputation, occupied rooms, game day, league, and weekly challenge completions.",
                          "Public Kos Visits (Optional): active only when you enable 'Allow Other Players to Visit My Kos' in Settings. Shared data is limited to your active branch layout (district, Juragan level & title, star rating, reputation, room status/theme/facilities, common areas, and staff roles/levels). Fictional tenant names and your money are never shared.",
                          "Friends & Reporting: stores friend connections/requests and player abuse reports (report reason) for community moderation.",
                        ]
                  }
                />
              </SubEntry>

              <SubEntry
                title={
                  lang === "id"
                    ? "4. Data Iklan & Perangkat (Google AdMob)"
                    : "4. Advertising & Device Data (Google AdMob)"
                }
              >
                <p style={{ color: C.inkSoft }}>
                  {lang === "id"
                    ? "Untuk menayangkan iklan melalui Google AdMob, Google Mobile Ads SDK dapat mengumpulkan informasi perangkat dan penggunaan iklan secara otomatis, termasuk:"
                    : "To serve ads via Google AdMob, the Google Mobile Ads SDK may automatically collect device and ad interaction data, including:"}
                </p>
                <SimpleList
                  items={
                    lang === "id"
                      ? [
                          "Advertising ID (ID Iklan Android / AAID) atau pengidentifikasi perangkat serupa.",
                          "Alamat IP dan perkiraan lokasi umum (tingkat kota/negara berdasarkan IP, bukan lokasi GPS presisi).",
                          "Informasi teknis perangkat (model perangkat, versi Android, bahasa sistem, versi aplikasi, dan ukuran layar).",
                          "Interaksi iklan (tayangan, klik, serta data diagnostik dan pencegahan penipuan iklan).",
                        ]
                      : [
                          "Advertising ID (Android Advertising ID / AAID) or similar device identifiers.",
                          "IP address and approximate general location (derived from IP, not precise GPS location).",
                          "Technical device information (device model, Android OS version, system language, app version, and screen size).",
                          "Ad interaction data (impressions, clicks, and SDK diagnostics/fraud-prevention signals).",
                        ]
                  }
                />
              </SubEntry>

              <SubEntry
                title={
                  lang === "id"
                    ? "5. Pembelian Dalam Aplikasi & Izin Perangkat"
                    : "5. In-App Purchases & Device Permissions"
                }
              >
                <SimpleList
                  items={
                    lang === "id"
                      ? [
                          "Pembelian Dalam Aplikasi (Google Play Billing): transaksi pembelian item virtual (seperti paket Berlian) diproses sepenuhnya oleh Google Play. Kami hanya memproses token verifikasi pembelian untuk mengkreditkan item dan tidak menyimpan data kartu kredit atau rekening Anda.",
                          "Izin Internet & Status Jaringan (INTERNET, ACCESS_NETWORK_STATE): digunakan untuk cloud save, papan peringkat, fitur sosial, Google Play Billing, dan penayangan iklan Google AdMob.",
                          "Izin Notifikasi (POST_NOTIFICATIONS, Opsional): digunakan untuk pengingat lokal (hadiah streak harian, pengingat kembali bermain, dan tagihan hampir menunggak) dengan jam tenang pukul 21.00–08.00 (maks. 3 kali per hari). Pengingat dijadwalkan secara lokal di perangkat dan dapat dimatikan kapan saja.",
                        ]
                      : [
                          "In-App Purchases (Google Play Billing): virtual item purchases (such as Gem packs) are processed entirely by Google Play. We only verify purchase tokens to credit items and do not collect or store your payment card or bank details.",
                          "Internet & Network State Permissions (INTERNET, ACCESS_NETWORK_STATE): used for cloud saves, leaderboards, social features, Google Play Billing, and serving Google AdMob ads.",
                          "Notification Permission (POST_NOTIFICATIONS, Optional): used for local reminders (daily streak rewards, comeback reminders, and overdue bill alerts) with quiet hours from 9:00 PM to 8:00 AM (max 3 per day). Reminders are scheduled locally on your device and can be disabled anytime.",
                        ]
                  }
                />
              </SubEntry>
            </SectionBlock>

            {/* 02 */}
            <SectionBlock
              refCb={(el) => (sectionRefs.current["penggunaan"] = el)}
              id="penggunaan"
              number="02"
              title={SECTIONS[1].title[lang]}
            >
              <p style={{ color: C.inkSoft }}>
                {lang === "id"
                  ? "Informasi yang dikumpulkan digunakan semata-mata untuk:"
                  : "Information collected is used strictly to:"}
              </p>
              <SimpleList
                items={
                  lang === "id"
                    ? [
                        "Menjalankan permainan, menyimpan progres lokal, serta menyediakan pencadangan dan pemulihan cloud save.",
                        "Mengelola akun pengguna, papan peringkat musiman, tantangan mingguan, fitur pertemanan, dan kunjungan kos.",
                        "Memproses serta memverifikasi pembelian item virtual melalui Google Play Billing.",
                        "Menampilkan iklan melalui Google AdMob untuk mendukung pengembangan dan operasional aplikasi.",
                        "Mengirimkan notifikasi pengingat lokal sesuai preferensi Anda.",
                        "Mencegah kecurangan (anti-cheat), penyalahgunaan fitur sosial, serta menjaga stabilitas dan keamanan layanan.",
                      ]
                    : [
                        "Operate core gameplay, store local progress, and provide cloud save backup and restore.",
                        "Manage player accounts, seasonal leaderboards, weekly challenges, friend lists, and kos visits.",
                        "Process and verify virtual item purchases through Google Play Billing.",
                        "Display ads via Google AdMob to support ongoing development and free access to the app.",
                        "Deliver local reminder notifications according to your settings.",
                        "Prevent cheating, social feature abuse, and maintain service stability and security.",
                      ]
                }
              />
            </SectionBlock>

            {/* 03 */}
            <SectionBlock
              refCb={(el) => (sectionRefs.current["pihak-ketiga"] = el)}
              id="pihak-ketiga"
              number="03"
              title={SECTIONS[2].title[lang]}
            >
              <p style={{ color: C.inkSoft }}>
                {lang === "id"
                  ? "Kami tidak menjual informasi pribadi Anda kepada pihak mana pun. Untuk mengoperasikan layanan tertentu, aplikasi terintegrasi dengan layanan pihak ketiga berikut:"
                  : "We do not sell your personal information to any third party. To operate specific features, the app integrates with the following third-party services:"}
              </p>
              <SimpleList
                items={
                  lang === "id"
                    ? [
                        "Google AdMob (Google Mobile Ads): menayangkan iklan banner, interstitial, atau rewarded ads. Google dan mitra iklannya dapat menggunakan Advertising ID dan teknologi pelacakan standar untuk menampilkan iklan yang dipersonalisasi atau non-personalisasi, membatasi frekuensi iklan, serta mengukur performa iklan.",
                        "Google Play Services & Google Play Billing: menangani distribusi aplikasi dan pemrosesan pembayaran dalam aplikasi.",
                        "Infrastruktur Server & Basis Data BapaKost: menyimpan data akun, cloud save, papan peringkat, dan fitur sosial yang Anda pilih untuk diunggah.",
                      ]
                    : [
                        "Google AdMob (Google Mobile Ads): serves banner, interstitial, or rewarded ads. Google and its advertising partners may use your Advertising ID and standard technologies to deliver personalized or non-personalized ads, cap ad frequency, and measure ad performance.",
                        "Google Play Services & Google Play Billing: handles app distribution and in-app purchase processing.",
                        "BapaKost Server & Database Infrastructure: stores account records, cloud saves, leaderboards, and social data you choose to upload.",
                      ]
                }
              />
              <div
                className="rounded-xl border p-4 text-sm"
                style={{ borderColor: C.border, backgroundColor: C.surface }}
              >
                <p className="font-semibold mb-1.5" style={{ color: C.ink }}>
                  {lang === "id"
                    ? "Tautan Kebijakan Pihak Ketiga"
                    : "Third-Party Policy Links"}
                </p>
                <ul className="flex flex-col gap-1.5" style={{ color: C.inkSoft }}>
                  <li>
                    <a
                      href="https://policies.google.com/technologies/ads"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium underline hover:opacity-80"
                      style={{ color: C.accent }}
                    >
                      Google Advertising &amp; AdMob Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium underline hover:opacity-80"
                      style={{ color: C.accent }}
                    >
                      Google Privacy Policy (Play Services &amp; Billing)
                    </a>
                  </li>
                </ul>
              </div>
            </SectionBlock>

            {/* 04 */}
            <SectionBlock
              refCb={(el) => (sectionRefs.current["keamanan"] = el)}
              id="keamanan"
              number="04"
              title={SECTIONS[3].title[lang]}
            >
              <p style={{ color: C.inkSoft }}>
                {lang === "id"
                  ? "Kami menerapkan langkah-langkah keamanan teknis yang wajar untuk melindungi data pengguna:"
                  : "We implement reasonable technical security measures to protect user data:"}
              </p>
              <SimpleList
                items={
                  lang === "id"
                    ? [
                        "Token sesi login di perangkat disimpan menggunakan EncryptedSharedPreferences (enkripsi AES-256).",
                        "Kata sandi pengguna di server disimpan sebagai hash kriptografis yang aman dan tidak dapat dibaca kembali sebagai teks biasa.",
                        "Seluruh komunikasi antara aplikasi rilis dan server BapaKost menggunakan koneksi terenkripsi HTTPS/TLS.",
                      ]
                    : [
                        "Login session tokens on the device are stored using EncryptedSharedPreferences (AES-256 encryption).",
                        "User passwords on the server are stored as secure cryptographic hashes and cannot be reversed into plain text.",
                        "All communication between the release app and BapaKost servers uses encrypted HTTPS/TLS connections.",
                      ]
                }
              />
              <p style={{ color: C.inkSoft }}>
                {lang === "id"
                  ? "Meskipun kami berupaya keras menjaga keamanan data, tidak ada metode transmisi internet maupun penyimpanan elektronik yang dapat dijamin 100% aman."
                  : "While we strive to protect your data, no method of internet transmission or electronic storage can be guaranteed 100% secure."}
              </p>
            </SectionBlock>

            {/* 05 */}
            <SectionBlock
              refCb={(el) => (sectionRefs.current["retensi"] = el)}
              id="retensi"
              number="05"
              title={SECTIONS[4].title[lang]}
            >
              <p style={{ color: C.inkSoft }}>
                {lang === "id"
                  ? "Data akun dan cloud save disimpan selama akun Anda aktif. Anda memiliki kendali penuh untuk menghapus data kapan saja:"
                  : "Account and cloud save data are retained while your account remains active. You have full control to delete your data at any time:"}
              </p>
              <SimpleList
                items={
                  lang === "id"
                    ? [
                        "Hapus Akun dari Dalam Aplikasi: buka Pengaturan > Akun & Data > Hapus Akun, lalu konfirmasi dengan mengetik username Anda. Sistem akan langsung menghapus akun Anda beserta cloud save, skor papan peringkat, peringkat musim, tantangan mingguan, kos publik, pertemanan, dan laporan terkait secara permanen dari server.",
                        "Reset Save Lokal: Anda dapat menghapus progres lokal di perangkat melalui Pengaturan > Reset Save Lokal atau dengan mencopot pemasangan (uninstall) aplikasi.",
                        "Permintaan Penghapusan Melalui Web/Email: jika Anda sudah tidak memiliki akses ke aplikasi atau perangkat, ajukan penghapusan melalui halaman resmi Permintaan Penghapusan Akun & Data atau kirim email ke arsyrangga@gmail.com dengan menyebutkan username Anda.",
                      ]
                    : [
                        "In-App Account Deletion: open Settings > Account & Data > Delete Account and confirm by typing your username. This permanently deletes your account along with cloud saves, leaderboard scores, season records, challenge completions, public kos snapshots, friendships, and related reports from our servers.",
                        "Local Save Reset: you can wipe local device progress via Settings > Reset Local Save or by uninstalling the app.",
                        "Web/Email Deletion Request: if you no longer have access to the app or device, submit a request via our official Account & Data Deletion page or email arsyrangga@gmail.com with your username.",
                      ]
                }
              />
              <p style={{ color: C.inkSoft }}>
                {lang === "id" ? (
                  <>
                    Akses formulir penghapusan akun resmi di halaman{" "}
                    <Link
                      href="/delete-account"
                      className="font-medium underline hover:opacity-80"
                      style={{ color: C.accent }}
                    >
                      Permintaan Penghapusan Akun &amp; Data
                    </Link>
                    .
                  </>
                ) : (
                  <>
                    Access the official web deletion form on our{" "}
                    <Link
                      href="/delete-account"
                      className="font-medium underline hover:opacity-80"
                      style={{ color: C.accent }}
                    >
                      Account &amp; Data Deletion Request
                    </Link>{" "}
                    page.
                  </>
                )}
              </p>
            </SectionBlock>

            {/* 06 */}
            <SectionBlock
              refCb={(el) => (sectionRefs.current["hak"] = el)}
              id="hak"
              number="06"
              title={SECTIONS[5].title[lang]}
            >
              <p style={{ color: C.inkSoft }}>
                {lang === "id"
                  ? "Sebagai pengguna BapaKost, Anda berhak untuk:"
                  : "As a BapaKost user, you have the right to:"}
              </p>
              <SimpleList
                items={
                  lang === "id"
                    ? [
                        "Memainkan game sepenuhnya secara offline tanpa membuat akun cloud.",
                        "Mengaktifkan atau menonaktifkan opsi berbagi kunjungan kos ('Izinkan pemain lain mengunjungi kosku') kapan saja melalui Pengaturan.",
                        "Mengatur preferensi notifikasi pengingat lokal atau mencabut izin notifikasi dari pengaturan sistem Android.",
                        "Mengatur preferensi iklan atau memilih keluar dari iklan yang dipersonalisasi (AdMob) melalui pengaturan perangkat Android (Pengaturan > Google > Iklan).",
                        "Menghapus akun cloud serta seluruh data terkait secara permanen dari dalam aplikasi maupun melalui permohonan tertulis.",
                      ]
                    : [
                        "Play the game entirely offline without creating a cloud account.",
                        "Turn kos visit sharing ('Allow Other Players to Visit My Kos') on or off anytime in Settings.",
                        "Customize local reminder notification preferences or revoke notification permission in Android system settings.",
                        "Manage ad personalization or opt out of personalized ads (AdMob) in Android device settings (Settings > Google > Ads).",
                        "Permanently delete your cloud account and associated server data in-app or by written request.",
                      ]
                }
              />
            </SectionBlock>

            {/* 07 */}
            <SectionBlock
              refCb={(el) => (sectionRefs.current["anak"] = el)}
              id="anak"
              number="07"
              title={SECTIONS[6].title[lang]}
            >
              <p style={{ color: C.inkSoft }}>
                {lang === "id"
                  ? "BapaKost tidak ditujukan untuk anak-anak di bawah usia 13 tahun (atau usia minimum yang berlaku sesuai hukum setempat). Kami tidak secara sengaja mengumpulkan informasi pribadi dari anak-anak. Apabila Anda sebagai orang tua atau wali mengetahui bahwa anak Anda memberikan informasi pribadi kepada kami, silakan hubungi kami agar kami dapat segera menghapus data tersebut."
                  : "BapaKost is not directed at children under the age of 13 (or the applicable minimum age under local law). We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided personal information to us, please contact us so we can promptly delete it."}
              </p>
            </SectionBlock>

            {/* 08 */}
            <SectionBlock
              refCb={(el) => (sectionRefs.current["perubahan"] = el)}
              id="perubahan"
              number="08"
              title={SECTIONS[7].title[lang]}
            >
              <p style={{ color: C.inkSoft }}>
                {lang === "id"
                  ? "Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu untuk menyesuaikan dengan perkembangan fitur aplikasi (termasuk integrasi iklan Google AdMob) maupun kepatuhan kebijakan Google Play Store. Setiap pembaruan akan ditampilkan di halaman ini disertai tanggal pembaruan terbaru."
                  : "We may update this Privacy Policy from time to time to reflect app feature updates (including Google AdMob advertising integration) or changes in Google Play Store policies and applicable law. Any updates will be posted on this page with a revised update date."}
              </p>
            </SectionBlock>

            {/* 09 */}
            <SectionBlock
              refCb={(el) => (sectionRefs.current["kontak"] = el)}
              id="kontak"
              number="09"
              title={SECTIONS[8].title[lang]}
              isLast
            >
              <p style={{ color: C.inkSoft }}>
                {lang === "id"
                  ? "Jika Anda memiliki pertanyaan, masukan, atau permintaan terkait privasi dan pengelolaan data BapaKost, silakan hubungi pengembang:"
                  : "If you have questions, feedback, or requests regarding BapaKost privacy and data handling, please contact the developer:"}
              </p>
              <div
                className="mt-1 inline-flex w-fit items-center gap-4 rounded-xl border px-5 py-4"
                style={{ borderColor: C.border, backgroundColor: C.surface }}
              >
                <span
                  className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold"
                  style={{ backgroundColor: C.accent, color: "#fff" }}
                >
                  B
                </span>
                <div>
                  <p className="text-sm font-semibold">
                    RanggaAI (Rangga Arsy Prawira)
                  </p>
                  <a
                    href="mailto:arsyrangga@gmail.com"
                    className="text-sm hover:underline focus:outline-none focus-visible:ring-2"
                    style={{ color: C.accent }}
                  >
                    arsyrangga@gmail.com
                  </a>
                </div>
              </div>
            </SectionBlock>
          </div>
        </main>
      </div>
    </div>
  );
}

function SectionBlock({
  id,
  number,
  title,
  children,
  refCb,
  isLast,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
  refCb: (el: HTMLElement | null) => void;
  isLast?: boolean;
}) {
  return (
    <section
      id={id}
      ref={refCb}
      className={isLast ? "" : "border-b pb-10"}
      style={{ borderColor: C.border, scrollMarginTop: "96px" }}
    >
      <div className="mb-4 flex items-center gap-3">
        <span
          className="flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-semibold"
          style={{
            backgroundColor: C.accentSoft,
            color: C.accent,
            fontFamily: "var(--font-mono)",
          }}
        >
          {number}
        </span>
        <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
          {title}
        </h2>
      </div>
      <div className="flex flex-col gap-5 pl-9 text-[15px] leading-relaxed">
        {children}
      </div>
    </section>
  );
}

function SubEntry({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold" style={{ color: C.ink }}>
        {title}
      </h3>
      {children}
    </div>
  );
}

function SimpleList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5" style={{ color: C.inkSoft }}>
          <span
            className="mt-2 h-1 w-1 flex-shrink-0 rounded-full"
            style={{ backgroundColor: C.accent }}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
