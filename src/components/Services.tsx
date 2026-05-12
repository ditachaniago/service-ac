const services = [
  {
    id: 1,
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
      </svg>
    ),
    title: "Cuci & Pembersihan AC",
    price: "Mulai Rp 80.000",
    desc: "Pembersihan menyeluruh unit AC indoor & outdoor. Menghilangkan jamur, debu, dan kotoran untuk performa optimal.",
    features: ["Cuci evaporator", "Bersihkan filter", "Semprot disinfektan", "Cek freon"],
    color: "from-blue-500 to-cyan-400",
    bg: "bg-blue-50",
    img: "/images/service-cleaning.jpg",
  },
  {
    id: 2,
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
      </svg>
    ),
    title: "Perbaikan & Servis AC",
    price: "Mulai Rp 150.000",
    desc: "Diagnosa dan perbaikan kerusakan AC secara menyeluruh oleh teknisi berpengalaman dan bersertifikat.",
    features: ["Diagnosa kerusakan", "Ganti spare part", "Uji coba sistem", "Garansi perbaikan"],
    color: "from-orange-500 to-amber-400",
    bg: "bg-orange-50",
    img: "/images/service-repair.jpg",
  },
  {
    id: 3,
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Pemasangan AC Baru",
    price: "Mulai Rp 350.000",
    desc: "Instalasi AC baru dengan standar terbaik, pemasangan rapi dan aman untuk semua merek dan tipe AC.",
    features: ["Survei lokasi gratis", "Instalasi standar", "Pengisian freon", "Uji fungsi lengkap"],
    color: "from-green-500 to-emerald-400",
    bg: "bg-green-50",
    img: "/images/service-install.jpg",
  },
  {
    id: 4,
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Isi Ulang Freon",
    price: "Mulai Rp 200.000",
    desc: "Pengisian ulang freon AC dengan bahan berkualitas. Mengembalikan kemampuan pendinginan AC Anda.",
    features: ["Cek kebocoran", "Isi freon R32/R410A", "Ukur tekanan freon", "Tes performa"],
    color: "from-purple-500 to-violet-400",
    bg: "bg-purple-50",
    img: null,
  },
  {
    id: 5,
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
    title: "Bongkar Pasang AC",
    price: "Mulai Rp 250.000",
    desc: "Layanan bongkar dan pasang ulang AC untuk pindahan rumah atau renovasi. Cepat dan aman.",
    features: ["Bongkar unit lama", "Pindah lokasi", "Pasang di tempat baru", "Uji coba ulang"],
    color: "from-pink-500 to-rose-400",
    bg: "bg-pink-50",
    img: null,
  },
  {
    id: 6,
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "Perawatan Berkala",
    price: "Mulai Rp 500.000 / paket",
    desc: "Paket perawatan rutin 3 atau 6 bulanan untuk menjaga AC Anda tetap prima dan hemat energi.",
    features: ["Cuci rutin 3/6 bulan", "Cek freon berkala", "Prioritas perbaikan", "Diskon spare part"],
    color: "from-teal-500 to-cyan-400",
    bg: "bg-teal-50",
    img: null,
  },
];

export default function Services() {
  return (
    <section id="layanan" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-blue-100 text-blue-600 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            🛠️ Layanan Kami
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-5">
            Semua Kebutuhan AC Anda{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              Kami Tangani
            </span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Dari pemasangan hingga perbaikan, kami menyediakan solusi AC terlengkap dengan teknisi terlatih dan peralatan modern.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-100/60 border border-gray-100 hover:border-blue-100 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Service Image */}
              {service.img && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}

              <div className="p-7">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white mb-5 shadow-lg`}>
                  {service.icon}
                </div>

                {/* Title & Price */}
                <h3 className="text-xl font-bold text-gray-900 mb-1">{service.title}</h3>
                <p className="text-sm font-semibold text-blue-600 mb-3">{service.price}</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">{service.desc}</p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={`https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20pesan%20layanan%20${encodeURIComponent(service.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r ${service.color} text-white py-3 rounded-xl text-sm font-semibold hover:opacity-90 hover:shadow-lg transition-all duration-200`}
                >
                  Pesan Sekarang
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
