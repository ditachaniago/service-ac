import { useState } from "react";

const faqs = [
  {
    q: "Berapa lama waktu yang dibutuhkan untuk service AC?",
    a: "Waktu pengerjaan tergantung jenis layanan. Cuci standar membutuhkan sekitar 30-60 menit per unit. Perbaikan bisa 1-3 jam tergantung kerusakan. Pemasangan AC baru membutuhkan 2-4 jam.",
  },
  {
    q: "Apakah ada garansi untuk setiap layanan?",
    a: "Ya! Kami memberikan garansi untuk setiap pekerjaan. Garansi berkisar dari 7 hari (paket basic) hingga 30 hari (paket premium). Jika ada masalah dalam periode garansi, kami akan memperbaiki tanpa biaya tambahan.",
  },
  {
    q: "Seberapa sering AC harus dicuci?",
    a: "Idealnya AC dicuci setiap 3 bulan sekali untuk penggunaan normal (8 jam/hari). Jika AC digunakan lebih dari 12 jam/hari atau di lingkungan berdebu, disarankan setiap 1-2 bulan sekali.",
  },
  {
    q: "Apakah teknisi bisa datang di hari yang sama?",
    a: "Ya, kami menyediakan layanan same-day service. Hubungi kami sebelum pukul 15.00 untuk pemesanan hari yang sama. Untuk layanan darurat, kami tersedia 24 jam dengan biaya tambahan.",
  },
  {
    q: "Apakah harga yang tertera sudah termasuk spare part?",
    a: "Harga yang tertera adalah biaya jasa teknisi dan pengerjaan standar. Jika ada kebutuhan penggantian spare part tambahan, akan dikonfirmasi terlebih dahulu sebelum pengerjaan. Tidak ada biaya tersembunyi.",
  },
  {
    q: "Merek AC apa saja yang bisa di-service?",
    a: "Kami melayani semua merek AC termasuk Daikin, Panasonic, Sharp, LG, Samsung, Mitsubishi, Gree, Midea, Haier, dan merek lainnya. Teknisi kami terlatih untuk semua jenis dan merek AC.",
  },
  {
    q: "Bagaimana cara memesan layanan?",
    a: "Anda bisa memesan melalui: (1) Klik tombol WhatsApp di website ini, (2) Telepon ke nomor kami, atau (3) Isi formulir kontak di halaman ini. Tim kami akan merespons dalam waktu maksimal 30 menit.",
  },
  {
    q: "Apakah layanan tersedia di hari Minggu dan hari libur?",
    a: "Ya, kami beroperasi di hari Minggu dan sebagian besar hari libur nasional dengan jam layanan 08.00-18.00 WIB. Untuk layanan emergency, tersedia 24 jam setiap hari.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-blue-100 text-blue-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            ❓ FAQ
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-5">
            Pertanyaan yang Sering{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              Ditanyakan
            </span>
          </h2>
          <p className="text-lg text-gray-500">
            Temukan jawaban atas pertanyaan umum tentang layanan kami di sini.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                openIdx === i
                  ? "border-blue-200 shadow-lg shadow-blue-50"
                  : "border-gray-100 hover:border-gray-200"
              }`}
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between text-left px-6 py-5 bg-white"
              >
                <span className="font-semibold text-gray-900 pr-4 text-sm sm:text-base">{faq.q}</span>
                <div
                  className={`w-8 h-8 flex-shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${
                    openIdx === i ? "bg-blue-500 rotate-45" : "bg-gray-100"
                  }`}
                >
                  <svg
                    className={`w-4 h-4 transition-colors ${openIdx === i ? "text-white" : "text-gray-600"}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIdx === i ? "max-h-64" : "max-h-0"
                }`}
              >
                <p className="px-6 pb-5 text-gray-500 text-sm leading-relaxed border-t border-gray-50 pt-4">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-500 mb-4">Masih ada pertanyaan lain?</p>
          <a
            href="https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20bertanya%20tentang%20layanan%20ArcticCool"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-7 py-3.5 rounded-xl font-semibold shadow-lg shadow-green-500/30 hover:shadow-green-500/50 hover:scale-105 transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Tanya via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
