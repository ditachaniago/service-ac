import { useState } from "react";

const testimonials = [
  {
    id: 1,
    name: "Budi Santoso",
    role: "Pemilik Rumah, Jakarta Selatan",
    avatar: "BS",
    avatarColor: "from-blue-500 to-cyan-400",
    rating: 5,
    text: "Pelayanan sangat memuaskan! Teknisinya ramah, datang tepat waktu, dan AC saya langsung dingin lagi. Harganya pun sangat terjangkau. Sudah 2 kali pakai jasa ArcticCool dan tidak pernah kecewa.",
    service: "Cuci & Servis AC",
  },
  {
    id: 2,
    name: "Sari Dewi",
    role: "Manager Kantor, Jakarta Pusat",
    avatar: "SD",
    avatarColor: "from-pink-500 to-rose-400",
    rating: 5,
    text: "Kami menggunakan ArcticCool untuk perawatan 10 unit AC kantor. Hasilnya luar biasa! Teknisinya profesional, bersih, dan cepat. Paket maintenance-nya sangat worth it untuk bisnis kami.",
    service: "Perawatan Berkala Kantor",
  },
  {
    id: 3,
    name: "Hendra Wijaya",
    role: "Pemilik Kost, Depok",
    avatar: "HW",
    avatarColor: "from-green-500 to-emerald-400",
    rating: 5,
    text: "Awalnya ragu karena harga lebih murah dari kompetitor, tapi hasilnya malah lebih bagus. AC yang sudah tidak dingin 2 tahun bisa normal lagi. Teknisinya jelas menjelaskan masalahnya. Recommended!",
    service: "Perbaikan & Isi Freon",
  },
  {
    id: 4,
    name: "Rina Kusuma",
    role: "Ibu Rumah Tangga, Tangerang",
    avatar: "RK",
    avatarColor: "from-purple-500 to-violet-400",
    rating: 5,
    text: "Pemasangan AC baru di rumah saya sangat rapi dan cepat. Tidak ada bekas bor yang kotor, dan AC langsung dingin maximal. Sangat puas dengan layanan ArcticCool!",
    service: "Pemasangan AC Baru",
  },
  {
    id: 5,
    name: "Dani Pratama",
    role: "Pengusaha, Bekasi",
    avatar: "DP",
    avatarColor: "from-orange-500 to-amber-400",
    rating: 5,
    text: "Response cepat, dalam 1 jam teknisi sudah datang ke rumah saya. AC yang bocor air langsung ditangani dengan profesional. Harga sesuai dengan kualitas. Terima kasih ArcticCool!",
    service: "Perbaikan AC Bocor",
  },
  {
    id: 6,
    name: "Mega Purnama",
    role: "Dokter, Jakarta Barat",
    avatar: "MP",
    avatarColor: "from-teal-500 to-cyan-400",
    rating: 5,
    text: "Saya sangat teliti dalam memilih jasa service. ArcticCool memenuhi semua ekspektasi saya: tepat waktu, bersih, profesional, dan bergaransi. Sudah 3 tahun jadi pelanggan setia.",
    service: "Servis & Maintenance",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i <= count ? "text-yellow-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  const visible = [
    testimonials[activeIdx % testimonials.length],
    testimonials[(activeIdx + 1) % testimonials.length],
    testimonials[(activeIdx + 2) % testimonials.length],
  ];

  return (
    <section id="testimoni" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-yellow-100 text-yellow-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            ⭐ Testimoni Pelanggan
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-5">
            Apa Kata{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              Pelanggan Kami
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Ribuan pelanggan telah mempercayakan kebutuhan AC mereka kepada kami. Berikut adalah sebagian dari cerita mereka.
          </p>
        </div>

        {/* Overall Rating Banner */}
        <div className="flex flex-wrap justify-center gap-8 mb-16">
          <div className="text-center">
            <p className="text-5xl font-black text-gray-900">4.9</p>
            <div className="flex justify-center my-1">
              <StarRating count={5} />
            </div>
            <p className="text-sm text-gray-500">Google Rating</p>
          </div>
          <div className="w-px bg-gray-200 hidden sm:block" />
          <div className="text-center">
            <p className="text-5xl font-black text-gray-900">5.000+</p>
            <p className="text-sm text-gray-500 mt-2">Total Ulasan</p>
          </div>
          <div className="w-px bg-gray-200 hidden sm:block" />
          <div className="text-center">
            <p className="text-5xl font-black text-gray-900">98%</p>
            <p className="text-sm text-gray-500 mt-2">Tingkat Kepuasan</p>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {visible.map((t, i) => (
            <div
              key={t.id + "-" + i}
              className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl border border-gray-100 hover:border-blue-100 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Rating */}
              <StarRating count={t.rating} />

              {/* Text */}
              <p className="text-gray-600 leading-relaxed my-5 text-sm">"{t.text}"</p>

              {/* Service Badge */}
              <span className="inline-block bg-blue-50 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full mb-5">
                {t.service}
              </span>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-3">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={`transition-all duration-300 rounded-full ${
                i === activeIdx % testimonials.length
                  ? "w-8 h-3 bg-blue-500"
                  : "w-3 h-3 bg-gray-300 hover:bg-blue-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
